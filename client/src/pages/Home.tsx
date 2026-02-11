import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { useLocation } from "wouter";
import PrayerPrompt from "@/components/PrayerPrompt";
import FundraisingChart from "@/components/FundraisingChart";
import SimplifiedDonationFlow from "@/components/SimplifiedDonationFlow";
import VolunteerSignupFlow from "@/components/VolunteerSignupFlow";
import Gallery from "@/components/Gallery";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { FUNDRAISING_GOAL, CURRENT_RAISED, TRANSACTION_SECURITY, RENOVATION_FUNDS } from "@/lib/constants";
import heroImage from "@assets/1000033330_1752708146124.jpg";
import AnimatedCounter from "@/components/AnimatedCounter";
import { useDonationStats } from "@/hooks/use-donations";

export default function Home() {
  const [, setLocation] = useLocation();
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [selectedDonationAmount, setSelectedDonationAmount] = useState(0);
  const [isVolunteerModalOpen, setIsVolunteerModalOpen] = useState(false);
  const [prayerRequest, setPrayerRequest] = useState("");
  const [requestName, setRequestName] = useState("");
  const [requestEmail, setRequestEmail] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();
  const { data: donationStats } = useDonationStats();

  const currentRaised = donationStats?.totalRaised || CURRENT_RAISED;
  const progressPercentage = (currentRaised / FUNDRAISING_GOAL) * 100;

  const handleDonateClick = (amount: number = 0) => {
    setSelectedDonationAmount(amount);
    setIsDonationModalOpen(true);
  };

  const handlePrayerRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!prayerRequest.trim()) {
      toast({
        title: "Error",
        description: "Please enter your prayer request.",
        variant: "destructive",
      });
      return;
    }
    
    try {
      const response = await fetch("/api/prayer-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: requestName || null,
          email: requestEmail || null,
          request: prayerRequest,
          isUrgent: isUrgent,
          isPublic: false // Default to private
        }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to submit prayer request");
      }
      
      toast({
        title: "Prayer Request Submitted",
        description: "Thank you for your prayer request. We will lift you up in prayer.",
      });
      
      // Reset form
      setPrayerRequest("");
      setRequestName("");
      setRequestEmail("");
      setIsUrgent(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit prayer request. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section 
        className="hero-section"
        style={{
          background: `linear-gradient(rgba(10, 37, 64, 0.7), rgba(10, 37, 64, 0.7)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom'
        }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t.common.organizationName}
            </h1>
            <p className="hero-subtitle text-xl mb-8">
              {t.home.heroSubtitle}
            </p>
            <PrayerPrompt />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => handleDonateClick()}
                className="btn-primary text-lg px-8 py-3"
              >
                <i className="fas fa-heart mr-2"></i>
                {t.common.donate}
              </Button>
              <Button
                onClick={() => setIsVolunteerModalOpen(true)}
                className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-3"
              >
                <i className="fas fa-hands-helping mr-2"></i>
                Volunteer
              </Button>
              <Button
                variant="outline"
                onClick={() => setLocation("/mission")}
                className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-[var(--primary-blue)]"
              >
                {t.common.learnMore}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Snapshot */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.home.ourMission}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="mission-card p-8 text-center">
              <div className="mission-card-icon">
                <i className="fas fa-praying-hands"></i>
              </div>
              <h4 className="text-xl font-semibold mb-4">{t.home.worship}</h4>
              <p className="text-gray-600">
                {t.home.worshipDescription}
              </p>
            </div>
            <div className="mission-card p-8 text-center">
              <div className="mission-card-icon">
                <i className="fas fa-hands-helping"></i>
              </div>
              <h4 className="text-xl font-semibold mb-4">{t.home.community}</h4>
              <p className="text-gray-600">
                {t.home.communityDescription}
              </p>
            </div>
            <div className="mission-card p-8 text-center">
              <div className="mission-card-icon">
                <i className="fas fa-users"></i>
              </div>
              <h4 className="text-xl font-semibold mb-4">{t.home.heritage}</h4>
              <p className="text-gray-600">
                {t.home.heritageDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fundraising Section */}
      <section className="py-20 bg-[var(--neutral-light)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title text-left">{t.home.supportMission}</h2>
              <p className="text-lg mb-8 text-gray-700">
                {t.home.supportDescription}
              </p>
              
              <div className="mb-8">
                <h4 className="text-xl font-semibold mb-4">
                  {t.home.fundraisingGoal}: ${FUNDRAISING_GOAL.toLocaleString()}
                </h4>
                <Progress value={progressPercentage} className="h-6 mb-4" />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>${currentRaised.toLocaleString()} {t.home.raised}</span>
                  <span>${(FUNDRAISING_GOAL - currentRaised).toLocaleString()} {t.home.remaining}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h5 className="font-semibold">{t.home.fundAllocation}</h5>
                <div className="flex items-center">
                  <i className="fas fa-shield-alt text-[var(--warm-gold)] mr-3"></i>
                  <span>${TRANSACTION_SECURITY.toLocaleString()} - {t.home.transactionSecurity}</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-tools text-[var(--warm-gold)] mr-3"></i>
                  <span>${RENOVATION_FUNDS.toLocaleString()} - {t.home.renovationFunds}</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-plus text-[var(--warm-gold)] mr-3"></i>
                  <span>{t.home.excessGifts}</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center">
              <FundraisingChart />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Gallery */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.home.visionGallery}</h2>
          <Gallery />
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-20 bg-[var(--neutral-light)]">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.home.communityImpact}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <Card className="text-center group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 lg:p-8">
                <div className="text-3xl md:text-4xl font-bold text-[var(--warm-gold)] mb-4">
                  <AnimatedCounter end={500} suffix="+" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{t.home.familiesToServe}</h4>
                <p className="text-gray-600 text-sm md:text-base">
                  {t.home.familiesToServeDescription}
                </p>
                <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-[var(--warm-gold)] h-2 rounded-full progress-bar-animated" style={{width: '75%'}}></div>
                </div>
              </CardContent>
            </Card>
            <Card className="text-center group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 lg:p-8">
                <div className="text-3xl md:text-4xl font-bold text-[var(--warm-gold)] mb-4">
                  <span className="animated-counter">24/7</span>
                </div>
                <h4 className="text-lg font-semibold mb-2">{t.home.prayerSupport24}</h4>
                <p className="text-gray-600 text-sm md:text-base">
                  {t.home.prayerSupport24Description}
                </p>
                <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-[var(--warm-gold)] h-2 rounded-full progress-bar-animated" style={{width: '100%'}}></div>
                </div>
              </CardContent>
            </Card>
            <Card className="text-center group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 lg:p-8">
                <div className="text-3xl md:text-4xl font-bold text-[var(--warm-gold)] mb-4">
                  <AnimatedCounter end={100} suffix="+" />
                </div>
                <h4 className="text-lg font-semibold mb-2">{t.home.volunteers}</h4>
                <p className="text-gray-600 text-sm md:text-base">
                  {t.home.volunteersDescription}
                </p>
                <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-[var(--warm-gold)] h-2 rounded-full progress-bar-animated" style={{width: '60%'}}></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Testimonials */}
      <section className="py-20 bg-[var(--neutral-light)]">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.home.communityVoices}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 lg:p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[var(--warm-gold)] rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-quote-left text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold">{t.home.testimonial1Name}</h4>
                    <p className="text-sm text-gray-600">{t.home.testimonial1Role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "{t.home.testimonial1Quote}"
                </p>
              </CardContent>
            </Card>
            
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6 lg:p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-[var(--warm-gold)] rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-quote-left text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold">{t.home.testimonial2Name}</h4>
                    <p className="text-sm text-gray-600">{t.home.testimonial2Role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "{t.home.testimonial2Quote}"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Prayer Request Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="section-title">{t.home.prayerRequestForm}</h2>
            <Card className="shadow-lg">
              <CardContent className="p-6 lg:p-8">
                <form onSubmit={handlePrayerRequestSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="requestName">{t.home.nameLabel}</Label>
                      <Input
                        id="requestName"
                        type="text"
                        value={requestName}
                        onChange={(e) => setRequestName(e.target.value)}
                        placeholder="Enter your name"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="requestEmail">{t.home.emailLabel}</Label>
                      <Input
                        id="requestEmail"
                        type="email"
                        value={requestEmail}
                        onChange={(e) => setRequestEmail(e.target.value)}
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="prayerRequest">{t.home.prayerRequestLabel}</Label>
                    <Textarea
                      id="prayerRequest"
                      rows={4}
                      value={prayerRequest}
                      onChange={(e) => setPrayerRequest(e.target.value)}
                      placeholder={t.home.prayerRequestPlaceholder}
                      required
                    />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="isUrgent"
                      checked={isUrgent}
                      onCheckedChange={setIsUrgent}
                    />
                    <Label htmlFor="isUrgent">{t.home.urgentLabel}</Label>
                  </div>
                  
                  <Button type="submit" className="w-full btn-primary">
                    <i className="fas fa-paper-plane mr-2"></i>
                    {t.home.submitButton}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <SimplifiedDonationFlow
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
        selectedAmount={selectedDonationAmount}
      />
      
      <VolunteerSignupFlow
        isOpen={isVolunteerModalOpen}
        onClose={() => setIsVolunteerModalOpen(false)}
      />
      
      {/* Floating Action Button for Mobile */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <Button
          onClick={() => setIsDonationModalOpen(true)}
          className="btn-primary rounded-full w-16 h-16 shadow-2xl hover:shadow-3xl transition-all duration-300"
          style={{
            background: 'linear-gradient(45deg, var(--warm-gold), #FFD700)',
            animation: 'pulse 2s infinite'
          }}
        >
          <i className="fas fa-heart text-xl"></i>
        </Button>
      </div>
    </div>
  );
}
