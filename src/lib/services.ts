export type Service = {
  slug: string;
  name: string;
  telugu: string;
  summary: string;
  summaryTe: string;
  documents: string[];
  documentsTe: string[];
  steps: string[];
  stepsTe: string[];
};

// Sample service catalogue shown on the site and given to Budugu as its only knowledge.
export const services: Service[] = [
  {
    slug: "income-certificate",
    name: "Income Certificate",
    telugu: "ఆదాయ ధృవీకరణ పత్రం",
    summary: "Help preparing and submitting an application for an income certificate.",
    summaryTe: "ఆదాయ ధృవీకరణ పత్రం దరఖాస్తు సిద్ధం చేసి దాఖలు చేయడంలో సహాయం.",
    documents: ["Aadhaar card", "Ration card", "Passport-size photo", "Self-declaration of income"],
    documentsTe: ["ఆధార్ కార్డు", "రేషన్ కార్డు", "పాస్‌పోర్ట్ సైజు ఫోటో", "ఆదాయంపై స్వీయ ప్రకటన"],
    steps: ["Choose the service on JanaSeva", "Fill in your details", "Upload documents", "Visit the help desk to submit"],
    stepsTe: ["జనసేవలో సేవ ఎంచుకోండి", "మీ వివరాలు నింపండి", "పత్రాలు అప్‌లోడ్ చేయండి", "దాఖలు చేయడానికి హెల్ప్ డెస్క్‌కు వెళ్లండి"],
  },
  {
    slug: "caste-certificate",
    name: "Caste Certificate",
    telugu: "కుల ధృవీకరణ పత్రం",
    summary: "Guidance to collect documents and apply for a caste certificate.",
    summaryTe: "కుల ధృవీకరణ పత్రానికి పత్రాలు సేకరించి దరఖాస్తు చేయడంలో మార్గదర్శనం.",
    documents: ["Aadhaar card", "School records", "Parent's caste certificate (if any)"],
    documentsTe: ["ఆధార్ కార్డు", "పాఠశాల రికార్డులు", "తల్లిదండ్రుల కుల ధృవీకరణ పత్రం (ఉంటే)"],
    steps: ["Check the document list", "Fill the form with our volunteer", "Submit at the help desk"],
    stepsTe: ["పత్రాల జాబితా చూడండి", "మా స్వచ్ఛంద సేవకుడితో ఫారం నింపండి", "హెల్ప్ డెస్క్‌లో దాఖలు చేయండి"],
  },
  {
    slug: "pension-help",
    name: "Pension Application Help",
    telugu: "పెన్షన్ దరఖాస్తు సహాయం",
    summary: "Support for elders and eligible people to understand and fill pension applications.",
    summaryTe: "పెన్షన్ దరఖాస్తులను అర్థం చేసుకోవడంలోనూ నింపడంలోనూ వృద్ధులకు, అర్హులకు సాయం.",
    documents: ["Aadhaar card", "Age proof", "Bank passbook"],
    documentsTe: ["ఆధార్ కార్డు", "వయో రుజువు", "బ్యాంక్ పాస్‌బుక్"],
    steps: ["Talk to a JanaSeva volunteer", "Verify eligibility on the official portal", "Submit the application"],
    stepsTe: ["జనసేవ స్వచ్ఛంద సేవకుడితో మాట్లాడండి", "అధికారిక పోర్టల్‌లో అర్హత సరిచూడండి", "దరఖాస్తు దాఖలు చేయండి"],
  },
  {
    slug: "aadhaar-update",
    name: "Aadhaar Update Guidance",
    telugu: "ఆధార్ అప్‌డేట్ మార్గదర్శనం",
    summary: "Explains how to update name, address or mobile number in Aadhaar at an enrolment centre.",
    summaryTe: "ఎన్‌రోల్‌మెంట్ కేంద్రంలో ఆధార్‌లో పేరు, చిరునామా లేదా మొబైల్ నంబర్ ఎలా మార్చాలో వివరిస్తుంది.",
    documents: ["Current Aadhaar", "Proof of the new detail (address proof, etc.)"],
    documentsTe: ["ప్రస్తుత ఆధార్", "కొత్త వివరాలకు రుజువు (చిరునామా రుజువు మొదలైనవి)"],
    steps: ["Book a slot at an Aadhaar centre", "Carry original documents", "Collect the update request slip"],
    stepsTe: ["ఆధార్ కేంద్రంలో స్లాట్ బుక్ చేయండి", "అసలు పత్రాలు తీసుకెళ్లండి", "అప్‌డేట్ అభ్యర్థన స్లిప్ తీసుకోండి"],
  },
  {
    slug: "form-filling",
    name: "Form Filling Assistance",
    telugu: "ఫారం నింపడంలో సహాయం",
    summary: "Our volunteers help you read and fill any government form in Telugu or English.",
    summaryTe: "ఏ ప్రభుత్వ ఫారమైనా తెలుగు లేదా ఇంగ్లీషులో చదివి నింపడంలో మా స్వచ్ఛంద సేవకులు సాయం చేస్తారు.",
    documents: ["The form", "Any ID documents the form asks for"],
    documentsTe: ["ఫారం", "ఫారం అడిగే గుర్తింపు పత్రాలు"],
    steps: ["Bring the form to the help desk", "A volunteer fills it with you", "Review and sign"],
    stepsTe: ["ఫారంతో హెల్ప్ డెస్క్‌కు రండి", "స్వచ్ఛంద సేవకుడు మీతో కలిసి నింపుతారు", "సమీక్షించి సంతకం చేయండి"],
  },
];

export const servicesKnowledge = services
  .map(
    (s) =>
      `- ${s.name} (${s.telugu}): ${s.summary} Documents: ${s.documents.join(", ")}. Steps: ${s.steps.join(" → ")}.`,
  )
  .join("\n");
