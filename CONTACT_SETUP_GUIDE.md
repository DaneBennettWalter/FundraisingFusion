# Robstown House of Prayer - Contact Information Setup Guide

## Action Items for Contact Setup

### 1. Phone Number Setup

**IMMEDIATE ACTION: Google Voice Setup**
1. Go to https://voice.google.com
2. Sign in with your Google account (or create one for the organization)
3. Click "Get a number"
4. Search for available numbers in the 361 area code with these patterns:
   - Try: 361-XXX-7729 (PRAY)
   - Try: 361-XXX-5673 (LORD)
   - Try: 361-XXX-4673 (HOPE)
   - Try: 361-XXX-4659 (HOLY)

**PROFESSIONAL OPTION: Vanity Number Services**
- **Grasshopper** ($29/month): https://grasshopper.com
  - Best for: Professional vanity numbers with multiple extensions
  - Can get: 1-800-GO-PRAY or similar
  
- **RingCentral** ($20-30/month): https://www.ringcentral.com
  - Best for: Full-featured business phone system
  - Includes: Voicemail transcription, call forwarding, text messaging

### 2. Email Setup

**RECOMMENDED: Google Workspace**
1. Go to https://workspace.google.com
2. Sign up for Business Starter ($6/user/month)
3. Register domain: robstownhop.org or robstownhouseofprayer.org
4. Create these email addresses:
   - contact@robstownhop.org (main)
   - prayer@robstownhop.org (prayer requests)
   - donate@robstownhop.org (donations)
   - info@robstownhop.org (general)

**FREE ALTERNATIVE**
1. Register domain at Namecheap.com (~$12/year)
2. Use their free email forwarding to Gmail
3. Set up Gmail to send as your domain

### 3. Social Media Account Setup

Create accounts with username **@RobstownHOP** on:

**Facebook**
1. Go to https://facebook.com/pages/create
2. Choose "Nonprofit organization"
3. Page name: "Robstown House of Prayer"
4. Username: @RobstownHOP
5. Add profile/cover photos from website gallery

**Instagram**
1. Download Instagram app
2. Sign up with email: contact@robstownhop.org
3. Username: @RobstownHOP
4. Bio: "Restoring Hope, Building Community 🙏 Historic sanctuary restoration in Robstown, TX"
5. Link to website

**YouTube**
1. Sign in with organization Google account
2. Go to https://youtube.com/channel_switcher
3. Create channel: "Robstown House of Prayer"
4. Custom URL: @RobstownHOP (after eligibility)

**Twitter/X**
1. Go to https://twitter.com/signup
2. Username: @RobstownHOP
3. Display name: "Robstown House of Prayer"
4. Bio: Similar to Instagram

### 4. Update Website Contact Info

Once you have the real contact information, update the file:
`client/src/lib/contactInfo.ts`

Replace:
- Phone number: "(361) 555-PRAY" → Your actual number
- Email: "contact@robstownhop.org" → Your actual email
- Social media links → Your actual profile URLs

### 5. Tax ID / EIN Setup

If you don't have a 501(c)(3) status yet:
1. Apply for EIN at https://www.irs.gov/businesses/small-businesses-self-employed/apply-for-an-employer-identification-number-ein-online
2. File Form 1023-EZ for 501(c)(3) status
3. Update the Tax ID in contactInfo.ts once received

## Priority Order

1. **TODAY**: Set up Google Voice phone number (free, immediate)
2. **THIS WEEK**: Create social media accounts
3. **NEXT WEEK**: Set up professional email with domain
4. **LATER**: Consider upgrading to professional phone service

## Notes

- All social media accounts should use consistent branding
- Upload the church photos from the website as profile/cover images
- Keep all login credentials in a secure password manager
- Consider setting up 2-factor authentication on all accounts