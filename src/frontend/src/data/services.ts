export interface Service {
  id: string;
  title: string;
  category: string;
  description: string;
  shortDesc: string;
  icon: string;
  steps: string[];
  documents: string[];
  turnaround: string;
  portal: string;
  portalUrl: string;
}

export const services: Service[] = [
  {
    id: "aadhaar-new",
    title: "New Aadhaar Enrollment",
    category: "Aadhaar",
    description:
      "Enroll for your Aadhaar card for the first time. Aadhaar is a 12-digit unique identification number issued by UIDAI to residents of India.",
    shortDesc: "Get your 12-digit unique Aadhaar identity number from UIDAI.",
    icon: "🪪",
    steps: [
      "Locate nearest Aadhaar Enrollment Centre",
      "Fill the enrollment form with personal details",
      "Submit biometric data (fingerprints + iris scan)",
      "Collect acknowledgement slip with EID",
      "Download e-Aadhaar or receive physical card by post",
    ],
    documents: [
      "Proof of Identity (Passport/Voter ID/PAN)",
      "Proof of Address (Utility Bill/Bank Statement)",
      "Date of Birth Proof (Birth Certificate)",
    ],
    turnaround: "90 days",
    portal: "UIDAI Portal",
    portalUrl: "https://uidai.gov.in",
  },
  {
    id: "aadhaar-update",
    title: "Aadhaar Update / Correction",
    category: "Aadhaar",
    description:
      "Update your name, address, date of birth, mobile number, or other details in your existing Aadhaar record online or at enrollment centres.",
    shortDesc: "Update your name, address, or other details in Aadhaar.",
    icon: "✏️",
    steps: [
      "Login to UIDAI self-service portal",
      "Select fields to update",
      "Upload supporting documents",
      "Submit update request",
      "Track update request status",
    ],
    documents: [
      "Current Aadhaar",
      "Supporting document for the field being updated",
    ],
    turnaround: "30 days",
    portal: "SSUP Portal",
    portalUrl: "https://ssup.uidai.gov.in",
  },
  {
    id: "pan-new",
    title: "New PAN Card Application",
    category: "PAN",
    description:
      "Apply for a new Permanent Account Number (PAN) card issued by the Income Tax Department. PAN is mandatory for financial transactions above ₹50,000.",
    shortDesc: "Apply for your Permanent Account Number from Income Tax Dept.",
    icon: "💳",
    steps: [
      "Fill Form 49A (Indian citizens) or 49AA (Foreign citizens)",
      "Submit identity, address, and DOB proofs",
      "Submit application online or at TIN-FC",
      "Receive PAN card by post within 15 days",
    ],
    documents: [
      "Proof of Identity",
      "Proof of Address",
      "Proof of Date of Birth",
      "Passport-size photograph",
    ],
    turnaround: "15 working days",
    portal: "NSDL PAN Portal",
    portalUrl: "https://www.onlineservices.nsdl.com",
  },
  {
    id: "pan-correction",
    title: "PAN Card Correction / Reprint",
    category: "PAN",
    description:
      "Request correction of incorrect details on your PAN card or apply for a reprint of a lost or damaged PAN card.",
    shortDesc:
      "Correct your PAN details or get a duplicate PAN card reprinted.",
    icon: "🔄",
    steps: [
      "Fill correction/reprint form online",
      "Mention existing PAN number",
      "Upload corrected documents if updating details",
      "Submit application",
      "Receive updated/duplicate PAN by post",
    ],
    documents: [
      "Existing PAN card",
      "Updated supporting documents (if correcting details)",
    ],
    turnaround: "15 working days",
    portal: "NSDL PAN Portal",
    portalUrl: "https://www.onlineservices.nsdl.com",
  },
  {
    id: "voter-id",
    title: "Voter ID Card (EPIC)",
    category: "Voter ID",
    description:
      "Apply for a new Voter ID (Electoral Photo Identity Card) or update existing voter registration details through the National Voter's Service Portal.",
    shortDesc: "Register as voter or get your Voter ID / EPIC card.",
    icon: "🗳️",
    steps: [
      "Visit National Voter's Service Portal",
      "Fill Form 6 for new registration",
      "Submit identity and address proofs",
      "Verification by Booth Level Officer",
      "Download e-EPIC or receive card by post",
    ],
    documents: [
      "Age proof (DOB certificate/Aadhaar/10th marksheet)",
      "Address proof",
      "Passport-size photograph",
    ],
    turnaround: "30 days",
    portal: "NVSP",
    portalUrl: "https://www.nvsp.in",
  },
  {
    id: "passport-new",
    title: "New Passport Application",
    category: "Passport",
    description:
      "Apply for an Indian passport — the primary travel document issued by the Ministry of External Affairs through Passport Seva Kendras.",
    shortDesc: "Apply for your Indian passport through Passport Seva.",
    icon: "📗",
    steps: [
      "Register on Passport Seva portal",
      "Fill online application form",
      "Book appointment at Passport Seva Kendra",
      "Visit PSK with original documents",
      "Police verification and passport dispatch",
    ],
    documents: [
      "Aadhaar card",
      "Birth certificate or 10th marksheet",
      "Address proof",
      "Passport-size photographs",
    ],
    turnaround: "30 days (normal) / 3 days (Tatkaal)",
    portal: "Passport Seva",
    portalUrl: "https://www.passportindia.gov.in",
  },
  {
    id: "driving-licence",
    title: "Driving Licence",
    category: "Driving Licence",
    description:
      "Apply for a learner's licence or permanent driving licence through the Parivahan Sewa portal of the Ministry of Road Transport.",
    shortDesc: "Apply for learner's or permanent driving licence online.",
    icon: "🚗",
    steps: [
      "Apply for Learner's Licence online on Parivahan portal",
      "Pass computer-based LL test at RTO",
      "Wait 30 days after LL",
      "Apply for Permanent Licence with driving test appointment",
      "Pass practical driving test at RTO",
    ],
    documents: [
      "Age proof",
      "Address proof",
      "Medical certificate (Form 1A for heavy vehicles)",
      "Passport-size photographs",
    ],
    turnaround: "7–30 days",
    portal: "Parivahan Sewa",
    portalUrl: "https://parivahan.gov.in",
  },
  {
    id: "birth-certificate",
    title: "Birth Certificate",
    category: "Certificates",
    description:
      "Obtain an official birth certificate issued by the municipal body or Gram Panchayat. Required for school admissions, passports, and other official purposes.",
    shortDesc: "Get official birth certificate from municipal corporation.",
    icon: "👶",
    steps: [
      "Apply online on municipal portal or visit registrar office",
      "Submit hospital birth record or affidavit",
      "Verification by registrar",
      "Receive certificate",
    ],
    documents: [
      "Hospital discharge summary or birth record",
      "Parents' identity proof",
      "Address proof",
    ],
    turnaround: "7–14 days",
    portal: "CRS India",
    portalUrl: "https://crsorgi.gov.in",
  },
  {
    id: "income-certificate",
    title: "Income Certificate",
    category: "Certificates",
    description:
      "Obtain an income certificate issued by the Tehsildar/Revenue Officer. Required for EWS reservations, scholarships, and government scheme benefits.",
    shortDesc:
      "Get income certificate for reservations and government schemes.",
    icon: "📄",
    steps: [
      "Apply online on state's e-district portal",
      "Submit income proof and salary slips",
      "Verification by revenue department",
      "Receive digitally signed certificate",
    ],
    documents: [
      "Salary slips / IT returns",
      "Aadhaar card",
      "Ration card",
      "Address proof",
    ],
    turnaround: "7–15 days",
    portal: "State e-District Portal",
    portalUrl: "https://edistrict.gov.in",
  },
  {
    id: "caste-certificate",
    title: "Caste / Community Certificate",
    category: "Certificates",
    description:
      "Obtain SC/ST/OBC caste certificate issued by the Tehsildar for educational reservations, government jobs, and scheme benefits.",
    shortDesc: "Get SC/ST/OBC certificate for reservations and benefits.",
    icon: "📜",
    steps: [
      "Apply on state e-district portal",
      "Submit caste proof and family documents",
      "Field enquiry by Revenue Inspector",
      "Approval and issuance by Tehsildar",
    ],
    documents: [
      "Aadhaar card",
      "Father's caste certificate or ration card",
      "Address proof",
      "School leaving certificate",
    ],
    turnaround: "15–30 days",
    portal: "State e-District Portal",
    portalUrl: "https://edistrict.gov.in",
  },
  {
    id: "ration-card",
    title: "Ration Card",
    category: "Ration Card",
    description:
      "Apply for a new ration card or make corrections to an existing ration card through the Public Distribution System portal of your state.",
    shortDesc: "Apply for or update your ration card through PDS portal.",
    icon: "🏠",
    steps: [
      "Apply on state PDS portal",
      "Submit household and income documents",
      "Verification by Supply Officer",
      "Receive ration card",
    ],
    documents: [
      "Aadhaar of all family members",
      "Income proof",
      "Address proof",
      "Old ration card (for corrections)",
    ],
    turnaround: "30 days",
    portal: "State PDS Portal",
    portalUrl: "https://nfsa.gov.in",
  },
  {
    id: "epf-withdrawal",
    title: "EPF / PF Withdrawal",
    category: "Finance",
    description:
      "Apply for partial or full withdrawal from your Employee Provident Fund (EPF) account managed by EPFO for retirement, medical, education, or home purchase.",
    shortDesc: "Withdraw from your EPF / PF account online through EPFO.",
    icon: "💰",
    steps: [
      "Activate UAN (Universal Account Number)",
      "Link Aadhaar and bank account to UAN",
      "Login to EPFO Member Portal",
      "Submit online claim form",
      "Amount credited to bank within 3–7 days",
    ],
    documents: [
      "UAN",
      "Aadhaar-linked mobile number",
      "Cancelled cheque or bank passbook",
    ],
    turnaround: "3–7 working days",
    portal: "EPFO Member Portal",
    portalUrl: "https://unifiedportal-mem.epfindia.gov.in",
  },
];

export const categories = [...new Set(services.map((s) => s.category))];
