import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Heart,
  Target,
  Users,
  Lightbulb,
  Award,
  Shield,
  Zap,
} from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      {/* Hero */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-primary to-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              We Believe Every IT Professional Deserves to Be Seen as an Engineer
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed">
              Ujjiva — meaning &ldquo;to uplift&rdquo; — is on a mission to transform IT professionals
              into confident engineering leaders. Because engineering isn&apos;t just about code.
              It&apos;s about thinking, solving, and leading.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full text-accent-dark text-sm font-medium mb-6">
                <Heart className="w-4 h-4" />
                Our Story
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Born From a Real Struggle
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  The founder of Ujjiva spent years in IT watching talented professionals get
                  overlooked because they didn&apos;t fit the &ldquo;engineer&rdquo; mold. Project managers who
                  understood systems better than most developers. Business analysts who could
                  spot architectural flaws. QA leads who knew exactly where software would break.
                </p>
                <p>
                  Yet in every architectural review, every design discussion, every leadership
                  meeting — these professionals sat silently, intimidated by technical jargon
                  and buzzwords. They had the problem-solving skills. They had the experience.
                  They just didn&apos;t have the vocabulary and confidence.
                </p>
                <p>
                  <strong>Ujjiva was created to change that.</strong> We developed the &ldquo;Art of Engineering&rdquo;
                  methodology — a 30-day transformation program that doesn&apos;t teach you to code.
                  Instead, it teaches you to think, communicate, and lead like an engineering leader.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-surface to-white rounded-2xl p-8 border border-gray-100">
              <div className="space-y-6">
                {[
                  {
                    icon: Lightbulb,
                    title: 'The Insight',
                    desc: 'Engineering leadership is 80% problem-solving and communication, 20% technical skills.',
                  },
                  {
                    icon: Target,
                    title: 'The Mission',
                    desc: 'Uplift IT professionals who have the skills but lack the engineering identity and confidence.',
                  },
                  {
                    icon: Award,
                    title: 'The Result',
                    desc: '500+ professionals transformed. 92% promoted within 6 months.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              What We Stand For
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Heart,
                title: 'Empathy First',
                desc: 'We understand the struggle because we lived it. Every program is designed with genuine care for your growth.',
              },
              {
                icon: Shield,
                title: 'Safe Space',
                desc: "No judgment, no jargon shaming. Ask any question, admit any gap. That's how real learning happens.",
              },
              {
                icon: Users,
                title: 'Community',
                desc: 'You are not alone in this journey. Our alumni network is a lifelong resource for support and opportunities.',
              },
              {
                icon: Zap,
                title: 'Practical Impact',
                desc: 'Every session uses real enterprise scenarios. No theory for theory sake — only skills you can use Monday morning.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Psquare LLC */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-full text-primary text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            Legal Entity
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
            A Psquare LLC Initiative
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            Ujjiva is a registered program under <strong>Psquare LLC</strong>, a legally established
            company in the United States. All payments, contracts, and business operations are
            conducted through Psquare LLC, ensuring full legal compliance and protection for our clients.
          </p>
          <div className="bg-surface rounded-2xl p-6 inline-flex flex-col sm:flex-row items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-success" />
              <span className="text-gray-700">Registered LLC</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-gray-300" />
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-success" />
              <span className="text-gray-700">Secure Payments via Chase</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-gray-300" />
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-success" />
              <span className="text-gray-700">Money-Back Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-20 bg-gradient-to-r from-primary to-primary-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">
            Ready to Be Seen as an Engineering Leader?
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Your 30-day transformation starts with a single step. Book your trial today.
          </p>
          <Link
            to="/book?type=trial"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-dark text-white font-semibold rounded-xl shadow-lg transition-all text-lg no-underline"
          >
            Start Your Journey — $49
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
