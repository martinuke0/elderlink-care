# ElderLink Care

**Non-medical home care matching for seniors aging in place.**

America's 65+ population is growing fast. Rural counties and retirement destinations face acute shortages of home health and personal care aides. Families need help with companionship, errands, light housekeeping, meal prep, and transportation — not always full medical care.

This is a simple, practical platform to connect local caregivers with families. High demand, low supply, recurring revenue.

## Why this works
- Demographic certainty: 65+ growing 3%+ per year
- Rural supply is falling while urban is rising
- Non-medical keeps licensing lighter than full home health
- Families will pay $20-30/hr; caregivers keep most of it
- Platform takes 15-20% or charges monthly membership

## Clean architecture (KISS)
Next.js 14 App Router + Tailwind. Deploy to Vercel instantly. Extend with Supabase for profiles, availability, and messaging.

```
app/
  page.tsx          # Family request form
  caregivers/       # Caregiver signup
  dashboard/        # Simple matching view (stub)
```

## Action plan — start and profit

### Week 1: Local validation
1. Target a rural/aging county (Door County WI, Maine, New Hampshire, Appalachia, or any high 65+ area).
2. Deploy this and share in local Facebook groups, churches, senior centers, and Nextdoor.
3. Recruit 10 caregivers first (friends of family, stay-at-home parents, retirees looking for flexible work). Pay them well — $18-22/hr to start.
4. Offer first 3 families a discounted intro rate.

### Month 1: First paid matches
- Charge families $25-28/hr (you take $4-6).
- Or flat monthly subscription for priority matching ($99/mo).
- Use simple SMS/email notifications.

### Scale
- Add background check integration (Checkr or similar).
- Build trust with reviews and verified badges.
- Expand to neighboring counties.
- Partner with hospitals for discharge planning or Area Agencies on Aging.

**Realistic numbers:** 15 active caregivers × 20 hours/week × $5 platform fee = ~$6,000/month once running. Low overhead.

## Quick start
```bash
npm install
npm run dev
```

## Production next steps
- Supabase auth + tables (families, caregivers, requests)
- Stripe for payments / payouts
- Simple availability calendar
- SMS via Twilio

Solve a real problem. Keep it human and useful.