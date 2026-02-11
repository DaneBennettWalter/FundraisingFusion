# Stripe Live Payment Testing Guide

## Live API Keys Status
✅ **STRIPE_SECRET_KEY** - Live secret key configured
✅ **VITE_STRIPE_PUBLIC_KEY** - Live publishable key configured

## Testing Payment Flow

### 1. Test with Real Payment Methods
**IMPORTANT**: With live keys, you'll be charged real money for test payments.

**Safe Testing Options:**
- Use Stripe test cards (won't work with live keys)
- Use a real card with small amounts ($1-2) and refund immediately
- Have a friend/family member test with permission

### 2. Stripe Test Cards (for reference)
These ONLY work with test keys (sk_test_), not live keys:
- **Visa**: 4242 4242 4242 4242
- **Visa (debit)**: 4000 0566 5566 5556
- **Mastercard**: 5555 5555 5555 4444
- **American Express**: 3782 8224 6310 005

### 3. Monitoring Live Payments

**Stripe Dashboard**: https://dashboard.stripe.com/payments
- View all successful payments
- See customer information
- Issue refunds if needed
- Monitor payment status

### 4. Testing Checklist

Test each donation tier:
- [ ] $10 - Foundation Support
- [ ] $100 - Name a Seat  
- [ ] $1,000 - Name a Pew
- [ ] $10,000 - Official Partnership

Test scenarios:
- [ ] Successful payment completion
- [ ] Failed payment (declined card)
- [ ] Payment abandonment (close modal)
- [ ] Different payment methods (Visa, Mastercard, etc.)

### 5. Verification Steps

After each test payment:
1. Check Stripe Dashboard for payment record
2. Verify email confirmation sent
3. Check admin dashboard for donation tracking
4. Confirm donor information saved correctly

### 6. Refund Process (if needed)

For test payments with real money:
1. Go to Stripe Dashboard
2. Find the payment
3. Click "Refund" 
4. Process full refund
5. Refunds typically process in 5-10 business days

## Security Notes

- Live keys process real money
- Never share live secret keys
- Monitor dashboard for any unexpected charges
- Set up webhook endpoints for payment confirmations (future enhancement)

## Current Integration Status

✅ Payment intent creation working
✅ Stripe Elements integration complete  
✅ Payment confirmation flow functional
✅ Admin dashboard tracking payments
✅ Real contact information integrated