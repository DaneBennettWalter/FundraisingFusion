import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { CONTACT_INFO } from "@/lib/contactInfo";

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    
    try {
      const response = await fetch("/api/contact-messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to send message");
      }
      
      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We will respond to your message soon.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="pt-20">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.contact.title}</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">{t.common.name}</Label>
                        <Input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">{t.common.email}</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="phone">{t.common.phone}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="subject">{t.contact.subject}</Label>
                      <Select value={formData.subject} onValueChange={(value) => handleInputChange("subject", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder={t.contact.subjectPlaceholder} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="volunteer">{t.contact.volunteerOpportunities}</SelectItem>
                          <SelectItem value="partnership">{t.contact.partnershipInquiry}</SelectItem>
                          <SelectItem value="general">{t.contact.generalInformation}</SelectItem>
                          <SelectItem value="prayer">{t.contact.prayerPartnership}</SelectItem>
                          <SelectItem value="other">{t.contact.other}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="message">{t.common.message}</Label>
                      <Textarea
                        id="message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        placeholder={t.contact.messagePlaceholder}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full btn-primary">
                      <i className="fas fa-envelope mr-2"></i>
                      {t.contact.sendMessage}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div>
              <Card className="shadow-lg h-full">
                <CardContent className="p-8">
                  <h4 className="text-xl font-semibold mb-6">{t.contact.getInTouch}</h4>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <i className="fas fa-map-marker-alt text-[var(--warm-gold)] mr-4 mt-1"></i>
                      <div>
                        <strong>{t.footer.location}:</strong><br />
                        <span className="text-gray-600">{CONTACT_INFO.address.full}</span>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <i className="fas fa-phone text-[var(--warm-gold)] mr-4 mt-1"></i>
                      <div>
                        <strong>{t.footer.phone}:</strong><br />
                        <span className="text-gray-600">{CONTACT_INFO.mainPhone}</span>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <i className="fas fa-envelope text-[var(--warm-gold)] mr-4 mt-1"></i>
                      <div>
                        <strong>{t.footer.email}:</strong><br />
                        <span className="text-gray-600">{CONTACT_INFO.mainEmail}</span>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <i className="fas fa-clock text-[var(--warm-gold)] mr-4 mt-1"></i>
                      <div>
                        <strong>{t.footer.prayerLine}:</strong><br />
                        <span className="text-gray-600">{CONTACT_INFO.hours.prayerLine}</span>
                      </div>
                    </div>
                  </div>

                  <hr className="my-6" />

                  <div>
                    <h5 className="font-semibold mb-4">{t.footer.followOurJourney}</h5>
                    <div className="space-y-2">
                      <a href={CONTACT_INFO.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="block">
                        <Button variant="outline" className="w-full justify-start">
                          <i className="fab fa-facebook-f mr-2"></i>
                          {t.common.facebook}
                        </Button>
                      </a>
                      <a href={CONTACT_INFO.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="block">
                        <Button variant="outline" className="w-full justify-start">
                          <i className="fab fa-instagram mr-2"></i>
                          {t.common.instagram}
                        </Button>
                      </a>
                      <a href={CONTACT_INFO.socialMedia.youtube} target="_blank" rel="noopener noreferrer" className="block">
                        <Button variant="outline" className="w-full justify-start">
                          <i className="fab fa-youtube mr-2"></i>
                          {t.common.youtube}
                        </Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Hours and Location */}
      <section className="py-20 bg-[var(--neutral-light)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-6">{t.contact.officeHours}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>{t.common.mondayFriday}</span>
                    <span>{t.common.nineAmToFivePm}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t.common.saturday}</span>
                    <span>{t.common.tenAmToTwoPm}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t.common.sunday}</span>
                    <span>{t.common.byAppointment}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  Our prayer line is available 24/7 for urgent spiritual needs and crisis support.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-6">{t.contact.visitUs}</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Historic Church Building</h4>
                    <p className="text-gray-600">
                      {t.common.currentlyUnderPreparation}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Temporary Office</h4>
                    <p className="text-gray-600">
                      {t.common.adminOfficesTemporary}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
