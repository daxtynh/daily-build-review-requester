# Build Log: ReviewFlow

**Date**: December 6, 2025
**Project**: ReviewFlow - Review Request Message Generator
**Status**: Shipped

## Live URLs

- **Production**: https://review-requester-g91iftuiy-daxtynhs-projects.vercel.app
- **GitHub**: https://github.com/daxtynh/daily-build-review-requester

## What We Built

**ReviewFlow** is a free tool for local service businesses to generate personalized review request messages. The tool helps businesses like plumbers, salons, contractors, and restaurants ask their customers for Google reviews in a natural, non-awkward way.

### Core Features

1. **Message Generator**
   - Enter business name, customer name, service provided, and Google review link
   - Generates personalized review request message instantly

2. **Tone Selection**
   - Friendly (warm and appreciative)
   - Professional (formal business communication)
   - Casual (relaxed and conversational)

3. **Length Options**
   - Short (quick text message style)
   - Medium (balanced detail)
   - Long (full personalized letter)

4. **Easy Sharing**
   - One-click copy to clipboard
   - Direct send via SMS
   - Direct send via Email
   - Direct send via WhatsApp

5. **Email Capture**
   - Modal for collecting emails for future feature updates
   - Non-intrusive, opt-in only

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Analytics**: Vercel Analytics
- **Deployment**: Vercel
- **Language**: TypeScript

## Why This Idea

### The Problem
Local service businesses know they need Google reviews to rank in local search and win new customers. But asking for reviews feels awkward, and most businesses either:
1. Don't ask at all
2. Ask poorly ("Hey, can you leave us a review?")
3. Pay $250+/mo for enterprise solutions like Birdeye or Podium

### The Solution
A simple, free tool that generates natural-sounding review request messages. No signup required, no monthly fees. Just enter your details, copy the message, and send.

### Target Audience
- Plumbers, electricians, HVAC technicians
- Salons, barbershops, spas
- Restaurants, cafes
- Contractors, handymen
- Cleaners, landscapers
- Any local service business

### Monetization Path (Future)
- **Free**: Unlimited message generation
- **Pro ($29/mo)**: Saved templates, QR code generator, message history, custom branding
- **Business ($49/mo)**: Team accounts, analytics, Twilio SMS integration, API access

## Decisions Made

1. **No API keys required** - Kept it simple for v1. All functionality is client-side.
2. **No auth required** - Lower barrier to entry. Can add auth later for premium features.
3. **9 message templates** - 3 tones x 3 lengths = enough variety without overwhelming.
4. **Direct send links** - sms:, mailto:, and WhatsApp web links for one-click sending.
5. **Mobile-first responsive** - Most business owners will use this on their phones.

## What's Next (If Traction)

1. Add QR code generator for physical locations (print QR, customer scans, leaves review)
2. Add message history with localStorage
3. Add Twilio integration for auto-sending
4. Add analytics dashboard (which messages convert best)
5. Add team features for businesses with multiple employees
6. Add CRM integrations (HubSpot, Salesforce)

## Metrics to Track

- Page views (Vercel Analytics)
- Messages generated (could add event tracking)
- Email signups
- Return visitors
- Time on page

## Build Time

Approximately 45 minutes from idea selection to deployed product.

## Notes

- No external API keys needed
- Works entirely client-side
- Could add backend later for email storage, analytics, etc.
- Clean separation of concerns for easy iteration
