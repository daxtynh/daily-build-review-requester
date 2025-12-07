# Ideas for Today

## Research Summary

### Sources Searched:
- Reddit small business discussions (r/smallbusiness, r/sweatystartup)
- Medium articles on Reddit-sourced business pain points
- B2B SaaS pricing comparisons
- Industry-specific software markets

### Key Pain Points Found:
1. **88% of spreadsheets contain errors** - businesses still manually managing critical workflows
2. **Late payments** are common - 50% of B2B sales affected by late payments in Q2 2024
3. **Review collection is awkward** - service businesses know they need Google reviews but hate asking
4. **QuickBooks frustrations** are universal - "Oh how I hate Intuit Quickbooks"
5. **Salon no-shows** cost significant revenue - 80-90% reduction possible with SMS reminders
6. **Client file sharing** still clunky for freelancers - too many passwords and platforms

### Who's Already Paying:
- Review management: Birdeye, Podium, Trustmary ($99-299/mo)
- Testimonial collection: Senja ($29/mo), Testimonial.to ($50/mo)
- Appointment reminders: GoReminders ($40-240/mo)
- QR Menus: $17-169/mo depending on features
- Client portals: $49 one-time to $50/mo

---

## Candidates

### 1. Review Request Generator for Local Businesses
- **Problem it solves**: Service businesses (plumbers, contractors, salons, restaurants) need Google reviews to rank but feel awkward asking. They need an easy way to generate personalized review request messages they can text/email to happy customers.
- **Target audience**: Local service businesses - plumbers, HVAC, electricians, cleaners, salons, restaurants
- **Recurring?**: YES - they need to ask after every job/visit
- **Do they have money?**: YES - these are established businesses spending on ads, software, trucks, employees
- **$20-50/mo justifiable?**: YES - Premium could include: bulk sending, QR codes for physical locations, analytics on which messages convert, integration with CRM
- **Non-dev friendly?**: YES - a 45-year-old plumber would instantly get "help me ask for reviews"
- **Competition**: Birdeye ($299/mo+), Podium ($249/mo+) - WAY too expensive for small local businesses. They're enterprise-focused.
- **Buildability**: Easy - no API needed, just generates copyable text messages
- **Requires API keys**: No (could add Twilio later for premium)
- **PASS/FAIL the money test?**: PASS

### 2. Client Delivery Portal for Freelance Photographers
- **Problem it solves**: Photographers need to deliver photos, collect payments, get feedback - currently using WeTransfer + Venmo + Email
- **Target audience**: Wedding/event photographers, portrait photographers
- **Recurring?**: Yes - need it for every client
- **Do they have money?**: Mixed - some hobbyists, some professionals
- **$20-50/mo justifiable?**: Yes for pros, harder for hobbyists
- **Non-dev friendly?**: Yes
- **Competition**: CloudSpot, Pixieset, Pic-Time - already well-established
- **Buildability**: Medium - needs file storage (Vercel Blob)
- **Requires API keys**: No but needs storage setup
- **PASS/FAIL the money test?**: PASS but competitive market

### 3. Appointment Reminder for Solo Service Providers
- **Problem it solves**: Solo hairdressers, massage therapists, personal trainers lose money on no-shows
- **Target audience**: Solo service providers without existing booking software
- **Recurring?**: YES - constant problem
- **Do they have money?**: Some - varies widely
- **$20-50/mo justifiable?**: Yes - no-show costs easily $50-100+ per occurrence
- **Non-dev friendly?**: Yes
- **Competition**: Calendly, Acuity, GoReminders - already dominant
- **Buildability**: Medium - needs scheduling logic, SMS integration (Twilio API)
- **Requires API keys**: YES (Twilio for SMS)
- **PASS/FAIL the money test?**: PASS but needs API key

### 4. Invoice Payment Reminder Generator
- **Problem it solves**: Small businesses chase late payments manually - awkward and time-consuming
- **Target audience**: Freelancers, contractors, small B2B businesses
- **Recurring?**: YES - happens with every invoice
- **Do they have money?**: Yes
- **$20-50/mo justifiable?**: Yes - cash flow is critical
- **Non-dev friendly?**: Yes
- **Competition**: Built into QuickBooks, FreshBooks - but people hate those tools
- **Buildability**: Easy - generate copyable reminder templates
- **Requires API keys**: No
- **PASS/FAIL the money test?**: PASS

### 5. Digital Menu Builder for Small Restaurants
- **Problem it solves**: Restaurants need QR code menus, hate paying monthly fees
- **Target audience**: Small restaurants, cafes, bars
- **Recurring?**: Yes - menus change seasonally
- **Do they have money?**: Yes - restaurants spend on POS, suppliers, marketing
- **$20-50/mo justifiable?**: Yes - competitors charge $17-169/mo
- **Non-dev friendly?**: Yes
- **Competition**: MenuTiger, Menubly, qReveal - saturated market
- **Buildability**: Medium - needs editor, QR generation
- **Requires API keys**: No
- **PASS/FAIL the money test?**: PASS but saturated

---

## Decision

**Chosen idea**: Review Request Generator for Local Businesses

### Why it passed the filters:

1. **Recurring**: Every completed job = opportunity to ask for a review. Plumbers, cleaners, contractors complete multiple jobs per day/week
2. **Has money**: Local service businesses are NOT cheap - they spend on trucks ($50k+), insurance ($5k+/yr), ads ($500+/mo). $30/mo is nothing.
3. **Clear pricing path**:
   - Free: Generate basic review request templates
   - Pro ($29/mo): Custom branding, QR codes for locations, bulk message history
   - Business ($49/mo): Team accounts, analytics, API access
4. **Non-dev friendly**: "I need more Google reviews" is THE pain point every local business owner understands
5. **Underserved**: Birdeye/Podium are $250+/mo enterprise solutions. There's no simple, affordable option for the solo plumber or 3-person salon
6. **No API needed**: Can build a fully functional v1 with just copyable text - add Twilio later for auto-sending

### Rejected alternatives:

- **Photographer portal**: Too competitive, well-served by CloudSpot/Pixieset
- **Appointment reminders**: Requires Twilio API for core functionality
- **Invoice reminders**: Less urgent pain - businesses already have invoicing tools
- **QR menus**: Saturated market, free options abundant

### Validation signals:

- Birdeye has $60M+ revenue focusing on this problem (but at enterprise level)
- Every local business owner complains about reviews
- Google Business Profile rankings heavily weighted by review count + recency
- Current workaround is "uhh... can you leave us a review?" with no follow-up
