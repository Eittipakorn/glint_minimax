# GLINT - Modern Cleaning Service Web Application

## Project Overview

**Project Name**: Glint
**Type**: Web Application (Service Booking Platform)
**Core Functionality**: A frictionless, aesthetic cleaning service platform offering instant quotes, gamified booking, and subscription management.
**Target Users**: Millennials & Gen Z (Ages 23-40); tech-native, visual-centric, values transparency and low-friction experiences.

---

## 1. UI/UX Specification

### Visual Design Strategy

**Vibe**: "Visual ASMR" — calming, organized, deeply satisfying.

**Color Palette**:
- **Backgrounds**: `#F5F7FA` (Off-white/Cool Grey) & `#FFFFFF` (Pure White)
- **Primary (Action)**: `#4F46E5` (Vibrant Digital Indigo - for buttons)
- **Secondary (Vibe)**: `#A5F3FC` (Icy Blue) & `#DDD6FE` (Soft Lavender)
- **Accent**: `#14B8A6` (Muted Teal - for success states/eco-friendly tags)
- **Typography Color**: `#111827` (Almost Black) for headings, `#4B5563` (Cool Grey) for body.

**Typography**:
- **Headings**: *Syne* (Bold, quirky, art-house feel)
- **Body**: *Inter* or *DM Sans* (Clean, high readability)

**Visual Effects**:
- Soft, large blur shadows (`box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05)`)
- Glassmorphism on the booking card (frosted glass effect)
- Subtle micro-animations (buttons scale down slightly on click)

### Layout Structure

- **Mobile-First Approach**: The booking flow must feel like a native app
- **Grid**: 12-column grid for desktop, fluid 1-column for mobile with 20px margins

---

## 2. Website Architecture & Copywriting

### A. Hero Section (Above the Fold)

*Goal: Instant resonance with "adulting" pain points.*

- **Headline (H1)**: "Adulting is hard. Cleaning doesn't have to be."
- **Subheadline**: "Book a vibe reset for your apartment in 60 seconds. No phone calls, no hidden fees, just spotless floors."
- **CTA Button**: "Get My Price" (Triggers Quiz)
- **Micro-copy**: "✨ 100% Vetted Cleaners • 🔒 Secure Payment"

### B. The "Vibe Detector" Quiz (Lead Gen)

*Goal: Low-friction entry point that feels fun, not like a form.*

- **Format**: Modal overlay or slide-in panel
- **Step 1**: "How messy are we talking?" (Options: "Just a dust-up", "It's been a week", "My parents are visiting help me")
- **Step 2**: "How big is the crib?" (Studio, 1BR, 2BR, Penthouse)
- **Step 3**: "Do you have fur babies?" (Yes/No toggle)
- **Result**: Instant price calculation
- **Email Capture**: "Where should we send the receipt?"

### C. Social Proof (UGC Style)

*Goal: Trust through relatability.*

- **Heading**: "The Internet Approves"
- **Format**: Horizontal scroll of TikTok-style vertical video thumbnails or tweet-style reviews
- **Copy Example**: "Honestly, coming home to a clean apartment is my love language now. 10/10 recommend Glint." — @Sarah_DigitalNomad

### D. Pricing & Packages

*Goal: Radical transparency.*

- **Heading**: "No Hidden Dust. No Hidden Fees."
- **Card 1: The Reset** (Deep Clean) - "For when things got out of hand."
- **Card 2: The Maintenance** (Standard) - "Keep the vibe right."
- **Feature**: Toggle switch for "One-Time" vs. "Subscribe & Save 15%"

### E. Subscription Plans

*Goal: Recurring revenue with easy management.*

- **Heading**: "The Clean Girl Aesthetic Club"
- **Plans**: Weekly, Bi-weekly, Monthly
- **Feature**: One-click pause, no questions asked

### F. Referral Program

*Goal: Viral growth through gamification.*

- **Heading**: "Gatekeeping is out. Spreading good vibes is in."
- **Offer**: "Give $15, get a free fridge deep-clean"
- **Progress**: Visual progress bar showing credits earned

### G. User Dashboard

*Goal: Complete booking management.*

- **Upcoming**: Countdown timer to next clean
- **Cleaner Profile**: Photo, Name, and "Fun Fact"
- **Subscription Control**: Skip/Reschedule features

### H. Footer

- **Links**: "Our Story", "The Cleaners", "FAQ", "Gift Cards"
- **Socials**: Instagram, TikTok, Twitter icons

---

## 3. Functional Specification

### 1. Frictionless Booking Engine

- **Logic**:
  1. User passes Quiz parameters
  2. System suggests time slots based on real-time availability
  3. **Payment**: Integration with Stripe Elements
  4. **One-Tap Pay**: Apple Pay / Google Pay button is mandatory
- **Constraint**: The entire flow from Landing Page to "Booking Confirmed" must take fewer than 5 clicks

### 2. User Dashboard (The "Command Center")

- **Upcoming**: Countdown timer to next clean
- **Cleaner Profile**: Photo, Name, and "Fun Fact" about the cleaner assigned
- **Subscription Control**:
  - **Feature**: "Skip this Month" toggle (One-click pause, no questions asked)
  - **Feature**: "Reschedule" drag-and-drop calendar

### 3. Gamified Referral Program

- **Mechanism**: Double-sided incentive
- **Copy**: "Spill the Tea (and get paid)"
- **Offer**: "Give your bestie $20 off their first clean, get $20 credit for your next one"
- **Visual**: Progress bar showing "Credits Earned: $40"

### 4. Notification System

- **Channel**: SMS and Email
- **Tone**:
  - *Reminder:* "Heads up! We're coming to reset your space tomorrow at 10 AM. Please hide the embarrassing stuff."
  - *Completion:* "We're done! Your home is officially glowing. ✨"

---

## 4. Technical Implementation

### Frontend

- **Framework**: Next.js (React) with TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion

### Backend & Database

- **BaaS**: Supabase (for Auth, Database, Real-time)
- **API Logic**: Next.js API routes

### Third-Party Integrations

- **Payments**: Stripe (Connect for paying cleaners, Standard for collecting revenue)
- **Calendar**: Google Calendar API
- **SMS**: Twilio

---

## 5. Acceptance Criteria

- **Performance**: Lighthouse score of 95+ on Performance and Accessibility
- **Visuals**: Implementation matches the "Cool Tones" palette and "Syne/Inter" typography exactly
- **Tone**: All micro-copy adheres to the "Friendly/Gen Z" persona
- **Speed**: Booking process completion time under 90 seconds for first-time user
