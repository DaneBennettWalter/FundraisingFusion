import { users, prayerRequests, donations, contactMessages, volunteers, type User, type InsertUser, type PrayerRequest, type InsertPrayerRequest, type Donation, type InsertDonation, type ContactMessage, type InsertContactMessage, type Volunteer, type InsertVolunteer } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateLastLogin(id: number): Promise<User | undefined>;
  
  // Prayer request methods
  createPrayerRequest(request: InsertPrayerRequest): Promise<PrayerRequest>;
  getPrayerRequests(): Promise<PrayerRequest[]>;
  getPublicPrayerRequests(): Promise<PrayerRequest[]>;
  
  // Donation methods
  createDonation(donation: InsertDonation): Promise<Donation>;
  getDonations(): Promise<Donation[]>;
  updateDonationStatus(id: number, status: string, paymentIntentId?: string, stripeCustomerId?: string): Promise<Donation | undefined>;
  
  // Contact message methods
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  markContactMessageAsRead(id: number): Promise<ContactMessage | undefined>;
  
  // Volunteer methods
  createVolunteer(volunteer: InsertVolunteer): Promise<Volunteer>;
  getVolunteers(): Promise<Volunteer[]>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateLastLogin(id: number): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ lastLogin: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  // Prayer request methods
  async createPrayerRequest(request: InsertPrayerRequest): Promise<PrayerRequest> {
    const [prayerRequest] = await db
      .insert(prayerRequests)
      .values(request)
      .returning();
    return prayerRequest;
  }

  async getPrayerRequests(): Promise<PrayerRequest[]> {
    return await db.select().from(prayerRequests).orderBy(desc(prayerRequests.createdAt));
  }

  async getPublicPrayerRequests(): Promise<PrayerRequest[]> {
    return await db.select().from(prayerRequests).where(eq(prayerRequests.isPublic, true)).orderBy(desc(prayerRequests.createdAt));
  }

  // Donation methods
  async createDonation(donation: InsertDonation): Promise<Donation> {
    const [donationRecord] = await db
      .insert(donations)
      .values(donation)
      .returning();
    return donationRecord;
  }

  async getDonations(): Promise<Donation[]> {
    return await db.select().from(donations).orderBy(desc(donations.createdAt));
  }

  async updateDonationStatus(id: number, status: string, paymentIntentId?: string, stripeCustomerId?: string): Promise<Donation | undefined> {
    const updateData: any = { status, paymentIntentId };
    if (stripeCustomerId) updateData.stripeCustomerId = stripeCustomerId;
    if (status === 'completed') updateData.completedAt = new Date();
    
    const [donation] = await db
      .update(donations)
      .set(updateData)
      .where(eq(donations.id, id))
      .returning();
    return donation || undefined;
  }

  // Contact message methods
  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [contactMessage] = await db
      .insert(contactMessages)
      .values(message)
      .returning();
    return contactMessage;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
  }

  async markContactMessageAsRead(id: number): Promise<ContactMessage | undefined> {
    const [message] = await db
      .update(contactMessages)
      .set({ isRead: true })
      .where(eq(contactMessages.id, id))
      .returning();
    return message || undefined;
  }

  // Volunteer methods
  async createVolunteer(volunteer: InsertVolunteer): Promise<Volunteer> {
    const [newVolunteer] = await db
      .insert(volunteers)
      .values(volunteer)
      .returning();
    return newVolunteer;
  }

  async getVolunteers(): Promise<Volunteer[]> {
    return await db.select().from(volunteers).orderBy(desc(volunteers.createdAt));
  }
}

export const storage = new DatabaseStorage();
