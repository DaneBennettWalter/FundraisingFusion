import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import FundraisingChart from "@/components/FundraisingChart";
import SimplifiedDonationFlow from "@/components/SimplifiedDonationFlow";
import { DONATION_TIERS, FUNDRAISING_GOAL, CURRENT_RAISED, TRANSACTION_SECURITY, RENOVATION_FUNDS } from "@/lib/constants";
import { useLanguage } from "@/hooks/useLanguage";
import { useDonationStats } from "@/hooks/use-donations";

export default function Donate() {
  const { t } = useLanguage();
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [selectedDonationAmount, setSelectedDonationAmount] = useState(0);
  const { data: donationStats } = useDonationStats();

  const currentRaised = donationStats?.totalRaised || CURRENT_RAISED;
  const progressPercentage = (currentRaised / FUNDRAISING_GOAL) * 100;

  const handleDonateClick = (amount: number) => {
    setSelectedDonationAmount(amount);
    setIsDonationModalOpen(true);
  };

  return (
    <div className="pt-20">
      {/* Fundraising Goal Section */}
      <section className="py-20 bg-[var(--neutral-light)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title text-left">{t.donate.title}</h2>
              <p className="text-lg mb-8 text-gray-700">
                {t.donate.description}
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
                  <span>${TRANSACTION_SECURITY.toLocaleString()} - Transaction Security & Preparation</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-tools text-[var(--warm-gold)] mr-3"></i>
                  <span>${RENOVATION_FUNDS.toLocaleString()} - Renovations & Safety Upgrades</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-plus text-[var(--warm-gold)] mr-3"></i>
                  <span>{t.donate.excessGifts}</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center">
              <FundraisingChart />
            </div>
          </div>
        </div>
      </section>

      {/* Donation Tiers */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.donate.waysToGive}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DONATION_TIERS.map((tier, index) => (
              <Card key={index} className={`donation-tier ${tier.featured ? 'featured' : ''}`}>
                <CardContent className="p-8 text-center">
                  <h4 className="text-2xl font-bold mb-2 text-[var(--primary-blue)]">
                    {tier.amount > 0 ? `$${tier.amount.toLocaleString()}` : 'Custom'}
                  </h4>
                  <h5 className="text-lg font-semibold mb-4 text-[var(--warm-gold)]">
                    {tier.title}
                  </h5>
                  <p className="text-gray-600 mb-6">
                    {tier.description}
                  </p>
                  <Button
                    onClick={() => handleDonateClick(tier.amount)}
                    className={tier.featured ? 'btn-primary' : 'btn-primary'}
                    variant={tier.featured ? 'default' : 'outline'}
                  >
                    {tier.amount > 0 ? 'Choose This' : 'Donate Now'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-20 bg-[var(--neutral-light)]">
        <div className="container mx-auto px-4">
          <h2 className="section-title">{t.donate.yourImpact}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <i className="fas fa-heart text-4xl text-[var(--warm-gold)] mb-4"></i>
                <h4 className="font-semibold mb-3">{t.donate.transformingLives}</h4>
                <p className="text-gray-600">
                  {t.donate.transformingLivesDescription}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <i className="fas fa-hands-helping text-4xl text-[var(--warm-gold)] mb-4"></i>
                <h4 className="font-semibold mb-3">{t.donate.buildingCommunity}</h4>
                <p className="text-gray-600">
                  {t.donate.buildingCommunityDescription}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <i className="fas fa-praying-hands text-4xl text-[var(--warm-gold)] mb-4"></i>
                <h4 className="font-semibold mb-3">{t.donate.advancingKingdom}</h4>
                <p className="text-gray-600">
                  {t.donate.advancingKingdomDescription}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tax Information */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-[var(--warm-gold)]">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-center">
                  {t.donate.taxDeductibleInfo}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-semibold mb-4">{t.donate.taxStatus}</h4>
                    <p className="text-gray-600 mb-4">
                      {t.donate.taxStatusDescription}
                    </p>
                    <p className="text-sm text-gray-500">
                      <strong>Tax ID:</strong> 12-3456789
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-4">{t.donate.donationReceipt}</h4>
                    <p className="text-gray-600 mb-4">
                      {t.donate.donationReceiptDescription}
                    </p>
                    <p className="text-sm text-gray-500">
                      For questions about your donation, please contact our finance team at donations@robstownhouseofprayer.org
                    </p>
                  </div>
                </div>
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
    </div>
  );
}
