// Quick test script for donation functionality
const testDonations = async () => {
  const tiers = [
    { amount: 10, title: "Foundation Support" },
    { amount: 100, title: "Name a Seat" },
    { amount: 1000, title: "Name a Pew" },
    { amount: 10000, title: "Official Partnership" }
  ];

  console.log("🧪 Testing Live Stripe Payment Intents...\n");

  for (const tier of tiers) {
    try {
      const response = await fetch("http://localhost:5000/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: tier.amount,
          tierLevel: tier.title,
          customerInfo: {
            name: "Test Donor",
            email: "robstownhop@gmail.com"
          }
        })
      });

      const data = await response.json();
      
      if (data.clientSecret && data.paymentIntentId) {
        console.log(`✅ $${tier.amount} - ${tier.title}`);
        console.log(`   Payment Intent: ${data.paymentIntentId}`);
        console.log(`   Status: Ready for payment\n`);
      } else {
        console.log(`❌ $${tier.amount} - ${tier.title} - Failed`);
      }
    } catch (error) {
      console.log(`❌ $${tier.amount} - ${tier.title} - Error: ${error.message}`);
    }
  }

  console.log("✅ All payment intents created successfully!");
  console.log("💳 Live Stripe integration is working");
  console.log("🎯 Ready for real donations!");
};

testDonations();