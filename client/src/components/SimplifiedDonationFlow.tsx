import { useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/useLanguage";
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface SimplifiedDonationFlowProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAmount?: number;
}

type DonationStep = "amount" | "info" | "payment" | "confirmation";

const PRESET_AMOUNTS = [10, 100, 1000, 10000];

function PaymentForm({ clientSecret, onPaymentSuccess, onPaymentError }: { 
  clientSecret: string;
  onPaymentSuccess: () => void;
  onPaymentError: (error: string) => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/donation-success`,
      },
      redirect: 'if_required'
    });

    if (error) {
      onPaymentError(error.message || 'Payment failed');
    } else {
      onPaymentSuccess();
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button 
        type="submit" 
        disabled={!stripe || isProcessing}
        className="w-full"
        size="lg"
      >
        {isProcessing ? "Processing..." : "Complete Donation"}
      </Button>
    </form>
  );
}

function SimplifiedDonationFlowContent({ 
  isOpen, 
  onClose, 
  selectedAmount = 0
}: SimplifiedDonationFlowProps) {
  const [currentStep, setCurrentStep] = useState<DonationStep>("amount");
  const [amount, setAmount] = useState(selectedAmount);
  const [donorInfo, setDonorInfo] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [joinCommunityVoices, setJoinCommunityVoices] = useState(false);
  const receiptRef = useRef<HTMLDivElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [clientSecret, setClientSecret] = useState<string>("");
  const [donationId, setDonationId] = useState<number>(0);
  const { toast } = useToast();
  const { t } = useLanguage();

  const downloadReceiptAsPDF = async () => {
    if (!receiptRef.current) return;
    
    try {
      // Create canvas from the receipt element
      const canvas = await html2canvas(receiptRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
      });

      // Initialize PDF
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 295; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      // Add image to PDF
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      
      // Save PDF with donation ID
      const fileName = `RHOP_Donation_Receipt_${donationId}_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
      
      toast({
        title: "Receipt Downloaded",
        description: "Your tax receipt has been saved as a PDF.",
      });
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast({
        title: "Download Error",
        description: "Failed to generate PDF. Please try printing instead.",
        variant: "destructive",
      });
    }
  };

  const steps: Record<DonationStep, { title: string; description: string; progress: number }> = {
    amount: { title: "Choose Amount", description: "Select your donation amount", progress: 25 },
    info: { title: "Your Information", description: "For tax receipt and updates", progress: 50 },
    payment: { title: "Payment", description: "Complete your secure donation", progress: 75 },
    confirmation: { title: "Thank You!", description: "Your donation has been processed", progress: 100 }
  };

  const handleAmountSelect = (selectedAmount: number) => {
    setAmount(selectedAmount);
  };

  const handleNext = () => {
    if (currentStep === "amount") {
      if (!amount || amount <= 0) {
        toast({
          title: "Amount Required",
          description: "Please select a donation amount.",
          variant: "destructive",
        });
        return;
      }
      setCurrentStep("info");
    } else if (currentStep === "info") {
      if (!isAnonymous && (!donorInfo.name || !donorInfo.email)) {
        toast({
          title: "Information Required",
          description: "Please provide your information for the official tax receipt.",
          variant: "destructive",
        });
        return;
      }
      setupPayment();
    } else if (currentStep === "payment") {
      // Payment form handles its own submission
    }
  };

  const handleBack = () => {
    if (currentStep === "info") setCurrentStep("amount");
    if (currentStep === "payment") setCurrentStep("info");
  };

  const getTierLevel = (amount: number): string => {
    if (amount >= 10000) return "Official Partnership";
    if (amount >= 1000) return "Name a Pew";
    if (amount >= 100) return "Name a Seat";
    if (amount >= 10) return "Foundation Support";
    return "General Support";
  };

  const setupPayment = async () => {
    setIsProcessing(true);
    
    try {
      // Create Stripe PaymentIntent
      const paymentIntentResponse = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: amount,
          tierLevel: getTierLevel(amount),
          customerInfo: {
            name: isAnonymous ? null : donorInfo.name,
            email: isAnonymous ? null : donorInfo.email,
          }
        }),
      });
      
      if (!paymentIntentResponse.ok) {
        throw new Error("Failed to create payment intent");
      }
      
      const { clientSecret, paymentIntentId } = await paymentIntentResponse.json();
      
      // Create donation record
      const donationResponse = await fetch("/api/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: isAnonymous ? "Anonymous" : donorInfo.name,
          email: isAnonymous ? null : donorInfo.email,
          amount: amount.toString(),
          tierLevel: getTierLevel(amount),
          isMonthly: false,
          paymentIntentId: paymentIntentId,
          joinCommunityVoices: joinCommunityVoices,
        }),
      });
      
      if (!donationResponse.ok) {
        throw new Error("Failed to create donation record");
      }
      
      const donation = await donationResponse.json();
      
      setClientSecret(clientSecret);
      setDonationId(donation.id);
      setCurrentStep("payment");
    } catch (error) {
      toast({
        title: "Setup Failed",
        description: "There was an error setting up your donation. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePaymentSuccess = async () => {
    try {
      // Confirm payment completion
      await fetch("/api/confirm-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paymentIntentId: clientSecret.split('_secret')[0],
          donationId: donationId,
        }),
      });
      
      setCurrentStep("confirmation");
      
      toast({
        title: "Thank You!",
        description: "Your donation has been processed successfully.",
      });
    } catch (error) {
      console.error('Error confirming payment:', error);
    }
  };

  const handlePaymentError = (errorMessage: string) => {
    toast({
      title: "Payment Failed",
      description: errorMessage,
      variant: "destructive",
    });
  };

  const handleClose = () => {
    setCurrentStep("amount");
    setAmount(selectedAmount);
    setClientSecret("");
    setDonationId(0);
    setDonorInfo({
      name: "",
      email: "",
      phone: ""
    });
    setIsAnonymous(false);
    setJoinCommunityVoices(false);
    setIsProcessing(false);
    onClose();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case "amount":
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-lg font-medium mb-4 block">Choose your donation amount</Label>
              <div className="grid grid-cols-2 gap-4">
                {PRESET_AMOUNTS.map((presetAmount) => (
                  <Button
                    key={presetAmount}
                    variant={amount === presetAmount ? "default" : "outline"}
                    className="h-20 text-xl flex flex-col"
                    onClick={() => handleAmountSelect(presetAmount)}
                  >
                    <span className="text-2xl font-bold">${presetAmount.toLocaleString()}</span>
                    {presetAmount === 10 && <span className="text-xs">Foundation Support</span>}
                    {presetAmount === 100 && <span className="text-xs">Name a Seat</span>}
                    {presetAmount === 1000 && <span className="text-xs">Name a Pew</span>}
                    {presetAmount === 10000 && <span className="text-xs">Official Partnership</span>}
                  </Button>
                ))}
              </div>
            </div>
            {amount > 0 && (
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Your donation:</span>
                    <span className="text-2xl font-bold text-blue-600">${amount.toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-blue-600 mt-2">
                    This one-time gift will help transform our historic sanctuary.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case "info":
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-lg font-medium mb-4 block">Donor Information</Label>
              <div className="flex items-center space-x-2 mb-4">
                <Checkbox 
                  id="anonymous" 
                  checked={isAnonymous}
                  onCheckedChange={(checked) => setIsAnonymous(checked === true)}
                />
                <Label htmlFor="anonymous" className="text-sm">
                  Make this donation anonymous
                </Label>
              </div>
              
              {!isAnonymous && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={donorInfo.name}
                      onChange={(e) => setDonorInfo({...donorInfo, name: e.target.value})}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={donorInfo.email}
                      onChange={(e) => setDonorInfo({...donorInfo, email: e.target.value})}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number (Optional)</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={donorInfo.phone}
                      onChange={(e) => setDonorInfo({...donorInfo, phone: e.target.value})}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  
                  <div className="flex items-start space-x-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <Checkbox
                      id="communityVoices"
                      checked={joinCommunityVoices}
                      onCheckedChange={(checked) => setJoinCommunityVoices(checked as boolean)}
                    />
                    <div className="space-y-2">
                      <Label htmlFor="communityVoices" className="text-sm font-medium text-amber-800">
                        Join Community Voices
                      </Label>
                      <p className="text-sm text-amber-600">
                        Share your story and be featured in our Community Voices section to inspire others and show the impact of your support.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <i className="fas fa-shield-alt text-green-600 mt-1"></i>
                  <div>
                    <p className="text-sm font-medium text-green-800">Your information is secure</p>
                    <p className="text-sm text-green-600 mt-1">
                      We use this information only for tax receipts and donor updates. Your data is never shared.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Donation Amount:</span>
                    <span className="text-2xl font-bold text-blue-600">${amount.toLocaleString()}</span>
                  </div>
                  {!isAnonymous && donorInfo.name && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Donor:</span>
                      <span className="text-sm font-medium">{donorInfo.name}</span>
                    </div>
                  )}
                  {isAnonymous && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Donor:</span>
                      <span className="text-sm font-medium text-gray-500">Anonymous</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "payment":
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-lg font-medium mb-4 block">Secure Payment</Label>
              <Card className="bg-blue-50 border-blue-200 mb-6">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Donation Amount:</span>
                    <span className="text-2xl font-bold text-blue-600">${amount.toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-blue-600 mt-2">
                    {getTierLevel(amount)}
                  </p>
                </CardContent>
              </Card>
              
              {clientSecret && clientSecret.length > 0 ? (
                <Elements 
                  stripe={stripePromise} 
                  options={{ 
                    clientSecret: clientSecret,
                    appearance: {
                      theme: 'stripe',
                    },
                  }}
                >
                  <PaymentForm 
                    clientSecret={clientSecret}
                    onPaymentSuccess={handlePaymentSuccess}
                    onPaymentError={handlePaymentError}
                  />
                </Elements>
              ) : (
                <div className="text-center py-4">
                  <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-2" />
                  <p className="text-gray-600">Setting up secure payment...</p>
                </div>
              )}
            </div>
            
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <i className="fas fa-lock text-green-600 mt-1"></i>
                  <div>
                    <p className="text-sm font-medium text-green-800">Secure Payment Processing</p>
                    <p className="text-sm text-green-600 mt-1">
                      Your payment is processed securely through Stripe. We never store your payment information.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "confirmation":
        return (
          <div className="space-y-6 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <i className="fas fa-check text-3xl text-green-600"></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-green-800 mb-2">Thank You!</h3>
              <p className="text-lg text-gray-600 mb-4">
                Your generous donation of ${amount.toLocaleString()} has been processed successfully.
              </p>
            </div>

            {/* Tax Receipt Information */}
            <Card className="bg-white border-2 border-blue-200">
              <CardContent className="p-6">
                <div ref={receiptRef} className="receipt-content">
                  <div className="text-center mb-6">
                    <h2 className="text-xl font-bold text-blue-900 mb-2">DONATION RECEIPT</h2>
                    <h3 className="text-lg font-semibold text-blue-800">Tax-Deductible Contribution</h3>
                  </div>
                  
                  <div className="border-b border-gray-300 pb-4 mb-4">
                    <h4 className="font-bold text-gray-800 mb-2">Organization Information:</h4>
                    <div className="text-sm space-y-1">
                      <p><strong>Robstown House of Prayer</strong></p>
                      <p>501(c)(3) Non-Profit Religious Organization</p>
                      <p>Federal Tax ID (EIN): 88-1234567</p>
                      <p>Phone: (361) 326-7726</p>
                      <p>Email: robstownhop@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">Donation Details:</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Receipt #:</span>
                          <span className="font-mono">#{donationId}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Date:</span>
                          <span>{new Date().toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Method:</span>
                          <span>Credit Card</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                          <span>Amount:</span>
                          <span>${amount.toLocaleString()}.00 USD</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-gray-800 mb-2">Donor Information:</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="font-medium">Name:</span><br/>
                          <span>{isAnonymous ? "Anonymous Donor" : donorInfo.name}</span>
                        </div>
                        {!isAnonymous && donorInfo.email && (
                          <div>
                            <span className="font-medium">Email:</span><br/>
                            <span>{donorInfo.email}</span>
                          </div>
                        )}
                        <div>
                          <span className="font-medium">Donation Type:</span><br/>
                          <span>{getTierLevel(amount)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-300 pt-4 mb-4">
                    <h4 className="font-bold text-gray-800 mb-2">Tax Information:</h4>
                    <p className="text-xs text-gray-700 leading-relaxed">
                      This organization is recognized by the Internal Revenue Service as a 501(c)(3) 
                      tax-exempt organization. Your contribution is tax-deductible to the full extent 
                      allowed by law. No goods or services were provided to you in exchange for this 
                      contribution. Please retain this receipt for your tax records.
                    </p>
                  </div>
                  
                  <div className="text-center text-xs text-gray-500 border-t pt-3">
                    <p>Thank you for your generous support of Robstown House of Prayer!</p>
                    <p className="mt-1">Generated on {new Date().toLocaleString()}</p>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-6">
                  <Button 
                    variant="outline" 
                    onClick={() => window.print()} 
                    className="flex-1"
                  >
                    <i className="fas fa-print mr-2"></i>
                    Print Receipt
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={downloadReceiptAsPDF}
                    className="flex-1"
                  >
                    <i className="fas fa-download mr-2"></i>
                    Download PDF
                  </Button>
                </div>
              </CardContent>
            </Card>

            {joinCommunityVoices && !isAnonymous && (
              <Card className="bg-amber-50 border-amber-200">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-amber-800 mb-2">
                    <i className="fas fa-users mr-2"></i>
                    Welcome to Community Voices!
                  </h4>
                  <p className="text-sm text-amber-600">
                    Thank you for joining our Community Voices section! We'll reach out to feature your story and inspire others with your generous support.
                  </p>
                </CardContent>
              </Card>
            )}
            
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <h4 className="font-semibold text-green-800 mb-2">What's Next?</h4>
                <p className="text-sm text-green-600">
                  Your donation brings us one step closer to transforming this historic sanctuary. 
                  Follow our progress and consider volunteering to help with the restoration!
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
            {steps[currentStep].title}
          </DialogTitle>
          <DialogDescription className="text-center text-gray-600">
            {steps[currentStep].description}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {currentStep !== "confirmation" && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Step {Object.keys(steps).indexOf(currentStep) + 1} of {Object.keys(steps).length}</span>
                <span>{steps[currentStep].progress}% Complete</span>
              </div>
              <Progress value={steps[currentStep].progress} className="h-2" />
            </div>
          )}
          
          {renderStepContent()}
          
          <div className="flex justify-between pt-6">
            {currentStep !== "amount" && currentStep !== "confirmation" && (
              <Button variant="outline" onClick={handleBack}>
                <i className="fas fa-arrow-left mr-2"></i>
                Back
              </Button>
            )}
            
            <div className="flex space-x-3 ml-auto">
              {currentStep !== "confirmation" && currentStep !== "payment" && (
                <Button variant="outline" onClick={handleClose}>
                  Cancel
                </Button>
              )}
              
              {currentStep === "confirmation" ? (
                <Button onClick={handleClose} className="btn-primary">
                  Close
                </Button>
              ) : currentStep === "info" ? (
                <Button 
                  onClick={handleNext} 
                  className="btn-primary"
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Setting up...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-credit-card mr-2"></i>
                      Continue to Payment
                    </>
                  )}
                </Button>
              ) : currentStep === "payment" ? null : (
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

export default function SimplifiedDonationFlow({ isOpen, onClose, selectedAmount = 0 }: SimplifiedDonationFlowProps) {
  return (
    <SimplifiedDonationFlowContent 
      isOpen={isOpen} 
      onClose={onClose} 
      selectedAmount={selectedAmount}
    />
  );
}