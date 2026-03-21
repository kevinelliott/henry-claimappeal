'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { generateAppealLetter, DenialReason, PlanType } from '@/lib/denial-data';

function AppealContent() {
  const params = useSearchParams();
  const [letter, setLetter] = useState('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dataParam = params.get('data');
    if (!dataParam) { setLoading(false); return; }

    try {
      const form = JSON.parse(decodeURIComponent(dataParam));
      const generated = generateAppealLetter(
        form.patientName || '[Your Name]',
        form.insurerName || '[Insurance Company Name]',
        form.policyNumber || '[Your Policy Number]',
        form.claimNumber || '[Your Claim Number]',
        form.serviceDate || '[Date of Service]',
        form.denialDate || '[Denial Date]',
        parseFloat(form.claimAmount) || 0,
        form.providerName || '[Provider/Hospital Name]',
        form.diagnosis || '[Your Diagnosis]',
        form.procedure || '[Treatment/Procedure]',
        (form.denialReason || 'not_medically_necessary') as DenialReason,
        form.state || 'CA',
        (form.planType || 'employer_group') as PlanType,
        form.additionalContext || ''
      );
      setLetter(generated);
    } catch (e) {
      console.error('Failed to generate letter:', e);
    }
    setLoading(false);
  }, [params]);

  const handleCopy = () => {
    navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleDownload = () => {
    const blob = new Blob([letter], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'insurance-appeal-letter.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">⚖️</div>
          <p className="text-gray-600">Generating your appeal letter...</p>
        </div>
      </div>
    );
  }

  if (!letter) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">❌</div>
          <h2 className="text-xl font-bold mb-2">Could not generate letter</h2>
          <p className="text-gray-600 mb-4">Please try again from the analysis page.</p>
          <Link href="/analyze" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Back to Analysis
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">⚖️</span>
            <span className="font-bold text-xl text-gray-900">ClaimAppeal</span>
          </Link>
          <Link href="/analyze" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            ← New Appeal
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 border border-green-200 rounded-full px-4 py-2 text-sm font-medium mb-4">
            ✅ Payment Successful — Your Appeal Letter is Ready
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Insurance Appeal Letter</h1>
          <p className="text-gray-600">Your personalized appeal letter is below. Read it carefully, add your address, attach supporting documents, and send via certified mail with return receipt requested.</p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            {copied ? '✓ Copied!' : '📋 Copy Letter'}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 bg-white text-gray-700 px-5 py-2.5 rounded-lg font-medium border border-gray-300 hover:border-gray-400 transition-colors"
          >
            📄 Download .txt
          </button>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-6">
          <h3 className="font-bold text-blue-900 mb-3">📋 Next Steps — Read Before Sending</h3>
          <ol className="space-y-2 text-sm text-blue-800">
            <li><strong>1.</strong> Add your current mailing address where indicated in the letter</li>
            <li><strong>2.</strong> Gather all supporting documents listed in Section IV of the letter</li>
            <li><strong>3.</strong> Print the letter and sign it</li>
            <li><strong>4.</strong> Send via <strong>certified mail with return receipt requested</strong> (keeps proof of delivery)</li>
            <li><strong>5.</strong> Keep a copy of everything you send</li>
            <li><strong>6.</strong> Note the response deadline — if you don&apos;t hear back, follow up in writing</li>
          </ol>
        </div>

        {/* Letter */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-200 px-6 py-3 flex items-center justify-between">
            <span className="font-medium text-gray-700">Insurance Appeal Letter</span>
            <span className="text-xs text-gray-500">Ready to send</span>
          </div>
          <pre className="p-6 whitespace-pre-wrap font-mono text-sm text-gray-800 leading-relaxed">{letter}</pre>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-gray-50 rounded-xl text-xs text-gray-500 border border-gray-200">
          <strong>Disclaimer:</strong> This letter is for informational purposes only and does not constitute legal advice. 
          The legal citations provided are general references. For complex claims or large amounts, consult a licensed 
          health insurance attorney or patient advocate. ClaimAppeal does not guarantee any specific outcome.
        </div>
      </div>
    </div>
  );
}

export default function AppealPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><p className="text-gray-600">Loading...</p></div>}>
      <AppealContent />
    </Suspense>
  );
}
