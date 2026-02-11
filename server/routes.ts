import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPrayerRequestSchema, insertDonationSchema, insertContactMessageSchema, insertVolunteerSchema, loginSchema } from "@shared/schema";
import Stripe from "stripe";
import bcrypt from "bcrypt";
import session from "express-session";
import crypto from "crypto";

// Initialize Stripe
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-06-30.basil",
});

// Session middleware
const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || crypto.randomBytes(64).toString('hex'),
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
});

// Admin authentication middleware
const requireAdmin = async (req: any, res: any, next: any) => {
  if (!req.session?.userId) {
    return res.status(401).json({ error: "Authentication required" });
  }
  
  const user = await storage.getUser(req.session.userId);
  if (!user || !user.isAdmin) {
    return res.status(403).json({ error: "Admin access required" });
  }
  
  req.user = user;
  next();
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Add session middleware
  app.use(sessionMiddleware);

  // Authentication routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = loginSchema.parse(req.body);
      const user = await storage.getUserByUsername(username);
      
      if (!user || !await bcrypt.compare(password, user.password)) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Update last login
      await storage.updateLastLogin(user.id);
      
      // Set session
      (req as any).session.userId = user.id;
      
      res.json({ user: { id: user.id, username: user.username, isAdmin: user.isAdmin } });
    } catch (error) {
      res.status(400).json({ error: "Invalid login data" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    (req as any).session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ error: "Failed to logout" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    if (!(req as any).session?.userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }
    
    const user = await storage.getUser((req as any).session.userId);
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }
    
    res.json({ user: { id: user.id, username: user.username, isAdmin: user.isAdmin } });
  });

  // Stripe payment routes
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, tierLevel } = req.body;
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "usd",
        metadata: {
          tierLevel: tierLevel || 'general'
        }
      });
      
      res.json({ 
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id 
      });
    } catch (error: any) {
      res.status(500).json({ error: "Error creating payment intent: " + error.message });
    }
  });

  app.post("/api/confirm-payment", async (req, res) => {
    try {
      const { paymentIntentId, donationId } = req.body;
      
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      
      if (paymentIntent.status === 'succeeded') {
        await storage.updateDonationStatus(
          donationId, 
          'completed', 
          paymentIntentId,
          paymentIntent.customer as string
        );
        res.json({ success: true });
      } else {
        res.json({ success: false, status: paymentIntent.status });
      }
    } catch (error: any) {
      res.status(500).json({ error: "Error confirming payment: " + error.message });
    }
  });
  // Admin-only routes (protected)
  app.get("/api/admin/dashboard-stats", requireAdmin, async (req, res) => {
    try {
      const [donations, volunteers, prayerRequests, contactMessages] = await Promise.all([
        storage.getDonations(),
        storage.getVolunteers(),
        storage.getPrayerRequests(),
        storage.getContactMessages()
      ]);

      const completedDonations = donations.filter(d => d.status === 'completed');
      const totalRaised = completedDonations.reduce((sum, d) => sum + parseFloat(d.amount), 0);
      const monthlyDonations = completedDonations.filter(d => d.isMonthly);
      const monthlyRecurring = monthlyDonations.reduce((sum, d) => sum + parseFloat(d.amount), 0);
      
      const recentDonations = donations.slice(0, 10);
      const recentVolunteers = volunteers.slice(0, 10);
      const unreadMessages = contactMessages.filter(m => !m.isRead);
      const urgentPrayers = prayerRequests.filter(p => p.isUrgent);

      res.json({
        totalRaised,
        monthlyRecurring,
        donationCount: completedDonations.length,
        volunteerCount: volunteers.length,
        unreadMessageCount: unreadMessages.length,
        urgentPrayerCount: urgentPrayers.length,
        recentDonations,
        recentVolunteers,
        unreadMessages: unreadMessages.slice(0, 5),
        urgentPrayers: urgentPrayers.slice(0, 5)
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
  });

  // Prayer request routes
  app.post("/api/prayer-requests", async (req, res) => {
    try {
      const validatedData = insertPrayerRequestSchema.parse(req.body);
      const prayerRequest = await storage.createPrayerRequest(validatedData);
      res.json(prayerRequest);
    } catch (error) {
      res.status(400).json({ error: "Invalid prayer request data" });
    }
  });

  app.get("/api/prayer-requests", async (req, res) => {
    try {
      const prayerRequests = await storage.getPrayerRequests();
      res.json(prayerRequests);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch prayer requests" });
    }
  });

  app.get("/api/prayer-requests/public", async (req, res) => {
    try {
      const publicPrayerRequests = await storage.getPublicPrayerRequests();
      res.json(publicPrayerRequests);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch public prayer requests" });
    }
  });

  // Donation routes
  app.post("/api/donations", async (req, res) => {
    try {
      const validatedData = insertDonationSchema.parse(req.body);
      const donation = await storage.createDonation(validatedData);
      res.json(donation);
    } catch (error) {
      res.status(400).json({ error: "Invalid donation data" });
    }
  });

  app.get("/api/donations", async (req, res) => {
    try {
      const donations = await storage.getDonations();
      res.json(donations);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch donations" });
    }
  });

  app.patch("/api/donations/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status, paymentIntentId } = req.body;
      const donation = await storage.updateDonationStatus(parseInt(id), status, paymentIntentId);
      if (!donation) {
        return res.status(404).json({ error: "Donation not found" });
      }
      res.json(donation);
    } catch (error) {
      res.status(500).json({ error: "Failed to update donation status" });
    }
  });

  // Contact message routes
  app.post("/api/contact-messages", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const contactMessage = await storage.createContactMessage(validatedData);
      res.json(contactMessage);
    } catch (error) {
      res.status(400).json({ error: "Invalid contact message data" });
    }
  });

  app.get("/api/contact-messages", async (req, res) => {
    try {
      const contactMessages = await storage.getContactMessages();
      res.json(contactMessages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contact messages" });
    }
  });

  app.patch("/api/contact-messages/:id/read", async (req, res) => {
    try {
      const { id } = req.params;
      const message = await storage.markContactMessageAsRead(parseInt(id));
      if (!message) {
        return res.status(404).json({ error: "Contact message not found" });
      }
      res.json(message);
    } catch (error) {
      res.status(500).json({ error: "Failed to mark message as read" });
    }
  });

  // Get donation statistics
  app.get("/api/donations/stats", async (req, res) => {
    try {
      const donations = await storage.getDonations();
      const completedDonations = donations.filter(d => d.status === 'completed');
      const totalRaised = completedDonations.reduce((sum, d) => sum + parseFloat(d.amount), 0);
      const monthlyDonations = completedDonations.filter(d => d.isMonthly);
      const monthlyRecurring = monthlyDonations.reduce((sum, d) => sum + parseFloat(d.amount), 0);
      
      res.json({
        totalRaised,
        monthlyRecurring,
        donationCount: completedDonations.length,
        monthlyDonationCount: monthlyDonations.length
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch donation statistics" });
    }
  });

  // Volunteer routes
  app.post("/api/volunteers", async (req, res) => {
    try {
      const validatedData = insertVolunteerSchema.parse(req.body);
      const volunteer = await storage.createVolunteer(validatedData);
      res.json(volunteer);
    } catch (error) {
      res.status(400).json({ error: "Invalid volunteer data" });
    }
  });

  app.get("/api/volunteers", async (req, res) => {
    try {
      const volunteers = await storage.getVolunteers();
      res.json(volunteers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch volunteers" });
    }
  });

  app.get("/api/volunteers/stats", async (req, res) => {
    try {
      const volunteers = await storage.getVolunteers();
      const stats = {
        totalVolunteers: volunteers.length,
        activeVolunteers: volunteers.filter(v => v.status === 'active').length,
        skillsBreakdown: volunteers.reduce((acc, volunteer) => {
          volunteer.skills?.forEach(skill => {
            acc[skill] = (acc[skill] || 0) + 1;
          });
          return acc;
        }, {} as Record<string, number>)
      };
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch volunteer stats" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
