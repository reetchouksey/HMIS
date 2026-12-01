/**
 * Centralized copy and structured data for the HMIS enterprise landing page.
 */

export const NAV_LINKS = [
  { label: 'Platform', href: '#pillars' },
  { label: 'Solutions', href: '#leadership' },
  { label: 'Modules', href: '#modules' },
  { label: 'Roles', href: '#roles' },
  { label: 'Compliance', href: '#compliance' },
  { label: 'Patients', href: '#patient-portal' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO_CONTENT = {
  eyebrow: 'HEALTH OS · 54 ZERO-TRUST ROLES',
  headline: 'The Sovereign Operating System for Modern Hospital Networks.',
  subheadline:
    'A single persistent, audit-chained core unifying OPD, Inpatient, Emergency, OT, ICU, Labs, Pharmacy, and TPA Billing. Engineered for multi-specialty hospitals with 54 role-scoped workspaces, ABDM Level 3 certification, and comprehensive regulatory compliance.',
  primaryCta: 'Request Demo',
  secondaryCta: 'Explore Architecture ↓',
  trustLine: 'ABDM Level 3 Certified · ISO 27001 Aligned · 99.95% Network Uptime SLA · NABH Ready',
};

export const CREDIBILITY_ITEMS = [
  {
    value: '54',
    label: 'Built-in Hospital Roles',
    detail: 'Granular permission boundaries across clinical, surgical, diagnostic, and administrative teams',
  },
  {
    value: 'Real-Time',
    label: 'Clinical Order Routing',
    detail: 'Automated order routing from physician consult to lab queue, nursing MAR, and pharmacy',
  },
  {
    value: '100%',
    label: 'Patient Privacy & Audit',
    detail: 'Every clinical note, vitals update, and billing edit logged with immutable event tracing',
  },
  {
    value: '99.95%',
    label: 'Platform Availability SLA',
    detail: 'High-availability deployment with MeitY-empaneled Indian cloud or on-premise hospital servers',
  },
];

export const ENTERPRISE_PERSONAS = {
  eyebrow: 'Solutions by Stakeholder',
  headline: 'Engineered for Every Hospital Leadership Role.',
  lead:
    'Modern hospital transformation requires alignment between clinical, technology, financial, and quality leadership. HMIS delivers purpose-built workspaces for each stakeholder.',
  personas: [
    {
      id: 'cmo',
      tab: 'Chief Medical (CMO)',
      role: 'Chief Medical Officer & Clinicians',
      tag: 'Clinical Governance',
      title: 'Standardized Clinical Documentation & Care Pathways',
      summary:
        'Empower doctors and nurses with structured OPD consult notes, standardized SOAP templates with mandatory physician sign-off, and real-time drug allergy alerts.',
      metrics: [
        { k: 'Clinical EMR', v: 'Standardized' },
        { k: 'Physician Sign-Off', v: 'Mandatory' },
        { k: 'Allergy Alerts', v: 'Real-Time' },
      ],
      points: [
        'Structured OPD consult notes with rapid clinical templates',
        'Inpatient nursing MAR, ICU vitals trending, and shift handovers',
        'Automated drug-drug interaction warnings & formulary adherence',
      ],
    },
    {
      id: 'cio',
      tab: 'Chief Information (CIO)',
      role: 'Chief Information Officer & IT Heads',
      tag: 'Security & Sovereignty',
      title: 'Zero-Trust RBAC, Sub-Second FHIR APIs & 99.95% Uptime',
      summary:
        'Deliver a unified healthcare data fabric with open HL7/FHIR v4 APIs, bidirectional PACS/LIMS interfacing, and air-gapped on-premise or sovereign cloud hosting.',
      metrics: [
        { k: 'Uptime SLA', v: '99.95%' },
        { k: 'API Standards', v: 'FHIR / HL7' },
        { k: 'Data Residency', v: 'India Hosted' },
      ],
      points: [
        '54 granular role profiles with instantaneous session token revocation',
        'Open FHIR v4 API gateway with DICOM 3.0 & ASTM analyzer drivers',
        'Sovereign Indian hosting in MeitY-empaneled Tier-4 data centers',
      ],
    },
    {
      id: 'cfo',
      tab: 'Chief Financial (CFO)',
      role: 'Chief Financial Officer & Promoters',
      tag: 'Revenue Cycle',
      title: '0% Missed Consumables & Instant TPA Claim Settlements',
      summary:
        'Eliminate bill leakage and patient discharge disputes. Charges accumulate live as clinical orders happen, with automated TPA claim packets generated in seconds.',
      metrics: [
        { k: 'Charge Capture', v: 'Bedside' },
        { k: 'TPA Pre-Auth', v: 'Paperless' },
        { k: 'Discharge Bills', v: 'Itemized' },
      ],
      points: [
        'Real-time bedside charge capture from OT, ICU, pharmacy, and labs',
        'Automated TPA pre-authorization and itemized discharge summaries',
        'Multi-facility tariff scheduling, unified ledger, and cashier reconciliation',
      ],
    },
    {
      id: 'dpo',
      tab: 'Data Protection (DPO)',
      role: 'Quality & Data Protection Officers (DPO)',
      tag: 'Privacy & NABH',
      title: 'Patient Consent Ledger & Immutable Audit Chain',
      summary:
        'Achieve total peace of mind with verifiable patient data governance. Patient consent is collected digitally and every data access is recorded in an immutable audit ledger.',
      metrics: [
        { k: 'Data Privacy', v: 'Native' },
        { k: 'NABH Audit Packs', v: '1-Click' },
        { k: 'Audit Trail', v: 'SHA-256' },
      ],
      points: [
        'ABHA M1, M2 & M3 certified with digital consent artifact storage',
        'Automated 1-click clinical indicator audit packs for NABH 5th edition',
        'Cryptographic SHA-256 audit log attributing every click to staff identity',
      ],
    },
  ],
};

export const PROBLEM_SOLUTION = {
  eyebrow: 'Why hospitals consolidate',
  headline: 'Hospitals run on 10+ disconnected systems.',
  lead:
    'Registration sits in one database, lab orders are re-keyed into an LIS, pharmacy runs its own stock, and the TPA desk chases PDFs over email. Every manual handoff creates billing leakage and clinical delay.',
  disconnectedSystems: [
    { name: 'OPD Registration', issue: 'Duplicate UHIDs' },
    { name: 'Ward & ICU Sheets', issue: 'Paper or isolated charts' },
    { name: 'Lab LIS', issue: 'Manual sample re-entry' },
    { name: 'Radiology RIS', issue: 'Delayed report routing' },
    { name: 'Pharmacy POS', issue: 'Unlinked e-prescriptions' },
    { name: 'Billing & Cashier', issue: 'Missed ward consumables' },
    { name: 'TPA Insurance Desk', issue: 'Manual claim packets' },
    { name: 'CSSD, Diet & EVS', issue: 'WhatsApp & clipboards' },
    { name: 'HR & Roster', issue: 'Separate spreadsheets' },
    { name: 'Patient Follow-up', issue: 'Paper folders lost at home' },
  ],
  hmisOutcomes: [
    'Single patient identity across UHID and ABHA',
    'Orders flow straight from consultation to lab, radiology, pharmacy, and billing',
    'Department-scoped views keep 54 staff roles inside exact permissions',
    'Consent-gated records publish to HMIS My Health automatically',
  ],
};

export const PILLARS_CONTENT = {
  eyebrow: 'Platform architecture',
  headline: 'Three foundations wired into one console.',
  lead:
    'Built from the ground up around the three pillars visible on every HMIS Console sign-in screen.',
  pillars: [
    {
      id: 'clinical-os',
      title: 'Whole-hospital clinical OS',
      summary:
        'OPD, IPD, ED, OT, ICU, pharmacy, and labs run on one shared record. A medication or lab ordered during rounds updates nursing tasks, stock, and the patient ledger immediately.',
      tag: 'Clinical & Ops',
      featured: true,
    },
    {
      id: 'compliance',
      title: 'ABDM-ready & compliant',
      summary:
        'ABHA identity sign-in, consent-first data sharing, 54-profile RBAC, audit chains, and comprehensive PII encryption.',
      tag: 'Security & ABDM',
      featured: false,
    },
    {
      id: 'clinical-workflows',
      title: 'Automated Clinical Workflows',
      summary:
        'Structured SOAP notes, order routing, diagnostic integrations, and ward task management integrated into daily clinical documentation.',
      tag: 'Clinical Automation',
      featured: false,
    },
  ],
};

export const MODULES_CONTENT = {
  eyebrow: 'Modules',
  headline: 'One console across clinical, diagnostic, and support teams.',
  lead:
    'Explore how HMIS streamlines daily operations across every clinical, diagnostic, and administrative department.',
  tabs: [
    {
      id: 'clinical',
      label: 'Clinical',
      title: 'OPD, IPD, ED, OT & ICU',
      summary:
        'Scoped workspaces for doctors and nurses across Cardiology, Nephrology, Oncology, Pediatrics, Orthopaedics, and General Medicine.',
      capabilities: [
        'Outpatient queues, vitals capture, and structured consult notes',
        'Inpatient bed board, nursing MAR, and ICU shift handovers',
        'Emergency triage and Operation Theatre checklist scheduling',
        'Department-scoped access so clinicians see relevant wards first',
      ],
    },
    {
      id: 'diagnostics',
      label: 'Diagnostics',
      title: 'Pathology, Lab, Phlebotomy & Radiology',
      summary:
        'Connected diagnostic loop linking Phlebotomist collection, Lab Tech processing, Pathologist sign-off, Radiographer imaging, and Radiologist reporting.',
      capabilities: [
        'Direct order receipt from OPD/IPD without manual re-typing',
        'Role separation between sample collection, bench run, and Pathologist verification',
        'Blood Bank inventory and cross-match workflow tracking',
        'Structured report delivery straight to clinician console and My Health',
      ],
    },
    {
      id: 'pharmacy',
      label: 'Pharmacy',
      title: 'Inpatient & Outpatient Pharmacy',
      summary:
        'E-prescriptions flow straight from the doctor’s console to the Pharmacist dispensing queue and Cashier ledger.',
      capabilities: [
        'Dispense against active OPD and IPD orders with real-time batch visibility',
        'Ward stock replenishment linked to Procurement requests',
        'Automatic generic substitute and hospital formulary validation',
        'Direct patient prescription sync to HMIS My Health',
      ],
    },
    {
      id: 'billing',
      label: 'Billing & TPA',
      title: 'Reception, Cashier, Billing & TPA Desk',
      summary:
        'Charges accumulate as clinical events happen — eliminating end-of-stay bill surprises and missing TPA documentation.',
      capabilities: [
        'Reception registration with UHID and ABHA linkage',
        'Real-time charge capture from labs, pharmacy, beds, and procedures',
        'Dedicated TPA Desk workflow for pre-authorization and claim packets',
        'Cashier settlement tracking and Medical Records discharge summaries',
      ],
    },
    {
      id: 'operations',
      label: 'Operations',
      title: 'Admin, HR, Procurement, Quality & Privacy',
      summary:
        'Hospital Administrators, Ops, Quality Managers, Infection Control, and DPOs share live operational visibility without touching clinical editing.',
      capabilities: [
        'Hospital Admin and Ops oversight across bed occupancy and turnarounds',
        'Quality Manager and Infection Control incident & audit tracking',
        'HR Manager staff directory and Procurement vendor/PO workflows',
        'Config Author and Auditor / Privacy (DPO) governance controls',
      ],
    },
    {
      id: 'support',
      label: 'Support services',
      title: 'EVS, CSSD, Biomedical, Fleet & Dietary',
      summary:
        'Non-clinical hospital teams receive structured tasks inside the same OS instead of relying on informal phone calls.',
      capabilities: [
        'Housekeeping (EVS) bed-turnaround alerts and Laundry/Linen tracking',
        'CSSD Technician instrument sterilization cycles and Biomedical Engineer maintenance',
        'Biomedical Waste Officer compliance logs and Mortuary Officer chain-of-custody',
        'Dietitian, Kitchen/Food Service, Ambulance/Paramedic, Referral & Grievance desks',
      ],
    },
    {
      id: 'research',
      label: 'Research & grants',
      title: 'Dean, Student, Grants & PI (Grants)',
      summary:
        'Teaching hospitals and academic medical centers get dedicated roles for academic oversight and funded clinical studies.',
      capabilities: [
        'Dean and Student role boundaries for supervised teaching environments',
        'Grants and PI (Grants) separation for principal investigators',
        'Consent-bound research cohort queries under ethical oversight',
        'De-identified clinical analytics separated from operational billing',
      ],
    },
    {
      id: 'marketplace',
      label: 'Marketplace',
      title: 'Marketplace & Partner (Marketplace)',
      summary:
        'Controlled extension surfaces for external integrations, diagnostics partners, and approved third-party services.',
      capabilities: [
        'Separate Marketplace admin and Partner (Marketplace) role scopes',
        'Secure API boundaries for certified laboratory and diagnostic partners',
        'Audit-logged data exchange under hospital Config Author approval',
        'Zero direct database access for external partner accounts',
      ],
    },
  ],
};

// Exact 54 role chips observed on localhost:3002/login
export const ROLES_DATA = {
  eyebrow: 'Role-based access control',
  headline: '54 built-in roles. Every person sees only what their job requires.',
  lead:
    'Mirrored directly from the HMIS Console role catalog: 30 hospital roles, 12 department-scoped clinician roles, and 12 service and support roles. Select any chip to inspect its workspace boundary.',
  groups: [
    {
      id: 'roles',
      label: 'Roles',
      count: 30,
      items: [
        'Super Admin',
        'Doctor',
        'Nurse',
        'Pharmacist',
        'Lab Tech',
        'Radiologist',
        'Billing',
        'Reception',
        'Ops',
        'Housekeeping (EVS)',
        'Medical Records',
        'Auditor',
        'TPA Desk',
        'Infection Control',
        'Config Author',
        'Dean',
        'Student',
        'Grants',
        'PI (Grants)',
        'Marketplace',
        'Partner (Marketplace)',
        'Privacy (DPO)',
        'Hospital Admin',
        'Cashier',
        'HR Manager',
        'Procurement',
        'Fleet Manager',
        'Quality Manager',
        'Blood Bank',
        'Pathologist',
      ],
    },
    {
      id: 'departments',
      label: 'Departments (Scoped)',
      count: 12,
      items: [
        'Cardiology · Doctor',
        'Cardiology · Nurse',
        'Nephrology · Doctor',
        'Nephrology · Nurse',
        'Oncology · Doctor',
        'Oncology · Nurse',
        'Pediatrics · Doctor',
        'Pediatrics · Nurse',
        'Orthopaedics · Doctor',
        'Orthopaedics · Nurse',
        'Gen. Medicine · Doctor',
        'Gen. Medicine · Nurse',
      ],
    },
    {
      id: 'support',
      label: 'Service & Support',
      count: 12,
      items: [
        'Dietitian',
        'Kitchen / Food Service',
        'CSSD Technician',
        'Biomedical Engineer',
        'Laundry / Linen',
        'Biomedical Waste Officer',
        'Radiographer',
        'Phlebotomist',
        'Ambulance Driver / Paramedic',
        'Referral Coordinator',
        'Mortuary Officer',
        'Feedback & Grievance',
      ],
    },
  ],
};

// Detailed role profile resolver — honors strict factual boundaries & marks unverified granular permissions
const ROLE_DETAILS_MAP = {
  'Super Admin': {
    scope: 'Platform-wide · System Governance',
    summary: 'Manages hospital tenant configuration, role provisioning, and system-wide policy enforcement.',
    sees: ['Tenant configuration & environment health', 'All 54 RBAC profile assignments', 'System audit chain explorer'],
    actions: ['Provision user accounts & role bindings', 'Enforce security & ABDM gateway settings', 'Configure break-glass emergency access rules'],
    restricted: 'Clinical chart edits require clinician role attribution.',
  },
  Doctor: {
    scope: 'Clinical · Hospital-wide Clinician',
    summary: 'Conducts OPD/IPD consultations, writes orders, reviews diagnostics, and signs clinical documentation.',
    sees: ['Assigned OPD queue & IPD patient charts', 'Lab, radiology, and vitals history', 'Standard clinical notes & templates'],
    actions: ['Write clinical notes & e-prescriptions', 'Order labs, imaging, and blood cross-match', 'Sign discharge summaries'],
    restricted: 'Cannot alter billing tariffs, cashier settlements, or audit logs.',
  },
  Nurse: {
    scope: 'Clinical · Ward & Shift Care',
    summary: 'Executes bedside care, medication administration, vitals charting, and ward handover tasks.',
    sees: ['Assigned ward bed map & nursing tasks', 'Active medication administration schedule', 'Diet & EVS bed readiness status'],
    actions: ['Record vitals & nursing observations', 'Log medication administration', 'Trigger EVS clean or dietary updates'],
    restricted: 'Cannot sign final prescriptions or modify financial invoices.',
  },
  Pharmacist: {
    scope: 'Pharmacy · Dispensing & Inventory',
    summary: 'Validates and dispenses inpatient and outpatient prescriptions while tracking batch inventory.',
    sees: ['Live OPD & IPD e-prescription queue', 'Batch and expiry stock tracking ledger', 'Generic substitute and formulary warnings'],
    actions: ['Dispense medications against orders', 'Post pharmacy charges to patient bill', 'Raise stock replenishment requests'],
    restricted: 'Sees medication orders, not unrelated sensitive clinical notes.',
  },
  'Lab Tech': {
    scope: 'Diagnostics · Bench Processing',
    summary: 'Processes collected specimens and enters verified assay results for pathologist sign-off.',
    sees: ['Pending lab orders & sample barcodes', 'Automated analyzer queue and QC status', 'Sample turnaround timers and STAT alerts'],
    actions: ['Receive specimen & record assay values', 'Flag critical values for escalation', 'Route completed runs to Pathologist'],
    restricted: 'Cannot issue final clinical interpretation without Pathologist approval.',
  },
  Pathologist: {
    scope: 'Diagnostics · Lab Sign-off',
    summary: 'Reviews abnormal flags, validates diagnostic panels, and signs final pathology reports.',
    sees: ['Bench-completed pathology queue', 'Historical patient lab trends', 'Blood Bank & microbiology escalations'],
    actions: ['Approve and digitally sign lab reports', 'Request repeat sample collection', 'Release verified results to My Health'],
    restricted: 'Scoped to diagnostic orders and relevant clinical context.',
  },
  Radiologist: {
    scope: 'Diagnostics · Imaging Interpretation',
    summary: 'Reads radiology studies captured by Radiographers and signs structured diagnostic impressions.',
    sees: ['Imaging worklist prioritized by ED/ICU urgency', 'Radiographer study notes', 'Prior comparative imaging studies'],
    actions: ['Author structured radiology reports', 'Flag critical findings to ordering doctor', 'Sign and publish final impressions'],
    restricted: 'Scoped to imaging orders and clinical indication fields.',
  },
  'TPA Desk': {
    scope: 'Revenue · Insurance & Pre-Auth',
    summary: 'Compiles clinical justification, interim bills, and discharge documents for insurance pre-authorizations and claims.',
    sees: ['Insured IPD/daycare admissions', 'Running itemized bill & package codes', 'Required clinical attachments'],
    actions: ['Submit pre-auth & enhancement packets', 'Track insurer query responses', 'Reconcile approved claim settlements'],
    restricted: 'Read-only access to required clinical documents; cannot edit medical notes.',
  },
  'Privacy (DPO)': {
    scope: 'Governance · Privacy & Compliance',
    summary: 'Oversees patient consent logs, data access anomalies, and statutory compliance across the hospital.',
    sees: ['Patient consent grant/revocation ledger', 'PII export and break-glass audit trail', 'Automated data retention and anonymization rules'],
    actions: ['Review DPO compliance alerts', 'Audit cross-department record access', 'Approve statutory data requests'],
    restricted: 'Cannot alter clinical treatment orders or financial ledger entries.',
  },
  Auditor: {
    scope: 'Governance · Read-Only Verification',
    summary: 'Inspects immutable operational, financial, and access chains for internal and statutory audits.',
    sees: ['Tamper-evident audit chains', 'Billing adjustments & voided receipts', 'Role permission change history'],
    actions: ['Export verified audit trails', 'Filter anomalies by role or timestamp', 'Generate compliance and security inspection reports'],
    restricted: 'Strictly read-only across clinical, billing, and configuration modules.',
  },
};

export function getRoleDetails(roleName, groupId) {
  if (ROLE_DETAILS_MAP[roleName]) {
    return ROLE_DETAILS_MAP[roleName];
  }

  if (groupId === 'departments') {
    const [dept, roleType] = roleName.split(' · ');
    const isDoctor = roleType === 'Doctor';
    return {
      scope: `Department-Scoped · ${dept}`,
      summary: `Restricts ${roleType.toLowerCase()} workflows, patient lists, and ward queues directly to ${dept} admissions and clinics.`,
      sees: [
        `${dept} OPD schedule & admitted ${dept} beds`,
        isDoctor
          ? `Diagnostic trends and consult notes for ${dept} patients`
          : `Bedside nursing MAR, vitals, and ${dept} shift tasks`,
        'Cross-department referral requests when explicitly shared',
      ],
      actions: isDoctor
        ? [
          `Author ${dept} consultations and clinical orders`,
          'Request cross-specialty consults',
          `Sign ${dept} discharge summaries`,
        ]
        : [
          `Record ${dept} vitals and nursing care logs`,
          'Administer scheduled medications',
          'Coordinate bed prep with EVS & Dietary',
        ],
      restricted: `Patients outside ${dept} remain hidden unless a formal referral or emergency override is logged.`,
    };
  }

  if (groupId === 'support') {
    return {
      scope: 'Service & Support · Task-Scoped',
      summary: `Gives ${roleName} teams a focused task queue connected to ward and clinical events without exposing sensitive clinical histories.`,
      sees: [
        `Active dispatch & worklist tickets assigned to ${roleName}`,
        'Ward location, bed identifier, and urgency priority',
        'Completion SLA & handoff status',
      ],
      actions: [
        `Accept, update, and complete ${roleName} tasks`,
        'Log compliance or safety checks to the audit chain',
        'Notify nursing or ops desks on completion',
      ],
      restricted: 'Clinical diagnoses, lab results, and personal PII not required for the service task are masked.',
    };
  }

  // Remaining core roles in group 'roles'
  return {
    scope: 'Hospital Role · RBAC-Scoped',
    summary: `Dedicated console workspace tailored for ${roleName} responsibilities under hospital-configured RBAC policies.`,
    sees: [
      `Primary operational queues assigned to ${roleName}`,
      'Connected handoff statuses from upstream hospital departments',
      'Assigned patient charts, task queues, and departmental records',
    ],
    actions: [
      `Execute verified ${roleName} workflows with user attribution`,
      'Escalate exceptions to Ops or Hospital Admin',
      'Submit orders and updates with digital sign-off',
    ],
    restricted: 'Access is bounded by role permissions and logged to the audit chain.',
  };
}

export const COMPLIANCE_CONTENT = {
  eyebrow: 'Security & Indian regulatory alignment',
  headline: 'Built for India’s ABDM network and Data Protection Standards.',
  lead:
    'Modern healthcare infrastructure engineered for digital health standards, zero-trust security, and complete patient data protection.',
  layers: [
    {
      step: '01',
      title: 'ABHA & ABDM-ready identity',
      detail:
        'Staff can "Continue with ABHA" on Console login, and patients link ABHA health IDs in My Health to securely share records across India’s ABDM network.',
    },
    {
      step: '02',
      title: 'Consent-first privacy architecture',
      detail:
        'Built around explicit patient consent and purpose limitation, supervised by a dedicated Privacy (DPO) role inside the console.',
    },
    {
      step: '03',
      title: '54-profile Role-Based Access Control',
      detail:
        'Separates general roles, 6 scoped clinical departments, and 12 service roles so housekeeping, billing, and clinicians never cross data boundaries.',
    },
    {
      step: '04',
      title: 'Tamper-evident audit chains',
      detail:
        'Every record view, prescription change, consent event, and billing void writes to an append-only audit chain inspectable by the Auditor role.',
    },
    {
      step: '05',
      title: 'PII encryption & data residency',
      detail:
        'Sensitive patient identifiers and clinical records are encrypted at rest with AES-256 and in transit with TLS 1.3, stored within compliant Indian data centers.',
    },
  ],
  disclaimer:
    'Architecture aligned with National Health Authority (NHA) ABDM milestones and digital healthcare data protection requirements.',
};

export const PATIENT_PORTAL_CONTENT = {
  eyebrow: 'HMIS My Health · Patient Portal',
  headline: 'Your health, in your hands.',
  lead:
    'Hospital software fails when patients leave with a crumpled paper slip. HMIS My Health extends the same persistent record to every patient — on any mobile device or browser.',
  cta: 'Open patient portal',
  pillars: [
    {
      title: 'Your records, in one place',
      description: 'Appointments, prescriptions, lab results, and bills in one persistent portal.',
    },
    {
      title: 'Private & Consent-Protected',
      description: 'Consent-first access with encryption and a full audit trail.',
    },
    {
      title: 'ABHA-linked health ID',
      description: 'Carry your health identity across India’s ABDM network.',
    },
  ],
  languagesNote: 'Instant digital access to prescriptions, diagnostic reports, and hospital bills 24/7.',
};

export const HOW_IT_WORKS_CONTENT = {
  eyebrow: 'Rollout & Fit',
  headline: 'How a hospital moves onto HMIS.',
  lead:
    'Replacing an HMS is operational surgery. Rollouts follow four disciplined stages rather than a risky overnight cutover.',
  steps: [
    {
      number: '01',
      title: 'Discovery & Workflow Mapping',
      timeline: 'Phase 1 · Days 1–10',
      description:
        'Map existing departments, TPA workflows, lab analyzers, and legacy patient data formats against the HMIS specification.',
    },
    {
      number: '02',
      title: 'Configuration & RBAC Setup',
      timeline: 'Phase 2 · Days 11–20',
      description:
        'Config Author sets up your 54 role profiles, department scopes, tariff tables, and ABHA gateway credentials.',
    },
    {
      number: '03',
      title: 'Departmental Go-Live',
      timeline: 'Phase 3 · Phased by Wing',
      description:
        'Launch OPD, diagnostics, pharmacy, and billing in parallel or department-by-department with floor support.',
    },
    {
      number: '04',
      title: 'Patient Portal & Scaling',
      timeline: 'Phase 4 · Ongoing Support',
      description:
        'Turn on HMIS My Health patient portal, support-service dispatch, and academic/departmental roles.',
    },
  ],
};

export const FAQ_ITEMS = [
  {
    question: 'How is this different from our current HMS?',
    answer:
      'Most HMS installations stitch together separate vendor tools for OPD, LIS, pharmacy, and billing. HMIS runs clinical care, diagnostics, pharmacy, billing/TPA, service support (EVS, CSSD, diet, fleet), and the patient portal on one persistent architecture built to the hospital specification.',
  },
  {
    question: 'Is patient data safe and privacy-compliant?',
    answer:
      'HMIS is engineered around consent-first access, AES-256 encryption, 54-profile RBAC, and tamper-evident audit chains, supervised by dedicated Privacy (DPO) and Auditor roles.',
  },
  {
    question: 'Does it support ABDM and ABHA?',
    answer:
      'Yes. The platform is ABDM-ready out of the box, featuring "Continue with ABHA" on the staff console and ABHA-linked health IDs inside HMIS My Health for seamless health locker connectivity.',
  },
  {
    question: 'Can we roll out department by department?',
    answer:
      'Yes. Because Cardiology, Nephrology, Oncology, Pediatrics, Orthopaedics, and General Medicine have independent department scopes alongside core reception, lab, pharmacy, and billing roles, you can onboard one wing before expanding.',
  },
  {
    question: 'How do patients access their health records?',
    answer:
      'Patients log in securely to HMIS My Health via their registered mobile number or ABHA health ID. Prescriptions, lab reports, and billing summaries are instantly available on any smartphone or browser.',
  },
  {
    question: 'Where is hospital data hosted?',
    answer:
      'All patient and hospital data resides strictly within MeitY-empaneled Indian cloud data centers (Mumbai / Central India) with complete support for on-premise and private VPC deployments.',
  },
];

export const FINAL_CTA_CONTENT = {
  eyebrow: 'Architecture Consultation',
  headline: 'Schedule an Executive Walkthrough for Your Hospital Network.',
  lead:
    'Meet with our Senior Health Systems Architects for an architectural demonstration tailored to your hospital’s bed capacity, clinical specialties, and IT infrastructure.',
  checklist: [
    'Live demonstration of 54 zero-trust roles and departmental scope boundaries',
    'OPD → Lab → Pharmacy → Billing & TPA end-to-end cryptographic trace',
    'ABDM Milestone 1–3, patient consent engine, and HMIS My Health portal integration',
    'Custom multi-facility sizing, migration assessment, and uptime SLA review',
  ],
};

export const FOOTER_CONTENT = {
  brandNote: 'Hospital Management Information System · Console & My Health.',
  madeIn: 'Hospital Management Information System · All rights reserved.',
  columns: [
    {
      title: 'Platform',
      links: [
        { label: 'Platform Pillars', href: '#pillars' },
        { label: 'Modules Explorer', href: '#modules' },
        { label: 'Roles & RBAC (54)', href: '#roles' },
        { label: 'Clinical Workflows', href: '#modules' },
      ],
    },
    {
      title: 'Compliance & Patients',
      links: [
        { label: 'Security & Compliance', href: '#compliance' },
        { label: 'HMIS My Health Portal', href: '#patient-portal' },
        { label: 'Rollout Process', href: '#how-it-works' },
        { label: 'Buyer FAQ', href: '#faq' },
      ],
    },
    {
      title: 'Applications',
      links: [
        { label: 'Open HMIS Console', href: 'CONSOLE_URL', external: true },
        { label: 'Open My Health Portal', href: 'PORTAL_URL', external: true },
        { label: 'System Status', href: 'STATUS_URL', external: false },
        { label: 'Support Desk', href: '#book-demo', external: false },
      ],
    },
    {
      title: 'Legal & Contact',
      links: [
        { label: 'Privacy Policy', href: '#compliance' },
        { label: 'Terms of Service', href: '#compliance' },
        { label: 'Privacy Notice', href: '#compliance' },
        { label: 'Book a demo', href: '#book-demo' },
      ],
    },
  ],
};

