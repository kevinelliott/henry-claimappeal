'use client';

import { useState } from 'react';
import Link from 'next/link';
import { analyzeDenial, DENIAL_REASONS, STATE_DATA, DenialReason, PlanType } from '@/lib/denial-data';

const US_STATES = Object.entries(STATE_DATA).map(([code, data]) => ({ code, name: data.name })).sort((a, b) => a.name.localeCompare(b.name));

const PLAN_TYPES: { value: PlanType; label: string }[] = [
  { value: 'employer_group', label: 'Employer/Group Plan (ERISA)' },
  { value: 'aca_marketplace', label: 'ACA Marketplace / Exchange Plan' },
  { value: 'medicare_advantage', label: 'Medicare Advantage' },
  { value: 'medicaid', label: 'Medicaid / State Plan' },
  { value: 'individual', label: 'Individual Market Plan' },
];

interface FormData {
  patientName: string;
  insurerName: string;
  policyNumber: string;
  claimNumber: string;
  serviceDate: string;
  denialDate: string;
  claimAmount: string;
  providerName: string;
  diagnosis: string;
  procedure: string;
  denialReason: DenialReason;
  state: string;
  planType: PlanType;
  isUrgent: boolean;
  additionalContext: string;
}

const defaultForm: FormData = {
  patientName: '',
  insurerName: '',
  policyNumber: '',
  claimNumber: '',
  serviceDate: '',
  denialDate: '',
  claimAmount: '',
  providerName: '',
  diagnosis: '',
  procedure: '',
  denialReason: 'not_medically_necessary',
  state: 'CA',
  planType: 'employer_group',
  isUrgent: false,
  additionalContext: '',
};

function StrengthBar({ value }: { value: number }) {
  const color = value >= 75 ? 'bg-green-500' : value >= 50 ? 'bg-yellow-500' : 'bg-red-500';
  const label = value >= 75 ? 'Strong' : value >= 50 ? 'Moderate' : 'Challenging';
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">Appeal Strength</span>
        <span className={`font-bold ${value >= 75 ? 'text-green-600' : value >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>{value}/100 — {label}</span>
      </div>
      <div className="h-3 bg-gray-200 rounded-full">
        <div className={`h-3 rounded-full ${color} transition-all`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function AnalyzePage() {
  const [form, setForm] = useState<FormData>(defaultForm);
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const analysis = analyzed ? analyzeDenial(
    form.denialReason,
    parseFloat(form.claimAmount) || 0,
    form.denialDate,
    form.state,
    form.planType,
    form.isUrgent
  ) : null;

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setAnalyzed(true); }, 800);
  };

  const handleCheckout = async () => {
    setCheckoutLoading(true);
    try {
      const formData = encodeURIComponent(JSON.stringify(form));
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formData }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || 'Payment system not available. Contact support.');
      }
    } catch {
      alert('Could not start checkout. Please try again.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const update = (field: keyof FormData, value: string | boolean) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (analyzed) setAnalyzed(false);
  };

  const reasonData = DENIAL_REASONS[form.denialReason];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">⚖️</span>
            <span className="font-bold text-xl text-gray-900">ClaimAppeal</span>
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">Denial Analysis</span>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analyze Your Insurance Denial</h1>
          <p className="text-gray-600">Free instant analysis. Letter ready for purchase in 60 seconds.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <form onSubmit={handleAnalyze} className="space-y-5">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-100">Denial Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Denial *</label>
                    <select
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={form.denialReason}
                      onChange={e => update('denialReason', e.target.value)}
                      required
                    >
                      {Object.entries(DENIAL_REASONS).map(([key, data]) => (
                        <option key={key} value={key}>{data.label}</option>
                      ))}
                    </select>
                    <p className="text-xs text-gray-500 mt-1">{reasonData.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Claim Amount ($) *</label>
                      <input
                        type="number"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g. 5000"
                        value={form.claimAmount}
                        onChange={e => update('claimAmount', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Denial Date *</label>
                      <input
                        type="date"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                        value={form.denialDate}
                        onChange={e => update('denialDate', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Your State *</label>
                      <select
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                        value={form.state}
                        onChange={e => update('state', e.target.value)}
                        required
                      >
                        {US_STATES.map(s => (
                          <option key={s.code} value={s.code}>{s.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Plan Type *</label>
                      <select
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                        value={form.planType}
                        onChange={e => update('planType', e.target.value as PlanType)}
                        required
                      >
                        {PLAN_TYPES.map(p => (
                          <option key={p.value} value={p.value}>{p.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                    <input
                      type="checkbox"
                      id="urgent"
                      checked={form.isUrgent}
                      onChange={e => update('isUrgent', e.target.checked)}
                      className="w-4 h-4"
                    />
                    <label htmlFor="urgent" className="text-sm text-orange-800 font-medium">
                      🚨 This is urgent — continued denial poses a health risk
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-100">For Your Letter (optional)</h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                      <input
                        type="text"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                        placeholder="Jane Smith"
                        value={form.patientName}
                        onChange={e => update('patientName', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Insurer Name</label>
                      <input
                        type="text"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                        placeholder="UnitedHealthcare"
                        value={form.insurerName}
                        onChange={e => update('insurerName', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Policy Number</label>
                      <input
                        type="text"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                        placeholder="POL-12345678"
                        value={form.policyNumber}
                        onChange={e => update('policyNumber', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Claim Number</label>
                      <input
                        type="text"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                        placeholder="CLM-987654"
                        value={form.claimNumber}
                        onChange={e => update('claimNumber', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Provider / Hospital</label>
                      <input
                        type="text"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                        placeholder="Dr. Smith / UCSF Medical"
                        value={form.providerName}
                        onChange={e => update('providerName', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date of Service</label>
                      <input
                        type="date"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                        value={form.serviceDate}
                        onChange={e => update('serviceDate', e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Diagnosis</label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g. Type 2 Diabetes, Lumbar disc herniation"
                      value={form.diagnosis}
                      onChange={e => update('diagnosis', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Treatment / Procedure</label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g. MRI lumbar spine, Continuous glucose monitor"
                      value={form.procedure}
                      onChange={e => update('procedure', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Additional Context</label>
                    <textarea
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                      rows={3}
                      placeholder="Any additional information (prior approvals, physician notes, why you need this treatment, etc.)"
                      value={form.additionalContext}
                      onChange={e => update('additionalContext', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !form.denialReason || !form.claimAmount || !form.denialDate}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Analyze My Denial — Free →'}
              </button>
            </form>
          </div>

          {/* Analysis Results */}
          <div>
            {!analyzed && (
              <div className="bg-white rounded-2xl p-8 border border-gray-200 h-full flex flex-col items-center justify-center text-center">
                <div className="text-6xl mb-4">⚖️</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Free Analysis Awaits</h3>
                <p className="text-gray-500">Fill in your denial details and click Analyze to see your appeal strength score, legal arguments, and deadline.</p>
              </div>
            )}

            {analyzed && analysis && (
              <div className="space-y-4">
                {/* Score card */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-4">📊 Your Denial Analysis</h3>
                  <StrengthBar value={analysis.appealStrength} />
                  <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                    <div className="bg-green-50 rounded-xl p-3">
                      <div className="text-2xl font-bold text-green-600">{analysis.successRate}</div>
                      <div className="text-xs text-green-700">Success Rate</div>
                    </div>
                    <div className={`rounded-xl p-3 ${analysis.urgencyLevel === 'high' ? 'bg-red-50' : 'bg-yellow-50'}`}>
                      <div className={`text-2xl font-bold ${analysis.urgencyLevel === 'high' ? 'text-red-600' : 'text-yellow-600'}`}>
                        {analysis.internalDeadlineDays}d
                      </div>
                      <div className={`text-xs ${analysis.urgencyLevel === 'high' ? 'text-red-700' : 'text-yellow-700'}`}>Days Left</div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-3">
                      <div className="text-2xl font-bold text-blue-600">
                        {analysis.externalReviewAvailable ? '✓' : '✗'}
                      </div>
                      <div className="text-xs text-blue-700">External Review</div>
                    </div>
                  </div>
                  {analysis.urgencyLevel === 'high' && (
                    <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700 font-medium">
                      ⚠️ {form.isUrgent ? 'Urgent health situation — expedited review may be available (72hr response required).' : `Less than 30 days remaining to file your internal appeal. Act now.`}
                    </div>
                  )}
                </div>

                {/* Key Arguments */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-3">💪 Your Key Arguments</h3>
                  <ul className="space-y-2">
                    {analysis.keyArguments.slice(0, 3).map((arg, i) => (
                      <li key={i} className="flex gap-2 text-sm text-gray-700">
                        <span className="text-green-500 font-bold flex-shrink-0">✓</span>
                        <span>{arg}</span>
                      </li>
                    ))}
                    <li className="flex gap-2 text-sm text-blue-600 font-medium">
                      <span className="flex-shrink-0">🔒</span>
                      <span>+{analysis.keyArguments.length - 3} more arguments in your paid letter...</span>
                    </li>
                  </ul>
                </div>

                {/* State Rights */}
                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <h3 className="font-bold text-gray-900 mb-3">🗺️ Your {STATE_DATA[form.state]?.name} External Review Rights</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p><span className="font-medium">Review Body:</span> {STATE_DATA[form.state]?.externalReviewBody}</p>
                    <p><span className="font-medium">Governing Law:</span> {STATE_DATA[form.state]?.stateLaw}</p>
                    <p><span className="font-medium">Urgent Care Deadline:</span> {STATE_DATA[form.state]?.urgentCareDeadline}</p>
                    {STATE_DATA[form.state]?.notes && (
                      <p className="mt-2 bg-blue-50 rounded-lg p-2 text-blue-700">{STATE_DATA[form.state].notes}</p>
                    )}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-xl mb-2">Get Your Complete Appeal Letter</h3>
                  <p className="text-blue-100 text-sm mb-4">
                    Professionally written, legally cited, personalized to your case. 
                    Includes all arguments, document checklist, and deadline guide.
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-3xl font-extrabold">$14.99</div>
                      <div className="text-blue-200 text-sm">vs. $500+ for an attorney</div>
                    </div>
                    <div className="text-right text-sm text-blue-100">
                      <div>✓ Instant download</div>
                      <div>✓ Ready to send today</div>
                      <div>✓ 50-state legal data</div>
                    </div>
                  </div>
                  <button
                    onClick={handleCheckout}
                    disabled={checkoutLoading}
                    className="w-full bg-white text-blue-600 py-3 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors disabled:opacity-50"
                  >
                    {checkoutLoading ? 'Starting checkout...' : 'Get My Appeal Letter — $14.99 →'}
                  </button>
                  <p className="text-center text-blue-200 text-xs mt-2">Secure checkout via Stripe</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
