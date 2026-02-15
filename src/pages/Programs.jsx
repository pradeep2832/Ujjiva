import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Star, Users, Clock, Calendar } from 'lucide-react';
import { programs } from '../data/programs';
import { useApp } from '../context/AppContext';

export default function Programs() {
  const { cohorts } = useApp();

  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      {/* Header */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-primary to-primary-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Choose Your Path to Engineering Leadership
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Whether you prefer personalized coaching or the energy of a group, we have a program designed for your transformation.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-12 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div
                key={program.id}
                className={`bg-white rounded-2xl shadow-sm border-2 overflow-hidden flex flex-col ${
                  program.id === 'one-on-one'
                    ? 'border-accent lg:scale-105 lg:shadow-xl'
                    : 'border-gray-100 hover:border-gray-200'
                } transition-all`}
              >
                {/* Tag */}
                <div
                  className={`px-4 py-2 text-center text-sm font-semibold ${
                    program.id === 'one-on-one'
                      ? 'bg-accent text-white'
                      : program.id === 'cohort'
                      ? 'bg-success text-white'
                      : 'bg-primary text-white'
                  }`}
                >
                  {program.tag}
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{program.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">{program.subtitle}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    {program.description}
                  </p>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-gray-900">${program.price}</span>
                      <span className="text-lg text-gray-400 line-through">${program.originalPrice}</span>
                    </div>
                    {program.perSession && (
                      <p className="text-sm text-gray-500 mt-1">
                        That&apos;s just ${program.perSession}/session
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-1">
                    {program.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    to={`/book?type=${program.id}`}
                    className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold no-underline transition-all ${
                      program.id === 'one-on-one'
                        ? 'bg-accent hover:bg-accent-dark text-white shadow-lg'
                        : program.id === 'cohort'
                        ? 'bg-primary hover:bg-primary-light text-white'
                        : 'bg-gray-900 hover:bg-gray-800 text-white'
                    }`}
                  >
                    {program.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Cohorts */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Upcoming Cohorts
            </h2>
            <p className="text-gray-600">Limited to 10 seats per cohort. Reserve yours before it fills up.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cohorts.map((cohort) => {
              const spotsLeft = cohort.spotsTotal - cohort.spotsFilled;
              return (
                <div
                  key={cohort.id}
                  className="bg-surface rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        cohort.status === 'enrolling'
                          ? 'bg-success/10 text-success'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {cohort.status === 'enrolling' ? 'Enrolling Now' : 'Coming Soon'}
                    </span>
                    <span className="text-xs text-gray-500">
                      {spotsLeft} of {cohort.spotsTotal} spots left
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-3">{cohort.name}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(cohort.startDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}{' '}
                        —{' '}
                        {new Date(cohort.endDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{cohort.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{cohort.days}</span>
                    </div>
                  </div>
                  {/* Spots Progress */}
                  <div className="mb-4">
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full transition-all"
                        style={{ width: `${(cohort.spotsFilled / cohort.spotsTotal) * 100}%` }}
                      />
                    </div>
                  </div>
                  <Link
                    to="/book?type=cohort"
                    className={`block text-center px-4 py-2.5 rounded-lg text-sm font-semibold no-underline transition-all ${
                      cohort.status === 'enrolling'
                        ? 'bg-primary text-white hover:bg-primary-light'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cohort.status === 'enrolling' ? 'Enroll Now' : 'Notify Me'}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-12 sm:py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Program Comparison
            </h2>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-4 font-semibold text-gray-900">Feature</th>
                    <th className="text-center p-4 font-semibold text-gray-900">Trial</th>
                    <th className="text-center p-4 font-semibold text-accent">1:1 Coaching</th>
                    <th className="text-center p-4 font-semibold text-primary">Cohort</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    ['Duration', '1 session', '30 days', '30 days'],
                    ['Sessions', '1', '12', '15'],
                    ['Format', '1:1', '1:1', 'Group (10)'],
                    ['Career Roadmap', '-', 'Yes', 'Yes'],
                    ['Enterprise Scenarios', 'Preview', 'Full', 'Full'],
                    ['Peer Network', '-', '-', 'Yes'],
                    ['Post-Program Support', '-', '30 days', 'Alumni Community'],
                    ['Resume/LinkedIn Help', '-', 'Yes', '-'],
                    ['Certificate', '-', '-', 'Yes'],
                    ['Price', '$49', '$1,499', '$699'],
                  ].map(([feature, trial, oneOnOne, cohort], i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="p-4 font-medium text-gray-900">{feature}</td>
                      <td className="p-4 text-center text-gray-600">{trial}</td>
                      <td className="p-4 text-center text-gray-600">{oneOnOne}</td>
                      <td className="p-4 text-center text-gray-600">{cohort}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
