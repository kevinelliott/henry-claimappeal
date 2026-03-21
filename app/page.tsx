import Link from 'next/link';

const stats = [
  { value: '19%', label: 'of in-network claims are denied' },
  { value: '80%', label: 'of appeals succeed' },
  { value: '0.2%', label: 'of patients ever appeal' },
  { value: '$14.99', label: 'vs. $500+ for an attorney' },
];

const steps = [
  { num: '01', title: 'Enter Your Denial', desc: 'Tell us why your claim was denied, the amount, when it happened, and your state.' },
  { num: '02', title: 'Get Your Free Analysis', desc: 'See your appeal strength score, the legal arguments in your favor, and your exact deadline.' },
  { num: '03', title: 'Get Your Appeal Letter', desc: 'For $14.99, receive a fully personalized appeal letter citing ACA law, your state\'s external review rights, and the specific arguments most likely to win.' },
];

const reasons = [
  { icon: '🏥', title: 'Not Medically Necessary', strength: 85, rate: '75%' },
  { icon: '📋', title: 'Prior Auth Required', strength: 65, rate: '55%' },
  { icon: '🌐', title: 'Out-of-Network', strength: 70, rate: '60%' },
  { icon: '🧪', title: 'Experimental Treatment', strength: 60, rate: '45%' },
  { icon: '💻', title: 'Coding Error', strength: 90, rate: '80%' },
  { icon: '📄', title: 'Coverage Exclusion', strength: 45, rate: '35%' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚖️</span>
            <span className="font-bold text-xl text-gray-900">ClaimAppeal</span>
          </div>
          <Link
            href="/analyze"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Start Free Analysis →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white pt-20 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 border border-red-200 rounded-full px-4 py-2 text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            80% of insurance appeals succeed. Only 1% of people file them.
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Your insurance denied<br/>
            <span className="text-blue-600">your claim.</span><br/>
            Fight back.
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Get a free instant analysis of your denial — then a professionally written appeal letter 
            citing ACA law and your state&apos;s external review rights. 
            <strong> $14.99 vs. $500+ for an attorney.</strong>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/analyze"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg"
            >
              Analyze My Denial — Free →
            </Link>
            <Link
              href="#how-it-works"
              className="bg-white text-gray-700 px-8 py-4 rounded-xl font-bold text-lg border-2 border-gray-200 hover:border-gray-300 transition-colors"
            >
              How It Works
            </Link>
          </div>
          <p className="text-sm text-gray-500 mt-4">Free analysis. No account required. Letter for $14.99.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.value} className="text-center p-6 bg-gray-50 rounded-2xl">
                <div className="text-4xl font-extrabold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem statement */}
      <section className="py-16 px-4 bg-red-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 border border-red-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Your insurer is counting on you to give up.
            </h2>
            <div className="prose text-gray-600">
              <p>
                Insurance companies deny <strong>1 in 5 in-network claims</strong>. Many of these denials are wrong — 
                or at minimum, legally challengeable. Yet fewer than <strong>0.2% of patients appeal</strong>.
              </p>
              <p className="mt-3">
                Why? Because the appeals process is designed to be confusing. Most people don&apos;t know their rights 
                under the ACA, don&apos;t know their state&apos;s external review process, and don&apos;t know what to say.
              </p>
              <p className="mt-3 font-semibold text-red-700">
                That&apos;s what ClaimAppeal fixes. We give you the exact letter, legal citations, and arguments 
                your insurance company doesn&apos;t want you to have.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.num} className="text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Denial types */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Common Denial Reasons We Handle</h2>
          <p className="text-center text-gray-600 mb-12">Each denial type has specific legal arguments. We know them all.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {reasons.map((r) => (
              <div key={r.title} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="text-3xl mb-3">{r.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{r.title}</h3>
                <div className="flex items-center justify-between text-sm mt-3">
                  <span className="text-gray-500">Appeal success rate:</span>
                  <span className="font-bold text-green-600">{r.rate}</span>
                </div>
                <div className="mt-2 bg-gray-100 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full" 
                    style={{ width: `${r.strength}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What You Get for $14.99</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: '📝', title: 'Personalized Appeal Letter', desc: 'A fully written, formally structured appeal letter citing the specific federal and state laws that apply to your denial.' },
              { icon: '⚖️', title: 'Legal Citations', desc: 'ACA §2719, ERISA, state insurance laws — the exact statutes and regulations that require your insurer to reverse the denial.' },
              { icon: '🗺️', title: 'State External Review Guide', desc: 'If internal appeal fails, you have rights. We tell you exactly which state agency to contact, the deadline, and the governing law.' },
              { icon: '📋', title: 'Document Checklist', desc: 'Exactly what records, letters, and evidence to include with your appeal to maximize your odds of success.' },
              { icon: '⏰', title: 'Deadline Calculator', desc: 'Your internal appeal deadline, external review deadline, and response timeline — all calculated for you.' },
              { icon: '🎯', title: 'Argument Playbook', desc: 'The specific arguments most likely to succeed for your denial type, written in the formal language insurance reviewers respond to.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 p-5 bg-blue-50 rounded-xl">
                <div className="text-2xl flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Your claim is worth fighting for.
          </h2>
          <p className="text-blue-100 text-xl mb-8">
            Free analysis takes 2 minutes. Letter ready instantly.
          </p>
          <Link
            href="/analyze"
            className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-xl hover:bg-blue-50 transition-colors shadow-xl inline-block"
          >
            Start Free Analysis →
          </Link>
          <p className="text-blue-200 text-sm mt-4">No account. No subscription. Just $14.99 for your letter.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-gray-400 text-center text-sm">
        <p>ClaimAppeal — Fight insurance denials with confidence.</p>
        <p className="mt-1">This service provides informational documents only and does not constitute legal advice.</p>
      </footer>
    </div>
  );
}
