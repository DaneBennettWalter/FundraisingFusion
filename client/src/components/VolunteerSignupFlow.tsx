import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";

interface VolunteerSignupFlowProps {
  isOpen: boolean;
  onClose: () => void;
}

type VolunteerStep = "info" | "skills" | "social";

const VOLUNTEER_SKILLS = [
  { id: "construction", label: "Construction & Repairs", icon: "fas fa-hammer" },
  { id: "painting", label: "Painting & Decorating", icon: "fas fa-paint-roller" },
  { id: "electrical", label: "Electrical Work", icon: "fas fa-bolt" },
  { id: "plumbing", label: "Plumbing", icon: "fas fa-wrench" },
  { id: "landscaping", label: "Landscaping & Grounds", icon: "fas fa-leaf" },
  { id: "cleaning", label: "Cleaning & Maintenance", icon: "fas fa-broom" },
  { id: "music", label: "Music & Worship", icon: "fas fa-music" },
  { id: "childcare", label: "Childcare & Youth", icon: "fas fa-child" },
  { id: "cooking", label: "Cooking & Catering", icon: "fas fa-utensils" },
  { id: "admin", label: "Administrative Support", icon: "fas fa-clipboard" },
  { id: "tech", label: "Technology & Media", icon: "fas fa-laptop" },
  { id: "fundraising", label: "Fundraising & Events", icon: "fas fa-calendar" }
];

const SOCIAL_PLATFORMS = [
  { id: "facebook", name: "Facebook", icon: "fab fa-facebook-f", color: "bg-blue-600" },
  { id: "instagram", name: "Instagram", icon: "fab fa-instagram", color: "bg-pink-600" },
  { id: "twitter", name: "Twitter/X", icon: "fab fa-twitter", color: "bg-black" },
  { id: "linkedin", name: "LinkedIn", icon: "fab fa-linkedin-in", color: "bg-blue-700" }
];

export default function VolunteerSignupFlow({ isOpen, onClose }: VolunteerSignupFlowProps) {
  const [currentStep, setCurrentStep] = useState<VolunteerStep>("info");
  const [volunteerInfo, setVolunteerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    availability: ""
  });
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [sharedPlatforms, setSharedPlatforms] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  const steps: Record<VolunteerStep, { title: string; description: string; progress: number }> = {
    info: { title: "Basic Information", description: "Tell us about yourself", progress: 33 },
    skills: { title: "Your Skills", description: "How can you help?", progress: 67 },
    social: { title: "Share the Mission", description: "Spread the word", progress: 100 }
  };

  const handleNext = () => {
    if (currentStep === "info") {
      if (!volunteerInfo.name || !volunteerInfo.email) {
        toast({
          title: "Information Required",
          description: "Please provide your name and email address.",
          variant: "destructive",
        });
        return;
      }
      setCurrentStep("skills");
    } else if (currentStep === "skills") {
      if (selectedSkills.length === 0) {
        toast({
          title: "Skills Required",
          description: "Please select at least one skill area where you can help.",
          variant: "destructive",
        });
        return;
      }
      setCurrentStep("social");
    }
  };

  const handleBack = () => {
    if (currentStep === "skills") setCurrentStep("info");
    else if (currentStep === "social") setCurrentStep("skills");
  };

  const handleSkillToggle = (skillId: string) => {
    setSelectedSkills(prev => 
      prev.includes(skillId) 
        ? prev.filter(id => id !== skillId)
        : [...prev, skillId]
    );
  };

  const handleSocialShare = (platform: string) => {
    const shareText = "I'm volunteering with Robstown House of Prayer to transform a historic sanctuary into a beacon of hope! Join me in supporting this amazing mission. #RobstownHouseOfPrayer";
    const shareUrl = window.location.origin;
    
    let shareLink = "";
    switch (platform) {
      case "facebook":
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
        break;
      case "twitter":
        shareLink = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case "linkedin":
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
      case "instagram":
        // Instagram doesn't support direct sharing, so we'll copy text
        navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        toast({
          title: "Text Copied!",
          description: "Share text has been copied to your clipboard. Paste it in your Instagram post!",
        });
        setSharedPlatforms(prev => [...prev, platform]);
        return;
    }
    
    if (shareLink) {
      window.open(shareLink, '_blank');
      setSharedPlatforms(prev => [...prev, platform]);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/volunteers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: volunteerInfo.name,
          email: volunteerInfo.email,
          phone: volunteerInfo.phone || null,
          availability: volunteerInfo.availability || null,
          skills: selectedSkills,
          sharedPlatforms: sharedPlatforms
        }),
      });
      
      if (!response.ok) {
        throw new Error("Failed to submit volunteer application");
      }
      
      toast({
        title: "Thank You for Volunteering!",
        description: "We'll be in touch soon with volunteer opportunities that match your skills.",
      });
      
      handleClose();
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your volunteer application. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setCurrentStep("info");
    setVolunteerInfo({ name: "", email: "", phone: "", availability: "" });
    setSelectedSkills([]);
    setSharedPlatforms([]);
    setIsSubmitting(false);
    onClose();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case "info":
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-lg font-medium mb-4 block">Tell us about yourself</Label>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="volunteer-name">Full Name *</Label>
                  <Input
                    id="volunteer-name"
                    value={volunteerInfo.name}
                    onChange={(e) => setVolunteerInfo({...volunteerInfo, name: e.target.value})}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="volunteer-email">Email Address *</Label>
                  <Input
                    id="volunteer-email"
                    type="email"
                    value={volunteerInfo.email}
                    onChange={(e) => setVolunteerInfo({...volunteerInfo, email: e.target.value})}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="volunteer-phone">Phone Number (Optional)</Label>
                  <Input
                    id="volunteer-phone"
                    type="tel"
                    value={volunteerInfo.phone}
                    onChange={(e) => setVolunteerInfo({...volunteerInfo, phone: e.target.value})}
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <Label htmlFor="volunteer-availability">Availability (Optional)</Label>
                  <Input
                    id="volunteer-availability"
                    value={volunteerInfo.availability}
                    onChange={(e) => setVolunteerInfo({...volunteerInfo, availability: e.target.value})}
                    placeholder="e.g., Weekends, Evenings, Specific days"
                  />
                </div>
              </div>
            </div>
            
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <i className="fas fa-hands-helping text-blue-600 mt-1"></i>
                  <div>
                    <p className="text-sm font-medium text-blue-800">Join Our Mission</p>
                    <p className="text-sm text-blue-600 mt-1">
                      Every volunteer helps us transform this historic sanctuary into a beacon of hope for our community.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "skills":
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-lg font-medium mb-4 block">Select your skills and interests</Label>
              <p className="text-sm text-gray-600 mb-4">Choose all areas where you'd like to help (select multiple):</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {VOLUNTEER_SKILLS.map((skill) => (
                  <Card 
                    key={skill.id} 
                    className={`cursor-pointer transition-all ${
                      selectedSkills.includes(skill.id) 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleSkillToggle(skill.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <Checkbox 
                          checked={selectedSkills.includes(skill.id)}
                          onChange={() => handleSkillToggle(skill.id)}
                        />
                        <i className={`${skill.icon} text-blue-600`}></i>
                        <span className="font-medium">{skill.label}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            {selectedSkills.length > 0 && (
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <p className="text-sm font-medium text-green-800">
                    Selected skills: {selectedSkills.length}
                  </p>
                  <p className="text-sm text-green-600 mt-1">
                    Great! We'll match you with volunteer opportunities in these areas.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "social":
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-lg font-medium mb-4 block">Help spread the word!</Label>
              <p className="text-gray-600 mb-4">
                Share our mission on social media to help us reach more volunteers and supporters.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SOCIAL_PLATFORMS.map((platform) => (
                  <Button
                    key={platform.id}
                    variant={sharedPlatforms.includes(platform.id) ? "default" : "outline"}
                    className={`h-16 ${sharedPlatforms.includes(platform.id) ? platform.color : ''}`}
                    onClick={() => handleSocialShare(platform.id)}
                  >
                    <div className="flex items-center space-x-3">
                      <i className={platform.icon}></i>
                      <div className="text-left">
                        <div className="font-medium">Share on {platform.name}</div>
                        {sharedPlatforms.includes(platform.id) && (
                          <div className="text-xs opacity-90">✓ Shared</div>
                        )}
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
            
            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <i className="fas fa-info-circle text-amber-600 mt-1"></i>
                  <div>
                    <p className="text-sm font-medium text-amber-800">Optional Step</p>
                    <p className="text-sm text-amber-600 mt-1">
                      Sharing is optional but helps us reach more people who want to make a difference in our community.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="fas fa-heart text-2xl text-green-600"></i>
                </div>
                <h3 className="font-semibold text-green-800 mb-2">Ready to Make a Difference?</h3>
                <p className="text-sm text-green-600">
                  Click "Complete Signup" to join our volunteer team and help transform this historic sanctuary!
                </p>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            Volunteer Signup - {steps[currentStep].title}
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600">
            {steps[currentStep].description}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Step {Object.keys(steps).indexOf(currentStep) + 1} of {Object.keys(steps).length}</span>
              <span>{steps[currentStep].progress}% Complete</span>
            </div>
            <Progress value={steps[currentStep].progress} className="h-2" />
          </div>
          
          {renderStepContent()}
          
          <div className="flex justify-between pt-6">
            {currentStep !== "info" && (
              <Button variant="outline" onClick={handleBack}>
                <i className="fas fa-arrow-left mr-2"></i>
                Back
              </Button>
            )}
            
            <div className="flex space-x-3 ml-auto">
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              
              {currentStep === "social" ? (
                <Button 
                  onClick={handleSubmit} 
                  className="btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-check mr-2"></i>
                      Complete Signup
                    </>
                  )}
                </Button>
              ) : (
                <Button onClick={handleNext} className="btn-primary">
                  Continue
                  <i className="fas fa-arrow-right ml-2"></i>
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}