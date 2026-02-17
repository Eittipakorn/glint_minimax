'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  SparklesIcon,
  CheckCircleIcon,
  StarIcon,
  ArrowRightIcon,
  XMarkIcon,
  UserIcon,
  CalendarIcon,
  CreditCardIcon,
  GiftIcon,
  PauseIcon,
  HomeIcon,
  ChatBubbleLeftRightIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'

// Mock data for reviews
const reviews = [
  {
    id: 1,
    name: "Sarah Chen",
    handle: "@sarah_digitalnomad",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    content: "Honestly, coming home to a clean apartment is my love language now. 10/10 recommend Glint. My place has never looked this good and I'm literally the messiest person alive 💀",
    rating: 5,
    date: "2 days ago"
  },
  {
    id: 2,
    name: "Marcus Johnson",
    handle: "@marcusj_dev",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    content: "No cap, I was living in a disaster zone. Glint showed up and my apartment looks like a magazine cover now. The cleaner was super nice and didn't judge my pile of unwashed dishes 🙏",
    rating: 5,
    date: "1 week ago"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    handle: "@emily.designs",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    content: "The subscription feature is actually life-changing. I pay monthly and they come every two weeks. My apartment has never been this consistently clean?? Living my clean girl era ✨",
    rating: 5,
    date: "3 days ago"
  },
  {
    id: 4,
    name: "Jake Williams",
    handle: "@jakew_fitness",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    content: "MVP service fr fr. I work 80 hours a week and have zero time to clean. Glint is literally my secret weapon. My place looks bomb every single time.",
    rating: 5,
    date: "5 days ago"
  }
]

// Pricing packages
const pricingPackages = [
  {
    name: "The Reset",
    description: "Deep clean for when things got out of hand",
    price: 149,
    priceId: "reset",
    features: [
      "Full deep clean of all rooms",
      "Inside appliances",
      "Baseboards & blinds",
      "Window washing",
      "4-5 hours of cleaning",
      "Eco-friendly products"
    ],
    popular: false,
    color: "from-cyan-400 to-blue-500"
  },
  {
    name: "The Maintenance",
    description: "Keep the vibe right",
    price: 89,
    priceId: "maintenance",
    features: [
      "Standard clean of all rooms",
      "Kitchen & bathroom scrub",
      "Floors & surfaces",
      "2-3 hours of cleaning",
      "Eco-friendly products",
      "Happy cleaner vibes ✨"
    ],
    popular: true,
    color: "from-indigo-500 to-purple-500"
  }
]

// Subscription plans
const subscriptionPlans = [
  {
    name: "Weekly",
    description: "For the clean freaks",
    discount: "20%",
    price: 71,
    originalPrice: 89,
    features: ["Every week", "Same cleaner", "Flexible scheduling", "Pause anytime"]
  },
  {
    name: "Bi-weekly",
    description: "The sweet spot",
    discount: "15%",
    price: 76,
    originalPrice: 89,
    features: ["Every 2 weeks", "Same cleaner", "Flexible scheduling", "Pause anytime"]
  },
  {
    name: "Monthly",
    description: "Keep it basic",
    discount: "10%",
    price: 80,
    originalPrice: 89,
    features: ["Once a month", "Same cleaner", "Flexible scheduling", "Pause anytime"]
  }
]

// Time slots
const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"
]

// Quiz questions
const quizQuestions = [
  {
    id: 1,
    question: "How messy are we talking?",
    options: [
      { label: "Just a dust-up", value: "light", multiplier: 1 },
      { label: "It's been a week", value: "medium", multiplier: 1.3 },
      { label: "My parents are visiting help me", value: "heavy", multiplier: 1.8 }
    ]
  },
  {
    id: 2,
    question: "How big is the crib?",
    options: [
      { label: "Studio", value: "studio", basePrice: 60 },
      { label: "1 Bedroom", value: "1br", basePrice: 80 },
      { label: "2 Bedroom", value: "2br", basePrice: 110 },
      { label: "Penthouse", value: "penthouse", basePrice: 160 }
    ]
  },
  {
    id: 3,
    question: "Do you have fur babies?",
    options: [
      { label: "Yes 🐕", value: "yes", addOn: 20 },
      { label: "No, I'm allergic to love", value: "no", addOn: 0 }
    ]
  }
]

export default function Home() {
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizStep, setQuizStep] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState<any>({})
  const [showBooking, setShowBooking] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedDate, setSelectedDate] = useState("")
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)
  const [showReferral, setShowReferral] = useState(false)
  const [referralCode] = useState("GLINTBFF20")

  // Calculate price based on quiz answers
  const calculatePrice = () => {
    const messLevel = quizAnswers[0]?.multiplier || 1
    const sizeBase = quizAnswers[1]?.basePrice || 80
    const petAddOn = quizAnswers[2]?.addOn || 0
    return Math.round(sizeBase * messLevel + petAddOn)
  }

  // Handle quiz answer
  const handleQuizAnswer = (answer: any, step: number) => {
    setQuizAnswers({ ...quizAnswers, [step]: answer })
    if (step < 2) {
      setQuizStep(step + 1)
    } else {
      setShowQuiz(false)
      setShowBooking(true)
    }
  }

  // Handle booking
  const handleBooking = () => {
    setShowBooking(false)
    setShowSuccess(true)
  }

  // Copy referral code
  const copyReferralCode = () => {
    navigator.clipboard.writeText(referralCode)
  }

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <SparklesIcon className="w-8 h-8 text-primary" />
            <span className="font-heading font-bold text-2xl text-text-heading">glint</span>
          </motion.div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-text-body hover:text-primary transition-colors">How It Works</a>
            <a href="#pricing" className="text-text-body hover:text-primary transition-colors">Pricing</a>
            <a href="#subscriptions" className="text-text-body hover:text-primary transition-colors">Subscriptions</a>
            <button
              onClick={() => setShowDashboard(true)}
              className="flex items-center gap-2 text-text-body hover:text-primary transition-colors"
            >
              <UserIcon className="w-5 h-5" />
              <span>My Account</span>
            </button>
          </div>
          <button
            onClick={() => setShowQuiz(true)}
            className="btn-primary text-sm"
          >
            Book Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen pt-24 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-lavender rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-secondary to-lavender rounded-full filter blur-[100px] opacity-20"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-32">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                ✨ Now serving 50+ cities nationwide
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-5xl md:text-7xl font-bold text-text-heading mb-6 leading-tight"
            >
              Adulting is hard.<br />
              <span className="gradient-text">Cleaning doesn't have to be.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-text-body mb-10 max-w-2xl mx-auto"
            >
              Book a vibe reset for your apartment in 60 seconds. No phone calls, no hidden fees, just spotless floors.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button
                onClick={() => setShowQuiz(true)}
                className="btn-primary text-lg px-10 py-5"
              >
                Get My Price 💫
              </button>
              <button
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-secondary"
              >
                See How It Works
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center justify-center gap-6 mt-8 text-text-light"
            >
              <span className="flex items-center gap-2">
                <CheckCircleIcon className="w-5 h-5 text-accent" />
                100% Vetted Cleaners
              </span>
              <span className="flex items-center gap-2">
                <CheckCircleIcon className="w-5 h-5 text-accent" />
                Secure Payment
              </span>
              <span className="flex items-center gap-2">
                <CheckCircleIcon className="w-5 h-5 text-accent" />
                Satisfaction Guaranteed
              </span>
            </motion.div>
          </div>

          {/* Floating images */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute bottom-0 left-10 w-48 h-64 rounded-3xl overflow-hidden shadow-soft hidden lg:block"
          >
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=600&fit=crop"
              alt="Clean kitchen"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute bottom-0 right-10 w-56 h-72 rounded-3xl overflow-hidden shadow-soft hidden lg:block"
          >
            <img
              src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400&h=600&fit=crop"
              alt="Clean living room"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-heading mb-4">
              Easy peasy lemon squeezy
            </h2>
            <p className="text-xl text-text-body max-w-2xl mx-auto">
              Three steps to a cleaner apartment and more free time for things that actually matter
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Take the Quiz",
                description: "Answer a few quick questions about your space. It's so easy, you can do it with one hand while scrolling TikTok.",
                icon: "🎯"
              },
              {
                step: "02",
                title: "Pick Your Time",
                description: "Choose a slot that works for you. We operate 7 days a week, 8am-8pm. No awkward scheduling calls.",
                icon: "📅"
              },
              {
                step: "03",
                title: "Relax (Literally)",
                description: "Our vetted cleaner shows up, does the magic, and leaves your place sparkling. You just exist in clean energy.",
                icon: "😌"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center p-8 rounded-3xl bg-background hover:bg-primary/5 transition-colors"
              >
                <span className="font-heading text-6xl font-bold text-primary/20">{item.step}</span>
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="font-heading text-2xl font-bold text-text-heading mb-3">{item.title}</h3>
                <p className="text-text-body">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section-padding bg-gradient-to-b from-background to-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-heading mb-4">
              The Internet Approves 🔥
            </h2>
            <p className="text-xl text-text-body">
              Don't take our word for it. Here's what the vibe squad has to say.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-3xl shadow-soft card-hover"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIconSolid key={i} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-text-body mb-4 line-clamp-4">"{review.content}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-text-heading text-sm">{review.name}</p>
                    <p className="text-text-light text-xs">{review.handle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-heading mb-4">
              No Hidden Dust. No Hidden Fees. 💅
            </h2>
            <p className="text-xl text-text-body max-w-2xl mx-auto">
              Straightforward pricing. What you see is what you pay. No surprise charges after we're done.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pricingPackages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-8 rounded-3xl ${pkg.popular ? 'bg-gradient-to-br from-primary to-purple-600 text-white' : 'bg-background'}`}
              >
                {pkg.popular && (
                  <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-accent text-white text-sm font-semibold rounded-full">
                    Most Popular ✨
                  </span>
                )}
                <h3 className={`font-heading text-3xl font-bold mb-2 ${pkg.popular ? 'text-white' : 'text-text-heading'}`}>
                  {pkg.name}
                </h3>
                <p className={`mb-6 ${pkg.popular ? 'text-white/80' : 'text-text-body'}`}>
                  {pkg.description}
                </p>
                <div className="mb-6">
                  <span className={`font-heading text-5xl font-bold ${pkg.popular ? 'text-white' : 'text-text-heading'}`}>
                    ${pkg.price}
                  </span>
                  <span className={`${pkg.popular ? 'text-white/80' : 'text-text-light'}`}>/ visit</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircleIcon className={`w-5 h-5 ${pkg.popular ? 'text-white' : 'text-accent'}`} />
                      <span className={pkg.popular ? 'text-white/90' : 'text-text-body'}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setShowQuiz(true)}
                  className={`w-full py-4 rounded-2xl font-semibold transition-all ${
                    pkg.popular
                      ? 'bg-white text-primary hover:bg-white/90'
                      : 'bg-primary text-white hover:bg-primary-hover'
                  }`}
                >
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscriptions */}
      <section id="subscriptions" className="section-padding bg-gradient-to-b from-background to-secondary/20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-heading mb-4">
              The Clean Girl Aesthetic Club 💅
            </h2>
            <p className="text-xl text-text-body max-w-2xl mx-auto">
              Subscribe and save up to 20%. Set it and forget it. Your apartment stays clean without you lifting a finger.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {subscriptionPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-soft card-hover relative"
              >
                {index === 1 && (
                  <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-lavender text-primary text-sm font-semibold rounded-full">
                    Best Value 🎯
                  </span>
                )}
                <h3 className="font-heading text-2xl font-bold text-text-heading mb-1">{plan.name}</h3>
                <p className="text-text-light text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-heading text-4xl font-bold text-text-heading">${plan.price}</span>
                  <span className="text-text-light line-through">${plan.originalPrice}</span>
                  <span className="bg-accent/20 text-accent text-sm font-semibold px-2 py-1 rounded-full">
                    Save {plan.discount}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircleIcon className="w-5 h-5 text-accent" />
                      <span className="text-text-body">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setShowQuiz(true)}
                  className="w-full btn-primary"
                >
                  Subscribe & Save
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => setShowReferral(true)}
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
            >
              <GiftIcon className="w-5 h-5" />
              Refer a friend, get $20 credit
            </button>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-heading mb-4">
              Questions? We Got Answers 👀
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "What if I'm not home during the clean?",
                a: "No worries! You can give us a key code or leave a key. We'll send you photos when we're done so you can see the transformation from anywhere."
              },
              {
                q: "Are your cleaners vetted?",
                a: "100%. Every cleaner goes through a strict 5-step vetting process including background checks, in-person interviews, and trial cleans. Only the best make it to your home."
              },
              {
                q: "Can I pause or cancel my subscription?",
                a: "Yes and yes. Pause with one click anytime. Cancel with 7 days notice. No awkward phone calls, no guilt trips. We believe in earning your business every single time."
              },
              {
                q: "What if I'm not satisfied?",
                a: "We'll make it right, period. If you're not 100% satisfied, we'll send someone back to re-clean for free. We've got your back."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-background p-6 rounded-2xl"
              >
                <h4 className="font-heading font-bold text-text-heading mb-2">{faq.q}</h4>
                <p className="text-text-body">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text-heading text-white py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <SparklesIcon className="w-8 h-8 text-secondary" />
                <span className="font-heading font-bold text-2xl">glint</span>
              </div>
              <p className="text-white/70">
                Making the world cleaner, one apartment at a time. We're not just cleaning—we're elevating your vibe.
              </p>
            </div>
            <div>
              <h4 className="font-heading font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-white transition-colors">The Cleaners</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  📸
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  🎵
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  🐦
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 mt-12 pt-8 text-center text-white/50">
            <p>&copy; 2024 Glint. All rights reserved. Made with 💜 for clean spaces everywhere.</p>
          </div>
        </div>
      </footer>

      {/* Quiz Modal */}
      <AnimatePresence>
        {showQuiz && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading text-2xl font-bold text-text-heading">
                  The Vibe Detector 🔍
                </h3>
                <button
                  onClick={() => setShowQuiz(false)}
                  className="p-2 hover:bg-background rounded-full transition-colors"
                >
                  <XMarkIcon className="w-6 h-6 text-text-light" />
                </button>
              </div>

              <div className="mb-6">
                <div className="flex gap-2">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className={`h-2 flex-1 rounded-full transition-colors ${
                        i <= quizStep ? 'bg-primary' : 'bg-background'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <p className="text-text-light text-sm mb-2">Step {quizStep + 1} of 3</p>
                <h4 className="font-heading text-xl font-bold text-text-heading mb-6">
                  {quizQuestions[quizStep]?.question}
                </h4>
                <div className="space-y-3">
                  {quizQuestions[quizStep]?.options.map((option: any, i: number) => (
                    <button
                      key={i}
                      onClick={() => handleQuizAnswer(option, quizStep)}
                      className="w-full p-4 text-left bg-background rounded-xl hover:bg-primary/10 hover:border-primary border-2 border-transparent transition-all"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading text-2xl font-bold text-text-heading">
                  Book Your Clean ✨
                </h3>
                <button
                  onClick={() => setShowBooking(false)}
                  className="p-2 hover:bg-background rounded-full transition-colors"
                >
                  <XMarkIcon className="w-6 h-6 text-text-light" />
                </button>
              </div>

              <div className="mb-6 p-4 bg-primary/10 rounded-xl">
                <p className="text-text-light text-sm">Estimated Price</p>
                <p className="font-heading text-3xl font-bold text-primary">${calculatePrice()}</p>
              </div>

              <div className="mb-6">
                <label className="block text-text-heading font-semibold mb-3">Select Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full p-4 bg-background rounded-xl border-2 border-transparent focus:border-primary outline-none"
                />
              </div>

              <div className="mb-6">
                <label className="block text-text-heading font-semibold mb-3">Select Time</label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`p-3 rounded-xl text-sm font-medium transition-all ${
                        selectedTime === time
                          ? 'bg-primary text-white'
                          : 'bg-background text-text-body hover:bg-primary/10'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-text-heading font-semibold mb-3">Email Address</label>
                <input
                  type="email"
                  placeholder="Where should we send the receipt?"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-4 bg-background rounded-xl border-2 border-transparent focus:border-primary outline-none"
                />
              </div>

              <div className="flex items-center gap-3 mb-6 p-4 bg-accent/10 rounded-xl">
                <input
                  type="checkbox"
                  id="subscribe"
                  checked={isSubscribed}
                  onChange={(e) => setIsSubscribed(e.target.checked)}
                  className="w-5 h-5 text-accent"
                />
                <label htmlFor="subscribe" className="text-text-body">
                  Subscribe and save 15% on future cleans!
                </label>
              </div>

              <button
                onClick={handleBooking}
                disabled={!selectedDate || !selectedTime || !email}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Booking 💫
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-lg w-full text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <SparklesIcon className="w-12 h-12 text-accent" />
              </motion.div>
              <h3 className="font-heading text-3xl font-bold text-text-heading mb-4">
                You're All Set! 🎉
              </h3>
              <p className="text-text-body mb-6">
                Your clean is booked for {selectedDate} at {selectedTime}. We'll send you a confirmation email at {email}.
              </p>
              <div className="p-4 bg-primary/10 rounded-xl mb-6">
                <p className="text-text-light text-sm">Your cleaner will arrive at your place looking like a main character. Your apartment will leave looking like a magazine shoot.</p>
              </div>
              <button
                onClick={() => {
                  setShowSuccess(false)
                  setQuizStep(0)
                  setQuizAnswers({})
                  setSelectedDate("")
                  setSelectedTime("")
                  setEmail("")
                }}
                className="w-full btn-primary"
              >
                Done ✨
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dashboard Modal */}
      <AnimatePresence>
        {showDashboard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-end"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowDashboard(false)}></div>
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="relative bg-white w-full max-w-md h-full overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="font-heading text-2xl font-bold text-text-heading">
                    My Account
                  </h3>
                  <button
                    onClick={() => setShowDashboard(false)}
                    className="p-2 hover:bg-background rounded-full transition-colors"
                  >
                    <XMarkIcon className="w-6 h-6 text-text-light" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Next Clean */}
                  <div className="p-6 bg-gradient-to-br from-primary to-purple-600 rounded-3xl text-white">
                    <p className="text-white/80 text-sm mb-2">Next Clean</p>
                    <p className="font-heading text-2xl font-bold mb-1">Feb 24, 2024</p>
                    <p className="text-white/80">10:00 AM</p>
                    <div className="mt-4 flex gap-2">
                      <button className="flex-1 py-2 bg-white/20 rounded-xl text-sm font-medium hover:bg-white/30 transition-colors">
                        Reschedule
                      </button>
                      <button className="flex-1 py-2 bg-white/20 rounded-xl text-sm font-medium hover:bg-white/30 transition-colors">
                        Cancel
                      </button>
                    </div>
                  </div>

                  {/* Your Cleaner */}
                  <div className="p-6 bg-background rounded-3xl">
                    <p className="text-text-light text-sm mb-4">Your Cleaner</p>
                    <div className="flex items-center gap-4">
                      <img
                        src="https://randomuser.me/api/portraits/women/65.jpg"
                        alt="Cleaner"
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-bold text-text-heading">Maria S.</p>
                        <p className="text-text-light text-sm">Fun fact: Can recite every episode of The Office from memory 📺</p>
                      </div>
                    </div>
                  </div>

                  {/* Subscription */}
                  <div className="p-6 bg-background rounded-3xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-text-light text-sm">Subscription</p>
                      <span className="bg-accent/20 text-accent text-sm font-semibold px-3 py-1 rounded-full">
                        Active
                      </span>
                    </div>
                    <p className="font-heading text-xl font-bold text-text-heading mb-1">Bi-weekly Clean</p>
                    <p className="text-text-light text-sm mb-4">Next billing: Mar 1, 2024</p>
                    <button className="flex items-center gap-2 text-primary font-semibold">
                      <PauseIcon className="w-5 h-5" />
                      Pause Subscription
                    </button>
                  </div>

                  {/* Credits */}
                  <div className="p-6 bg-background rounded-3xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-text-light text-sm">Credits</p>
                      <button
                        onClick={() => setShowReferral(true)}
                        className="text-primary text-sm font-semibold"
                      >
                        + Earn More
                      </button>
                    </div>
                    <p className="font-heading text-3xl font-bold gradient-text">$40</p>
                    <p className="text-text-light text-sm">Use on your next clean!</p>
                  </div>

                  {/* Quick Actions */}
                  <div className="space-y-3">
                    <button className="w-full flex items-center gap-4 p-4 bg-background rounded-2xl hover:bg-primary/5 transition-colors">
                      <CalendarIcon className="w-6 h-6 text-primary" />
                      <span className="font-semibold text-text-heading">Book Another Clean</span>
                      <ArrowRightIcon className="w-5 h-5 text-text-light ml-auto" />
                    </button>
                    <button className="w-full flex items-center gap-4 p-4 bg-background rounded-2xl hover:bg-primary/5 transition-colors">
                      <HomeIcon className="w-6 h-6 text-primary" />
                      <span className="font-semibold text-text-heading">My Addresses</span>
                      <ArrowRightIcon className="w-5 h-5 text-text-light ml-auto" />
                    </button>
                    <button className="w-full flex items-center gap-4 p-4 bg-background rounded-2xl hover:bg-primary/5 transition-colors">
                      <ChatBubbleLeftRightIcon className="w-6 h-6 text-primary" />
                      <span className="font-semibold text-text-heading">Support</span>
                      <ArrowRightIcon className="w-5 h-5 text-text-light ml-auto" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Referral Modal */}
      <AnimatePresence>
        {showReferral && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-lg w-full"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading text-2xl font-bold text-text-heading">
                  Spill the Tea (and Get Paid) 🫖
                </h3>
                <button
                  onClick={() => setShowReferral(false)}
                  className="p-2 hover:bg-background rounded-full transition-colors"
                >
                  <XMarkIcon className="w-6 h-6 text-text-light" />
                </button>
              </div>

              <p className="text-text-body mb-6">
                Gatekeeping is out. Spreading good vibes is in. Share your unique link and when your bestie books their first clean, you both win! 🎁
              </p>

              <div className="p-6 bg-background rounded-2xl mb-6">
                <p className="text-text-light text-sm mb-2">Your Referral Code</p>
                <div className="flex items-center gap-4">
                  <code className="flex-1 font-mono text-2xl font-bold text-primary bg-white p-4 rounded-xl">
                    {referralCode}
                  </code>
                  <button
                    onClick={copyReferralCode}
                    className="p-4 bg-primary text-white rounded-xl hover:bg-primary-hover transition-colors"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-text-light text-sm mb-2">Or share directly</p>
                <div className="flex gap-4">
                  <button className="flex-1 py-3 bg-background rounded-xl font-medium hover:bg-primary/10 transition-colors">
                    📱 Copy Link
                  </button>
                  <button className="flex-1 py-3 bg-background rounded-xl font-medium hover:bg-primary/10 transition-colors">
                    💬 WhatsApp
                  </button>
                  <button className="flex-1 py-3 bg-background rounded-xl font-medium hover:bg-primary/10 transition-colors">
                    🐦 Twitter
                  </button>
                </div>
              </div>

              <div className="p-4 bg-accent/10 rounded-xl">
                <p className="text-text-body">
                  <span className="font-bold text-accent">Your friend gets $20 off</span> their first clean, and <span className="font-bold text-accent">you get $20 credit</span> for your next one. It's a win-win-win! ✨
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
