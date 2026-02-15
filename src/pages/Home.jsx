import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Users,
  Target,
  TrendingUp,
  Shield,
  Brain,
  MessageSquare,
  Star,
  CheckCircle,
  ChevronDown,
  Sparkles,
  Award,
  BookOpen,
  Lightbulb,
} from 'lucide-react';
import { testimonials, faqItems } from '../data/programs';
import { useState } from 'react';

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-gray-900 pr-4">{item.question}</span>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed bg-gray-50">
          {item.answer}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light to-primary-dark" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/90 text-sm mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Transform Your IT Career in 30 Days</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            The Art of Engineering
            <span className="block text-accent mt-2">Master It Without Writing a Single Line of Code</span>
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto mb-10 leading-relaxed">
            Stop feeling invisible in architectural meetings. Learn to speak the language of engineering leaders,
            ask the right questions, and command respect — even if you&apos;ve been in non-technical roles for years.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/book?type=trial"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all text-lg no-underline"
            >
              Start With a $49 Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/programs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-all text-lg no-underline backdrop-blur-sm"
            >
              Explore Programs
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent" />
              <span>No coding required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent" />
              <span>30-day transformation</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent" />
              <span>Money-back guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">
              Sound Familiar?
            </h2>
            <p className="text-gray-600 text-lg">
              You&apos;re not alone. Thousands of IT professionals face these challenges every day.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: MessageSquare,
                title: 'Lost in Technical Jargon',
                desc: 'Your peers throw around buzzwords like microservices, event-driven architecture, and AI/ML — and you nod along, hoping no one asks your opinion.',
              },
              {
                icon: Shield,
                title: 'Invisible in Architecture Meetings',
                desc: "You've been in IT for years, but when it comes to system design or architectural discussions, you feel like you don't belong.",
              },
              {
                icon: Target,
                title: 'Stuck in Non-Technical Roles',
                desc: "You're a project manager, BA, QA lead, or IT ops manager — competent, but not seen as an 'engineering' professional.",
              },
              {
                icon: TrendingUp,
                title: 'Career Plateau',
                desc: 'Promotions go to people who can speak the engineering language. You have the experience but lack the technical vocabulary and confidence.',
              },
              {
                icon: Brain,
                title: 'Overwhelmed by Technology',
                desc: 'Every day brings a new framework, tool, or paradigm. You feel like you\'re falling further behind while everyone else is racing ahead.',
              },
              {
                icon: Users,
                title: 'Imposter Syndrome',
                desc: "You question whether you truly belong in engineering leadership. The truth? You absolutely do — you just need the right framework.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution / What We Do */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-surface to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full text-accent-dark text-sm font-medium mb-4">
              <Lightbulb className="w-4 h-4" />
              Our Approach
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">
              The Art of Engineering — Your 30-Day Transformation
            </h2>
            <p className="text-gray-600 text-lg">
              We don&apos;t teach you to code. We teach you to <strong>think, speak, and lead</strong> like an engineering leader.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookOpen,
                week: 'Week 1',
                title: 'Foundation',
                desc: 'Decode enterprise architecture. Understand how real systems are built, how technical decisions are made, and the questions that matter.',
              },
              {
                icon: MessageSquare,
                week: 'Week 2',
                title: 'Communication',
                desc: 'Master the language of engineering. Learn to navigate architectural discussions, challenge ideas constructively, and present technical solutions.',
              },
              {
                icon: Brain,
                week: 'Week 3',
                title: 'Problem Solving',
                desc: 'Develop engineering intuition. Work through real enterprise scenarios — outages, scaling decisions, migration strategies, and design trade-offs.',
              },
              {
                icon: Award,
                week: 'Week 4',
                title: 'Leadership',
                desc: 'Own the room. Lead architectural reviews, drive technical decisions, and build the executive presence that gets you noticed and promoted.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 relative"
              >
                <div className="text-xs font-bold text-accent uppercase tracking-wider mb-3">
                  {item.week}
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 sm:py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: '500+', label: 'Professionals Transformed' },
              { value: '92%', label: 'Got Promoted Within 6 Months' },
              { value: '4.9/5', label: 'Average Rating' },
              { value: '30', label: 'Days to Transformation' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl sm:text-4xl font-bold text-accent mb-1">{stat.value}</div>
                <div className="text-blue-200 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">
              Real Transformations, Real Results
            </h2>
            <p className="text-gray-600 text-lg">
              From non-technical roles to engineering leadership — hear from professionals who made the leap.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-surface rounded-2xl p-6 sm:p-8 border border-gray-100"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-success font-medium">{t.role}</p>
                  <p className="text-xs text-gray-500">{t.previousRole}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Is This For */}
      <section className="py-16 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">
              Built For IT Professionals Like You
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Project Managers wanting to lead engineering teams',
              'Business Analysts aiming for Solutions Architect roles',
              'QA Managers transitioning to Technical Leadership',
              'Scrum Masters aspiring to Engineering Management',
              'IT Support Leads moving into DevOps/SRE leadership',
              'Operations Managers building engineering credibility',
              'Mid-level managers seeking Director/VP Engineering roles',
              'Anyone in IT who feels stuck in a non-technical identity',
              'Professionals overwhelmed by rapid technology changes',
            ].map((role, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-white rounded-xl p-4 border border-gray-100"
              >
                <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm">{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <FaqItem key={i} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-primary to-primary-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">
            Your Engineering Leadership Journey Starts Here
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Don&apos;t wait for the next meeting where you feel lost. Take control of your career today with a $49 trial session.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/book?type=trial"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-white font-semibold rounded-xl shadow-lg transition-all text-lg no-underline"
            >
              Book Your Trial Session — $49
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/programs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-all text-lg no-underline"
            >
              View All Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
