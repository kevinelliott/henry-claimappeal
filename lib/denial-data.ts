export type DenialReason =
  | 'not_medically_necessary'
  | 'prior_auth_required'
  | 'out_of_network'
  | 'experimental_investigational'
  | 'coding_error'
  | 'coordination_of_benefits'
  | 'excluded_service'
  | 'timely_filing'
  | 'eligibility'
  | 'other';

export type PlanType = 'employer_group' | 'aca_marketplace' | 'medicare_advantage' | 'medicaid' | 'individual';

export interface DenialAnalysis {
  appealStrength: number; // 0-100
  successRate: string;
  urgencyLevel: 'high' | 'medium' | 'low';
  internalDeadlineDays: number;
  externalReviewAvailable: boolean;
  keyArguments: string[];
  requiredDocuments: string[];
  legalCitations: string[];
  letterSections: string[];
}

export interface StateData {
  name: string;
  externalReviewDeadlineDays: number;
  externalReviewBody: string;
  stateLaw: string;
  independentMedicalReview: boolean;
  urgentCareDeadline: string;
  standardDeadline: string;
  notes?: string;
}

export const STATE_DATA: Record<string, StateData> = {
  AL: { name: 'Alabama', externalReviewDeadlineDays: 180, externalReviewBody: 'Alabama Department of Insurance', stateLaw: 'Ala. Code §27-21A-23', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  AK: { name: 'Alaska', externalReviewDeadlineDays: 180, externalReviewBody: 'Alaska Division of Insurance', stateLaw: 'Alaska Stat. §21.07.300', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  AZ: { name: 'Arizona', externalReviewDeadlineDays: 180, externalReviewBody: 'Arizona Department of Insurance', stateLaw: 'Ariz. Rev. Stat. §20-2537', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  AR: { name: 'Arkansas', externalReviewDeadlineDays: 180, externalReviewBody: 'Arkansas Insurance Department', stateLaw: 'Ark. Code Ann. §23-99-1101', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  CA: { name: 'California', externalReviewDeadlineDays: 180, externalReviewBody: 'California DMHC (Independent Medical Review)', stateLaw: 'Cal. Health & Safety Code §1374.30', independentMedicalReview: true, urgentCareDeadline: '3 business days', standardDeadline: '30 days', notes: 'CA has one of the strongest IMR programs in the country. Success rates >60%.' },
  CO: { name: 'Colorado', externalReviewDeadlineDays: 180, externalReviewBody: 'Colorado Division of Insurance', stateLaw: 'Colo. Rev. Stat. §10-16-113.5', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  CT: { name: 'Connecticut', externalReviewDeadlineDays: 180, externalReviewBody: 'Connecticut Insurance Department', stateLaw: 'Conn. Gen. Stat. §38a-591d', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  DE: { name: 'Delaware', externalReviewDeadlineDays: 180, externalReviewBody: 'Delaware Department of Insurance', stateLaw: 'Del. Code tit. 18, §6410', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  FL: { name: 'Florida', externalReviewDeadlineDays: 180, externalReviewBody: 'Florida Department of Financial Services', stateLaw: 'Fla. Stat. §627.6131', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days', notes: 'Florida law requires carriers to pay providers directly after successful appeal.' },
  GA: { name: 'Georgia', externalReviewDeadlineDays: 180, externalReviewBody: 'Georgia Department of Insurance', stateLaw: 'Ga. Code Ann. §33-20A-30', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  HI: { name: 'Hawaii', externalReviewDeadlineDays: 180, externalReviewBody: 'Hawaii Insurance Division', stateLaw: 'Haw. Rev. Stat. §432E-6', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  ID: { name: 'Idaho', externalReviewDeadlineDays: 180, externalReviewBody: 'Idaho Department of Insurance', stateLaw: 'Idaho Code §41-4911', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  IL: { name: 'Illinois', externalReviewDeadlineDays: 180, externalReviewBody: 'Illinois Department of Insurance', stateLaw: '215 ILCS 5/155.36', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  IN: { name: 'Indiana', externalReviewDeadlineDays: 180, externalReviewBody: 'Indiana Department of Insurance', stateLaw: 'Ind. Code §27-13-10-3.5', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  IA: { name: 'Iowa', externalReviewDeadlineDays: 180, externalReviewBody: 'Iowa Insurance Division', stateLaw: 'Iowa Code §514J.108', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  KS: { name: 'Kansas', externalReviewDeadlineDays: 180, externalReviewBody: 'Kansas Insurance Department', stateLaw: 'Kan. Stat. Ann. §40-22a27', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  KY: { name: 'Kentucky', externalReviewDeadlineDays: 180, externalReviewBody: 'Kentucky Department of Insurance', stateLaw: 'Ky. Rev. Stat. §304.17A-600', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  LA: { name: 'Louisiana', externalReviewDeadlineDays: 180, externalReviewBody: 'Louisiana Department of Insurance', stateLaw: 'La. Rev. Stat. §22:2431', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  ME: { name: 'Maine', externalReviewDeadlineDays: 180, externalReviewBody: 'Maine Bureau of Insurance', stateLaw: 'Me. Rev. Stat. tit. 24-A, §4311', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  MD: { name: 'Maryland', externalReviewDeadlineDays: 180, externalReviewBody: 'Maryland Insurance Administration', stateLaw: 'Md. Code, Ins. §15-10A-06', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  MA: { name: 'Massachusetts', externalReviewDeadlineDays: 180, externalReviewBody: 'Massachusetts Division of Insurance', stateLaw: 'Mass. Gen. Laws ch. 176O, §14', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  MI: { name: 'Michigan', externalReviewDeadlineDays: 180, externalReviewBody: 'Michigan Department of Insurance and Financial Services', stateLaw: 'MCL §500.3406s', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  MN: { name: 'Minnesota', externalReviewDeadlineDays: 180, externalReviewBody: 'Minnesota Department of Commerce', stateLaw: 'Minn. Stat. §62Q.73', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  MS: { name: 'Mississippi', externalReviewDeadlineDays: 180, externalReviewBody: 'Mississippi Insurance Department', stateLaw: 'Miss. Code Ann. §83-9-201', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  MO: { name: 'Missouri', externalReviewDeadlineDays: 180, externalReviewBody: 'Missouri Department of Insurance', stateLaw: 'Mo. Rev. Stat. §354.535', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  MT: { name: 'Montana', externalReviewDeadlineDays: 180, externalReviewBody: 'Montana Commissioner of Securities and Insurance', stateLaw: 'Mont. Code Ann. §33-32-101', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  NE: { name: 'Nebraska', externalReviewDeadlineDays: 180, externalReviewBody: 'Nebraska Department of Insurance', stateLaw: 'Neb. Rev. Stat. §44-7301', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  NV: { name: 'Nevada', externalReviewDeadlineDays: 180, externalReviewBody: 'Nevada Division of Insurance', stateLaw: 'Nev. Rev. Stat. §695G.200', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  NH: { name: 'New Hampshire', externalReviewDeadlineDays: 180, externalReviewBody: 'New Hampshire Insurance Department', stateLaw: 'NH Rev. Stat. Ann. §420-J:10', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  NJ: { name: 'New Jersey', externalReviewDeadlineDays: 180, externalReviewBody: 'New Jersey Department of Banking and Insurance', stateLaw: 'N.J. Stat. Ann. §26:2S-12', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  NM: { name: 'New Mexico', externalReviewDeadlineDays: 180, externalReviewBody: 'New Mexico Office of Superintendent of Insurance', stateLaw: 'NMSA 1978, §59A-57-1', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  NY: { name: 'New York', externalReviewDeadlineDays: 180, externalReviewBody: 'New York Department of Financial Services', stateLaw: 'N.Y. Ins. Law §4802', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days', notes: 'NY law allows direct IMR request simultaneously with internal appeal.' },
  NC: { name: 'North Carolina', externalReviewDeadlineDays: 180, externalReviewBody: 'North Carolina Department of Insurance', stateLaw: 'N.C. Gen. Stat. §58-50-80', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  ND: { name: 'North Dakota', externalReviewDeadlineDays: 180, externalReviewBody: 'North Dakota Insurance Department', stateLaw: 'N.D. Cent. Code §26.1-36.3-12', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  OH: { name: 'Ohio', externalReviewDeadlineDays: 180, externalReviewBody: 'Ohio Department of Insurance', stateLaw: 'Ohio Rev. Code §1751.83', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  OK: { name: 'Oklahoma', externalReviewDeadlineDays: 180, externalReviewBody: 'Oklahoma Insurance Department', stateLaw: 'Okla. Stat. tit. 36, §6591.1', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  OR: { name: 'Oregon', externalReviewDeadlineDays: 180, externalReviewBody: 'Oregon Insurance Division', stateLaw: 'ORS §743B.528', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  PA: { name: 'Pennsylvania', externalReviewDeadlineDays: 180, externalReviewBody: 'Pennsylvania Insurance Department', stateLaw: '40 P.S. §991.2161', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  RI: { name: 'Rhode Island', externalReviewDeadlineDays: 180, externalReviewBody: 'Rhode Island Department of Business Regulation', stateLaw: 'R.I. Gen. Laws §27-18.9-1', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  SC: { name: 'South Carolina', externalReviewDeadlineDays: 180, externalReviewBody: 'South Carolina Department of Insurance', stateLaw: 'S.C. Code Ann. §38-71-1970', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  SD: { name: 'South Dakota', externalReviewDeadlineDays: 180, externalReviewBody: 'South Dakota Division of Insurance', stateLaw: 'S.D. Codified Laws §58-17H-48', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  TN: { name: 'Tennessee', externalReviewDeadlineDays: 180, externalReviewBody: 'Tennessee Department of Commerce and Insurance', stateLaw: 'Tenn. Code Ann. §56-32-121', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  TX: { name: 'Texas', externalReviewDeadlineDays: 180, externalReviewBody: 'Texas Department of Insurance / IDRE', stateLaw: 'Tex. Ins. Code §4201.351', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days', notes: 'TX has Independent Dispute Resolution Entity (IDRE) for NSA disputes.' },
  UT: { name: 'Utah', externalReviewDeadlineDays: 180, externalReviewBody: 'Utah Insurance Department', stateLaw: 'Utah Code Ann. §31A-22-629', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  VT: { name: 'Vermont', externalReviewDeadlineDays: 180, externalReviewBody: 'Vermont Department of Financial Regulation', stateLaw: '8 V.S.A. §4089f', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  VA: { name: 'Virginia', externalReviewDeadlineDays: 180, externalReviewBody: 'Virginia Bureau of Insurance', stateLaw: 'Va. Code Ann. §38.2-3560', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  WA: { name: 'Washington', externalReviewDeadlineDays: 180, externalReviewBody: 'Washington Office of the Insurance Commissioner', stateLaw: 'RCW §48.43.535', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  WV: { name: 'West Virginia', externalReviewDeadlineDays: 180, externalReviewBody: 'West Virginia Insurance Commission', stateLaw: 'W. Va. Code §33-25H-1', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  WI: { name: 'Wisconsin', externalReviewDeadlineDays: 180, externalReviewBody: 'Wisconsin Office of the Commissioner of Insurance', stateLaw: 'Wis. Stat. §632.835', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
  WY: { name: 'Wyoming', externalReviewDeadlineDays: 180, externalReviewBody: 'Wyoming Department of Insurance', stateLaw: 'Wyo. Stat. Ann. §26-20-801', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '45 days' },
  DC: { name: 'Washington D.C.', externalReviewDeadlineDays: 180, externalReviewBody: 'DC Department of Insurance, Securities and Banking', stateLaw: 'D.C. Code §31-3601', independentMedicalReview: true, urgentCareDeadline: '72 hours', standardDeadline: '30 days' },
};

export const DENIAL_REASONS: Record<DenialReason, { label: string; description: string; successRate: number; appealStrength: number; keyArgs: string[]; docs: string[]; citations: string[] }> = {
  not_medically_necessary: {
    label: 'Not Medically Necessary',
    description: 'Insurer claims the treatment was not medically necessary',
    successRate: 75,
    appealStrength: 85,
    keyArgs: [
      'Your physician determined this was medically necessary based on your specific clinical presentation',
      'The insurer\'s determination was made by a reviewer who did not examine you',
      'Clinical guidelines (MCG, InterQual, or specialty society guidelines) support this treatment',
      'Denial of this treatment poses a direct risk to your health and wellbeing',
      'Under ACA §2719, you have the right to have this reviewed by an independent external reviewer',
    ],
    docs: [
      'Letter of Medical Necessity from your treating physician',
      'Relevant medical records (office notes, test results, imaging)',
      'Clinical practice guidelines supporting the treatment',
      'Peer-reviewed literature if applicable',
      'Explanation of Benefits (EOB) with denial reason code',
    ],
    citations: [
      'ACA §2719 — Right to internal and external appeal',
      '45 CFR §147.136 — Internal claims and appeals',
      '29 CFR §2590.715-2719 — Claims and appeals (ERISA plans)',
      'URAC Standards for Utilization Management',
    ],
  },
  prior_auth_required: {
    label: 'Prior Authorization Required',
    description: 'Insurer says prior authorization was required but not obtained',
    successRate: 55,
    appealStrength: 65,
    keyArgs: [
      'Emergency/urgent nature of the situation made obtaining prior auth impossible or impractical',
      'Your provider was not adequately informed of the prior auth requirement',
      'The treatment was a continuation of previously authorized care',
      'Insurer\'s prior auth requirement creates a barrier to medically necessary care',
      'Retrospective review should be applied given the circumstances',
    ],
    docs: [
      'Documentation showing urgency or emergency nature',
      'Evidence that provider was not notified of auth requirement',
      'Previous authorization approvals for similar treatment',
      'EOB showing denial reason code',
      'Physician statement on clinical urgency',
    ],
    citations: [
      'ACA §2719 — Appeal rights for coverage decisions',
      '45 CFR §147.136(b)(2)(ii) — Urgent care timelines',
      'CMS Prior Authorization regulations (42 CFR §422.570-572)',
      'State-specific prior auth reform laws (currently 17 states)',
    ],
  },
  out_of_network: {
    label: 'Out-of-Network Provider',
    description: 'Claim denied or reduced because provider is out-of-network',
    successRate: 60,
    appealStrength: 70,
    keyArgs: [
      'No in-network provider was available within a reasonable distance or timeframe',
      'The No Surprises Act (NSA) prohibits surprise billing for emergency and certain other services',
      'Your in-network provider referred you to this out-of-network specialist',
      'The insurer failed to maintain an adequate network per state law requirements',
      'Federal IDR (Independent Dispute Resolution) process applies under 42 USC §300gg-111',
    ],
    docs: [
      'Evidence of network inadequacy (no in-network alternative available)',
      'Referral from in-network provider if applicable',
      'Documentation of emergency nature if applicable',
      'EOB with denial/reduction explanation',
      'Facility or provider surprise billing notice if issued',
    ],
    citations: [
      'No Surprises Act (NSA) — 42 USC §300gg-111 (eff. January 1, 2022)',
      'NSA §2799B-2 — Prohibition on surprise billing for emergency services',
      'NSA §2799B-3 — Limitation on cost-sharing for out-of-network services',
      'CMS Independent Dispute Resolution (IDR) regulations (45 CFR Part 149)',
      '45 CFR §147.136 — Network adequacy standards',
    ],
  },
  experimental_investigational: {
    label: 'Experimental / Investigational',
    description: 'Treatment labeled experimental or investigational and denied coverage',
    successRate: 45,
    appealStrength: 60,
    keyArgs: [
      'The treatment has received FDA approval or clearance for this indication',
      'Multiple peer-reviewed studies support the clinical efficacy of this treatment',
      'Clinical trials have demonstrated safety and effectiveness',
      'The treatment is recommended by specialty society clinical guidelines',
      'Insurer\'s medical policy is outdated relative to current clinical evidence',
    ],
    docs: [
      'FDA approval documents for the treatment/device',
      'Peer-reviewed clinical studies (request from your physician)',
      'Specialty society guidelines (e.g., NCCN, AHA, AAP) recommending treatment',
      'Physician letter explaining why this is standard of care',
      'Previous coverage approvals by same or other insurers',
    ],
    citations: [
      'ACA §2719 — External appeal for coverage determinations',
      'ERISA §503 — Claim procedure requirements (employer plans)',
      'State clinical trial coverage mandates (35+ states)',
      'FDA approval status under 21 CFR as applicable',
    ],
  },
  coding_error: {
    label: 'Coding Error / Billing Issue',
    description: 'Claim denied due to incorrect procedure or diagnosis code',
    successRate: 80,
    appealStrength: 90,
    keyArgs: [
      'The billing code should be corrected to accurately reflect the services rendered',
      'The diagnosis code used was appropriate for the clinical presentation',
      'The provider has confirmed the service was medically necessary and correctly documented',
      'Coding errors are a common reason for denial and are routinely corrected on appeal',
      'The corrected claim reflects the actual services rendered per medical records',
    ],
    docs: [
      'Corrected claim form (ask your provider to submit)',
      'Medical records confirming the actual services rendered',
      'Explanation from billing department about the correction',
      'EOB showing the specific code that was denied',
      'CMS-1500 or UB-04 with corrected codes',
    ],
    citations: [
      '45 CFR §147.136 — Internal appeals process',
      'ACA §2719 — Right to appeal coverage decisions',
      'CMS Correct Coding Initiative (CCI) guidelines',
      'ICD-10-CM and CPT coding guidelines as applicable',
    ],
  },
  coordination_of_benefits: {
    label: 'Coordination of Benefits',
    description: 'Denied due to coordination of benefits with another insurance plan',
    successRate: 65,
    appealStrength: 70,
    keyArgs: [
      'The primary/secondary payer determination was incorrectly applied',
      'NAIC coordination of benefits rules were not properly followed',
      'The other plan\'s coverage is secondary and this plan should pay as primary',
      'Total payment from all plans should not exceed total claim amount',
      'Request coordination of benefits determination be reviewed per NAIC model regulation',
    ],
    docs: [
      'Insurance cards and policy documents for all plans',
      'EOB from the other insurance plan showing their payment',
      'NAIC COB Model Regulation documentation',
      'Evidence of which plan is primary per Birthday Rule or other COB rules',
      'Medical records and itemized bill',
    ],
    citations: [
      'NAIC Group Coordination of Benefits Model Regulation (#120)',
      'Medicare Secondary Payer Act (42 USC §1395y) if applicable',
      '45 CFR §160 — HIPAA coordination requirements',
      'State COB regulations as applicable',
    ],
  },
  excluded_service: {
    label: 'Excluded Service',
    description: 'Service is listed as an exclusion in your plan',
    successRate: 35,
    appealStrength: 45,
    keyArgs: [
      'The service you received is not the same as the listed exclusion',
      'The exclusion violates the ACA\'s required Essential Health Benefits',
      'Mental health parity laws require equivalent coverage for mental health services',
      'The exclusion does not apply to your specific clinical situation',
      'The exclusion was not clearly disclosed in the Summary of Benefits and Coverage (SBC)',
    ],
    docs: [
      'Your plan\'s Summary of Benefits and Coverage (SBC)',
      'Full plan document / Certificate of Coverage',
      'Explanation of why your service is NOT the excluded service',
      'ACA Essential Health Benefits list if applicable',
      'Mental Health Parity Act documentation if applicable',
    ],
    citations: [
      'ACA §1302 — Essential Health Benefits requirements',
      'Mental Health Parity and Addiction Equity Act (MHPAEA) — 29 USC §1185a',
      'ACA §2716 — No discrimination in favor of highly compensated individuals',
      '45 CFR §147.150 — Essential Health Benefits standards',
    ],
  },
  timely_filing: {
    label: 'Timely Filing Deadline',
    description: 'Claim submitted outside the insurer\'s filing deadline',
    successRate: 40,
    appealStrength: 50,
    keyArgs: [
      'The delay was due to circumstances beyond your control',
      'You lacked adequate notice of the filing deadline',
      'The provider submitted the claim on your behalf and the delay was their error',
      'Equitable tolling principles apply given the circumstances',
      'The plan document\'s filing deadline is unreasonably short under applicable law',
    ],
    docs: [
      'Evidence showing reason for late filing (hospitalization, emergency, etc.)',
      'Proof that provider was responsible for timely submission',
      'Correspondence showing any communications about the claim',
      'Medical records confirming the date of service',
      'Evidence of when you first learned of the timely filing denial',
    ],
    citations: [
      'ERISA §503 — Claims procedure requirements',
      '29 CFR §2560.503-1 — Claims procedure regulations',
      'State prompt pay statutes as applicable',
      'State equitable tolling precedents',
    ],
  },
  eligibility: {
    label: 'Eligibility / Coverage Issue',
    description: 'Denied because insurer claims you were not covered at time of service',
    successRate: 50,
    appealStrength: 60,
    keyArgs: [
      'You were enrolled and covered at the time of service',
      'Any gap in coverage was due to an administrative error by the insurer or employer',
      'You timely paid all premiums and met all enrollment requirements',
      'HIPAA portability provisions protect your continuous coverage rights',
      'State insurance department records confirm your coverage was active',
    ],
    docs: [
      'Insurance card showing coverage at time of service',
      'Premium payment records (bank statements, cancelled checks)',
      'Enrollment confirmation documents',
      'Employer benefits records if employer-sponsored plan',
      'State insurance department complaint if administrative error suspected',
    ],
    citations: [
      'HIPAA — 29 USC §1181 et seq. (portability and continuity)',
      'ACA §2704 — Prohibition on preexisting condition exclusions',
      'ERISA §502 — Enforcement and civil actions',
      'State continuation coverage laws (COBRA: 29 USC §1161)',
    ],
  },
  other: {
    label: 'Other / Unknown Reason',
    description: 'Denial for another reason not listed above',
    successRate: 55,
    appealStrength: 65,
    keyArgs: [
      'The denial was not adequately explained as required by law',
      'Under ACA §2719, you have the right to a full and fair review',
      'The insurer must provide the specific reason for denial and the criteria used',
      'You request all clinical criteria used in the adverse determination',
      'This claim warrants independent external review',
    ],
    docs: [
      'Complete EOB / denial notice with all reason codes',
      'Request in writing for the full clinical criteria used to deny the claim',
      'Medical records supporting the medical necessity of the treatment',
      'Treating physician statement supporting the claim',
      'Any prior approvals for similar treatment',
    ],
    citations: [
      'ACA §2719 — Internal and external appeal rights',
      '45 CFR §147.136 — Minimum appeal process requirements',
      '29 CFR §2560.503-1 — Claim denial notice requirements (ERISA)',
      'ACA §2715 — Summary of Benefits and Coverage transparency requirements',
    ],
  },
};

export function analyzeDenial(
  denialReason: DenialReason,
  claimAmount: number,
  denialDate: string,
  state: string,
  planType: PlanType,
  isUrgent: boolean
): DenialAnalysis {
  const reasonData = DENIAL_REASONS[denialReason];
  const stateData = STATE_DATA[state];

  // Calculate deadline
  const denial = new Date(denialDate);
  const now = new Date();
  const daysSinceDenial = Math.floor((now.getTime() - denial.getTime()) / (1000 * 60 * 60 * 24));

  // Internal appeal deadline: typically 180 days under ACA
  const internalDeadlineDays = 180 - daysSinceDenial;

  // Adjust appeal strength based on plan type
  let adjustedStrength = reasonData.appealStrength;
  if (planType === 'aca_marketplace') adjustedStrength = Math.min(100, adjustedStrength + 5);
  if (planType === 'medicare_advantage') adjustedStrength = Math.min(100, adjustedStrength + 3);
  if (planType === 'medicaid') adjustedStrength = Math.min(100, adjustedStrength - 5);

  // Urgency
  let urgencyLevel: 'high' | 'medium' | 'low' = 'medium';
  if (internalDeadlineDays < 30) urgencyLevel = 'high';
  else if (internalDeadlineDays < 90) urgencyLevel = 'medium';
  else urgencyLevel = 'low';
  if (isUrgent) urgencyLevel = 'high';

  const successRate = `${Math.max(30, Math.min(90, reasonData.successRate))}%`;

  return {
    appealStrength: adjustedStrength,
    successRate,
    urgencyLevel,
    internalDeadlineDays: Math.max(0, internalDeadlineDays),
    externalReviewAvailable: stateData?.independentMedicalReview ?? true,
    keyArguments: reasonData.keyArgs,
    requiredDocuments: reasonData.docs,
    legalCitations: reasonData.citations,
    letterSections: [
      'Formal appeal header with claim reference numbers',
      'Statement of appeal and ACA rights invocation',
      'Clinical facts and medical necessity argument',
      'Legal basis for coverage (relevant statutes and regulations)',
      'Requested action and deadline for response',
      'External review notice if internal appeal is exhausted',
    ],
  };
}

export function generateAppealLetter(
  patientName: string,
  insurerName: string,
  policyNumber: string,
  claimNumber: string,
  serviceDate: string,
  denialDate: string,
  claimAmount: number,
  providerName: string,
  diagnosis: string,
  procedure: string,
  denialReason: DenialReason,
  state: string,
  planType: PlanType,
  additionalContext: string
): string {
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const reasonData = DENIAL_REASONS[denialReason];
  const stateData = STATE_DATA[state] || STATE_DATA['CA'];
  const analysis = analyzeDenial(denialReason, claimAmount, denialDate, state, planType, false);

  const erisa = planType === 'employer_group';
  const aca = planType === 'aca_marketplace';

  const letter = `${today}

Appeals Department
${insurerName}
Re: Formal Appeal of Adverse Benefit Determination
Policy Number: ${policyNumber}
Claim Number: ${claimNumber}
Date of Service: ${serviceDate}
Denial Date: ${denialDate}
Claim Amount: $${claimAmount.toLocaleString()}

Dear ${insurerName} Appeals Department,

I, ${patientName}, am writing to formally appeal the adverse benefit determination issued on ${denialDate} regarding Claim Number ${claimNumber} for services rendered by ${providerName} on ${serviceDate}. This claim in the amount of $${claimAmount.toLocaleString()} was denied on the basis of "${reasonData.label}."

I am exercising my right to a full and fair review of this determination pursuant to ${aca ? 'Section 2719 of the Patient Protection and Affordable Care Act (ACA), 45 CFR §147.136' : erisa ? 'ERISA Section 503, 29 CFR §2560.503-1' : 'applicable federal and state law, including the ACA §2719 and 45 CFR §147.136'}.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
I. STATEMENT OF CLINICAL FACTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

I was treated by ${providerName} on ${serviceDate} for the following condition and treatment:
- Primary Diagnosis: ${diagnosis}
- Treatment / Procedure: ${procedure}

My treating physician determined this treatment to be medically necessary based on my specific clinical presentation, history, and applicable clinical practice guidelines. The treating physician is the qualified medical professional who has examined me and is responsible for my care.${additionalContext ? `\n\nAdditional Clinical Context:\n${additionalContext}` : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
II. BASIS FOR APPEAL — ${reasonData.label.toUpperCase()}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${reasonData.keyArgs.map((arg, i) => `${i + 1}. ${arg}`).join('\n\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
III. LEGAL BASIS FOR COVERAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This appeal is supported by the following applicable laws and regulations:

${reasonData.citations.map(c => `• ${c}`).join('\n')}

Under ${aca ? 'ACA §2719 and 45 CFR §147.136' : erisa ? 'ERISA §503 and 29 CFR §2560.503-1' : 'applicable federal and state law'}, I have the right to:
• A full and fair review of this adverse benefit determination
• A response within ${analysis.urgencyLevel === 'high' ? '72 hours (urgent/expedited review)' : '60 days of receipt of this appeal'}
• A written explanation of the clinical criteria used in this determination
• An independent external review if this internal appeal is denied

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IV. SUPPORTING DOCUMENTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

I am submitting / will submit the following supporting documents with this appeal:

${reasonData.docs.map((doc, i) => `${i + 1}. ${doc}`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
V. REQUESTED ACTION AND EXTERNAL REVIEW NOTICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

I respectfully request that ${insurerName} reverse the adverse benefit determination and approve payment for Claim Number ${claimNumber} in the amount of $${claimAmount.toLocaleString()}.

If this internal appeal is denied or not resolved within the required timeframe, I hereby provide notice that I intend to request an independent external review through the ${stateData.externalReviewBody} pursuant to ${stateData.stateLaw}. I am aware that this external review must be initiated within ${stateData.externalReviewDeadlineDays} days of receiving a final internal appeal denial.

Please respond to this appeal in writing within the legally required timeframe. Send your response to:

${patientName}
[Your Address — add before sending]
[Your City, State ZIP]
[Your Phone Number]
[Your Email Address]

Sincerely,

${patientName}
Date: ${today}

Enclosures: As listed in Section IV above
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IMPORTANT DEADLINES:
• Internal Appeal Response Required: Within ${analysis.urgencyLevel === 'high' ? '72 hours (urgent)' : '60 days'}
• Your External Review Deadline: ${stateData.externalReviewDeadlineDays} days from final internal denial
• External Review Body: ${stateData.externalReviewBody}
• Governing State Law: ${stateData.stateLaw}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This letter was prepared with reference to current federal and ${stateData.name} state law. This document is for informational purposes and does not constitute legal advice. For complex denials or large amounts, consulting a patient advocate or health insurance attorney is recommended.`;

  return letter;
}
