import { Link } from 'react-router-dom'
import {
  Droplets,
  Bell,
  MapPin,
  ShieldCheck,
  Clock,
  TrendingUp,
  Heart,
  Building2,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Bell,
    title: 'Instant Notifications',
    desc: 'Donors receive real-time push alerts the moment a matching blood request is raised nearby.',
  },
  {
    icon: MapPin,
    title: 'Location-Based Matching',
    desc: 'Smart radius search finds the nearest eligible donors first, escalating outward if needed.',
  },
  {
    icon: ShieldCheck,
    title: 'Eligibility Screening',
    desc: 'Automated checks on age, weight, donation history, and health flags before every match.',
  },
  {
    icon: Clock,
    title: 'Cascading Escalation',
    desc: 'No response in 10 min? The system expands the search radius automatically — no manual follow-up.',
  },
  {
    icon: TrendingUp,
    title: 'ML Shortage Forecasting',
    desc: 'Machine learning predicts blood shortages before they happen so hospitals can prepare.',
  },
  {
    icon: Heart,
    title: 'Donor Rewards',
    desc: 'Earn badges and track your impact. Every donation is logged and celebrated.',
  },
]

const stats = [
  { value: '8', label: 'Blood Types Tracked' },
  { value: '3-Step', label: 'Escalation System' },
  { value: '<10 min', label: 'Average Match Time' },
  { value: '24 / 7', label: 'Emergency Coverage' },
]

const howItWorks = [
  {
    role: 'Hospital',
    color: 'bg-blue-100 text-blue-700',
    steps: ['Raise a blood request', 'Set urgency level', 'Track donor responses live'],
  },
  {
    role: 'Donor',
    color: 'bg-red-100 text-red-700',
    steps: ['Get notified instantly', 'Accept or decline', 'Navigate to hospital via map'],
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800 overflow-x-hidden">

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Droplets className="text-red-600 w-6 h-6" />
            <span className="text-lg font-bold text-gray-900">
              Blood<span className="text-red-600">Bridge</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Log In
            </Link>
            <Link
              to="/register/donor"
              className="text-sm font-semibold bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-50 via-white to-rose-50">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-red-100 rounded-full opacity-40 blur-3xl" />
          <div className="absolute bottom-0 -left-16 w-64 h-64 bg-rose-100 rounded-full opacity-40 blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto px-6 sm:px-10 py-20 sm:py-28 text-center">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 bg-red-100 text-red-700 text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider">
            <Droplets className="w-3.5 h-3.5" />
            Smart Blood Donation Platform
          </span>

          {/* Headline */}
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            The Right Blood,<br />
            <span className="text-red-600">At the Right Time.</span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Blood Bridge connects donors with hospitals during emergencies —
            automatically matching, notifying, and guiding donors in real time
            so no patient waits too long.
          </p>

          {/* CTA buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/register/donor"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-red-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-red-700 active:scale-95 transition-all shadow-lg shadow-red-200"
            >
              <Heart className="w-5 h-5" />
              Register as Donor
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              to="/register/hospital"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-gray-800 font-semibold px-8 py-3.5 rounded-xl border-2 border-gray-200 hover:border-red-300 hover:text-red-600 active:scale-95 transition-all"
            >
              <Building2 className="w-5 h-5" />
              Register as Hospital
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-gray-400">
            {['Free for donors', 'No spam notifications', 'Secure & verified hospitals'].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="bg-red-600 text-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 text-center">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div className="text-3xl sm:text-4xl font-extrabold">{value}</div>
              <div className="text-red-200 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features grid ── */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 sm:px-10">

          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Everything the emergency needs
            </h2>
            <p className="mt-4 text-gray-500 text-base leading-relaxed">
              From the moment a hospital raises a request to the donor arriving at
              the door — Blood Bridge handles it all.
            </p>
          </div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group flex flex-col gap-4 p-7 rounded-2xl border border-gray-100 bg-white hover:border-red-200 hover:shadow-xl hover:shadow-red-50 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 group-hover:bg-red-100 flex items-center justify-center transition-colors flex-shrink-0">
                  <Icon className="w-5 h-5 text-red-600" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-semibold text-gray-900">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-20 sm:py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6 sm:px-10">

          {/* Section header */}
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              How it works
            </h2>
            <p className="mt-4 text-gray-500">Simple steps, life-saving outcomes.</p>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {howItWorks.map(({ role, color, steps }) => (
              <div
                key={role}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col gap-6"
              >
                <span className={`self-start text-xs font-bold px-3 py-1.5 rounded-full ${color} uppercase tracking-wider`}>
                  {role}
                </span>
                <ol className="flex flex-col gap-5">
                  {steps.map((step, i) => (
                    <li key={step} className="flex items-start gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 text-white text-sm font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <span className="text-gray-700 leading-relaxed pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="bg-gradient-to-r from-red-600 to-rose-600 text-white py-24 sm:py-28">
        <div className="max-w-2xl mx-auto px-6 sm:px-10 text-center flex flex-col items-center gap-6">
          <Droplets className="w-12 h-12 opacity-80" />
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to save a life today?
          </h2>
          <p className="text-red-100 text-lg leading-relaxed max-w-md">
            Join Blood Bridge as a donor or register your hospital to get started.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center mt-2">
            <Link
              to="/register/donor"
              className="w-full sm:w-auto text-center bg-white text-red-600 font-bold px-8 py-3.5 rounded-xl hover:bg-red-50 active:scale-95 transition-all"
            >
              I want to donate
            </Link>
            <Link
              to="/register/hospital"
              className="w-full sm:w-auto text-center bg-red-700 text-white font-bold px-8 py-3.5 rounded-xl border border-red-500 hover:bg-red-800 active:scale-95 transition-all"
            >
              Register my hospital
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Droplets className="text-red-500 w-5 h-5" />
            <span className="text-white font-semibold">
              Blood<span className="text-red-500">Bridge</span>
            </span>
          </div>
          <p className="text-sm">© 2026 BloodBridge. Built to save lives.</p>
          <div className="flex gap-6 text-sm">
            <Link to="/login" className="hover:text-white transition-colors">Log In</Link>
            <Link to="/register/donor" className="hover:text-white transition-colors">Donate</Link>
            <Link to="/register/hospital" className="hover:text-white transition-colors">Hospitals</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
