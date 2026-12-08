import { moreSchemes } from "./schemes-more";
export type Scheme = {
  name: string;
  telugu?: string;
  level: "state" | "central";
  category: string;
  categoryTe: string;
  benefit: string;
  benefitTe: string;
  who: string;
  whoTe: string;
  url: string;
};

// Researched Dec 2026 from official portals and public summaries; amounts and rules change, always confirm on the official site.
const baseSchemes: Scheme[] = [
  {
    level: "state", name: "NTR Bharosa Pension", telugu: "ఎన్టీఆర్ భరోసా పెన్షన్", category: "Pension", categoryTe: "పెన్షన్",
    benefit: "₹4,000/month (elderly, widows, weavers, fishermen, single women and others); ₹6,000 for disabled; ₹10,000–₹15,000 for fully disabled and serious chronic illness.",
    benefitTe: "నెలకు ₹4,000 (వృద్ధులు, విధవలు, నేతకాళ్లు, చేపల వేటగాళ్లు, ఏకైక మహిళలు ఇతరులు); వైకల్యం ఉన్నవారికి ₹6,000; పూర్తి వైకల్యం, తీవ్రమైన దీర్ఘకాలిక వ్యాధులకు ₹10,000–₹15,000.",
    who: "BPL families with a white ration card; age and category rules apply (e.g. old age 60+).",
    whoTe: "తెలుపు రేషన్ కార్డు ఉన్న BPL కుటుంబాలు; వయో, విభాగ నిబంధనలు వర్తిస్తాయి (ఉదా: వృద్ధాప్యం 60+).",
    url: "https://sspensions.ap.gov.in",
  },
  {
    level: "state", name: "Talliki Vandanam", telugu: "తల్లికి వందనం", category: "Education", categoryTe: "విద్య",
    benefit: "₹15,000 a year per school-going child (Classes 1–12), paid to the mother or guardian.",
    benefitTe: "చదువుకునే పిల్లలకు (తరగతులు 1–12) ఒక్కరికి ఏటా ₹15,000, తల్లి లేదా సంరక్షకునికి చెల్లిస్తారు.",
    who: "Families meeting income rules; child needs 75% attendance.",
    whoTe: "ఆదాయ నిబంధనలు పాటించే కుటుంబాలు; పిల్లలకు 75% హాజరు తప్పనిసరి.",
    url: "https://gsws-nbm.ap.gov.in",
  },
  {
    level: "state", name: "Annadata Sukhibhava", telugu: "అన్నదాత సుఖీభవ", category: "Farmers", categoryTe: "రైతులు",
    benefit: "₹20,000 a year per farmer family (₹14,000 state + ₹6,000 PM-KISAN), in instalments.",
    benefitTe: "రైతు కుటుంబానికి ఏటా ₹20,000 (రాష్ట్రం ₹14,000 + PM-KISAN ₹6,000), వాయిదాల్లో.",
    who: "Eligible farmer families in Andhra Pradesh.",
    whoTe: "ఆంధ్రప్రదేశ్‌లోని అర్హ రైతు కుటుంబాలు.",
    url: "https://annadathasukhibhava.ap.gov.in",
  },
  {
    level: "state", name: "Stree Shakti (Free bus for women)", telugu: "స్త్రీ శక్తి", category: "Women", categoryTe: "మహిళలు",
    benefit: "Free travel on selected APSRTC bus services within the state.",
    benefitTe: "రాష్ట్రంలోని ఎంపిక చేసిన APSRTC బస్సు సేవల్లో ఉచిత ప్రయాణం.",
    who: "Women and transgender persons who live in Andhra Pradesh.",
    whoTe: "ఆంధ్రప్రదేశ్‌లో నివసించే మహిళలు, తృతీయ లింగులు.",
    url: "https://apsrtc.ap.gov.in",
  },
  {
    level: "state", name: "Deepam 2.0 (Free LPG)", telugu: "దీపం 2.0", category: "Household", categoryTe: "గృహం",
    benefit: "3 free LPG cylinders a year.",
    benefitTe: "ఏటా 3 ఉచిత LPG సిలిండర్లు.",
    who: "Eligible families with an LPG connection and white ration card.",
    whoTe: "LPG కనెక్షన్, తెలుపు రేషన్ కార్డు ఉన్న అర్హ కుటుంబాలు.",
    url: "https://epds2.ap.gov.in",
  },
  {
    level: "state", name: "NTR Vaidya Seva", telugu: "ఎన్టీఆర్ వైద్య సేవ", category: "Health", categoryTe: "ఆరోగ్యం",
    benefit: "Cashless treatment at network hospitals, linked with Ayushman Bharat.",
    benefitTe: "నెట్‌వర్క్ ఆసుపత్రుల్లో నగదు రహిత చికిత్స, ఆయుష్మాన్ భారత్‌తో అనుసంధానం.",
    who: "Eligible families in Andhra Pradesh.",
    whoTe: "ఆంధ్రప్రదేశ్‌లోని అర్హ కుటుంబాలు.",
    url: "https://drntrvaidyaseva.ap.gov.in",
  },
  {
    level: "state", name: "Matsyakara Sevalo", telugu: "మత్స్యకార సేవలో", category: "Livelihood", categoryTe: "జీవనోపాధి",
    benefit: "₹20,000 a year during the sea-fishing ban period.",
    benefitTe: "సముద్ర చేపల వేత నిషేధ కాలంలో ఏటా ₹20,000.",
    who: "Registered fisher families.",
    whoTe: "నమోదైన చేపల వేట కుటుంబాలు.",
    url: "https://fisheries.ap.gov.in",
  },
  {
    level: "state", name: "Auto Drivers Sevalo", telugu: "ఆటో డ్రైవర్ల సేవలో", category: "Livelihood", categoryTe: "జీవనోపాధి",
    benefit: "₹15,000 a year financial assistance.",
    benefitTe: "ఏటా ₹15,000 ఆర్థిక సాయం.",
    who: "Auto, taxi and maxi-cab owner-drivers.",
    whoTe: "ఆటో, టాక్సీ, మ్యాక్సీక్యాబ్ యజమాని-డ్రైవర్లు.",
    url: "https://gsws-nbm.ap.gov.in",
  },
  {
    level: "central", name: "PM-KISAN", telugu: "ప్రధాన మంత్రి కిసాన్ సమ్మాన్ నిధి", category: "Farmers", categoryTe: "రైతులు",
    benefit: "₹6,000 a year in three instalments of ₹2,000.",
    benefitTe: "ఏటా ₹6,000, ₹2,000 చొప్పున మూడు వాయిదాల్లో.",
    who: "Land-holding farmer families (income-tax payers and some others excluded).",
    whoTe: "భూమి కలిగిన రైతు కుటుంబాలు (ఆదాయపన్ను చెల్లింపుదారులు, మరికొందరు మినహా).",
    url: "https://pmkisan.gov.in",
  },
  {
    level: "central", name: "Ayushman Bharat PM-JAY", telugu: "ఆయుష్మాన్ భారత్ ప్రధాన్ మంత్రీ జన్ ఆరోగ్య యోజన", category: "Health", categoryTe: "ఆరోగ్యం",
    benefit: "Health cover up to ₹5 lakh per family per year for hospital treatment.",
    benefitTe: "ఆసుపత్రి చికిత్సకు కుటుంబానికి ఏటా ₹5 లక్షల వరకు ఆరోగ్య సరకు.",
    who: "Eligible poor and vulnerable families; also all citizens 70+.",
    whoTe: "అర్హ దరిద్ర, సంరక్షణ అవసరమైన కుటుంబాలు; 70+ అయిన పౌరులందరూ.",
    url: "https://pmjay.gov.in",
  },
  {
    level: "central", name: "Pradhan Mantri Awas Yojana", telugu: "ప్రధాన్ మంత్రీ ఆవాస్ యోజన", category: "Housing", categoryTe: "ఇళ్లు",
    benefit: "Financial help to build or buy a pucca house (Urban and Gramin versions).",
    benefitTe: "పక్క ఇల్లు కట్టుకోవడానికి లేదా కొనడానికి ఆర్థిక సాయం (అర్బన్, గ్రామీణ రూపాలు).",
    who: "Families without a pucca house who meet income rules.",
    whoTe: "పక్క ఇల్లు లేని, ఆదాయ నిబంధనలు పాటించే కుటుంబాలు.",
    url: "https://pmay-urban.gov.in",
  },
  {
    level: "central", name: "PM Ujjwala Yojana", telugu: "ప్రధాన్ మంత్రీ ఉజ్వల యోజన", category: "Household", categoryTe: "గృహం",
    benefit: "Free LPG connection for women from poor households.",
    benefitTe: "పేద ఇళ్లలోని మహిళలకు ఉచిత LPG కనెక్షన్.",
    who: "Adult women of poor households without an LPG connection.",
    whoTe: "LPG కనెక్షన్ లేని పేద ఇళ్లలోని ప్రౌఢ మహిళలు.",
    url: "https://pmuy.gov.in",
  },
  {
    level: "central", name: "PM Jan Dhan Yojana", telugu: "ప్రధాన్ మంత్రీ జన్ ధన్ యోజన", category: "Banking", categoryTe: "బ్యాంకింగ్",
    benefit: "Zero-balance bank account with RuPay card and accident insurance.",
    benefitTe: "సున్నా బ్యాలెన్స్ బ్యాంక్ ఖాతా, రూపే కార్డు, ప్రమాద బీమా.",
    who: "Any Indian citizen without a bank account.",
    whoTe: "బ్యాంక్ ఖాతా లేని ఏ భారత పౌరుడైనా.",
    url: "https://pmjdy.gov.in",
  },
  {
    level: "central", name: "PM Jeevan Jyoti & Suraksha Bima", telugu: "ప్రధాన్ మంత్రీ జీవన్ జ్యోతి, సురక్షా బీమా యోజనలు", category: "Insurance", categoryTe: "బీమా",
    benefit: "Low-cost life cover (₹2 lakh) and accident cover (₹2 lakh) through your bank.",
    benefitTe: "మీ బ్యాంక్ ద్వారా తక్కువ ధర జీవిత సరకు (₹2 లక్ష), ప్రమాద సరకు (₹2 లక్ష).",
    who: "Bank account holders, 18–50 (life) and 18–70 (accident).",
    whoTe: "బ్యాంక్ ఖాతాదారులు, 18–50 (జీవితం), 18–70 (ప్రమాదం).",
    url: "https://jansuraksha.gov.in",
  },
  {
    level: "central", name: "Atal Pension Yojana", telugu: "అటల్ పెన్షన్ యోజన", category: "Pension", categoryTe: "పెన్షన్",
    benefit: "Guaranteed pension of ₹1,000–₹5,000/month from age 60, based on contributions.",
    benefitTe: "చందాల ఆధారంగా 60 ఏళ్ల నుంచి నెలకు ₹1,000–₹5,000 ఖాత్రీయ పెన్షన్.",
    who: "Citizens aged 18–40 with a bank account (not income-tax payers).",
    whoTe: "బ్యాంక్ ఖాతా ఉన్న 18–40 ఏళ్ల పౌరులు (ఆదాయపన్ను చెల్లింపుదారులు కానీవారు).",
    url: "https://npscra.nsdl.co.in",
  },
  {
    level: "central", name: "Sukanya Samriddhi Yojana", telugu: "సుకన్యా సమృద్ధి యోజన", category: "Girls", categoryTe: "ఆడపిల్లలు",
    benefit: "High-interest savings account for a girl child's education and marriage.",
    benefitTe: "ఆడపిల్లల చదువు, వివాహాల కోసం అధిక వడ్డీ పొదుపు ఖాతా.",
    who: "Parents of a girl child under 10.",
    whoTe: "10 ఏళ్ల లోపు ఆడపిల్లల తల్లిదండ్రులు.",
    url: "https://www.indiapost.gov.in",
  },
  {
    level: "central", name: "PM Vishwakarma", telugu: "ప్రధాన్ మంత్రీ విశ్వకర్మ యోజన", category: "Livelihood", categoryTe: "జీవనోపాధి",
    benefit: "Skill training, toolkit help and collateral-free loans for artisans.",
    benefitTe: "కరగరలకు నైపుణ్య శిక్షణ, పనిముట్ల సాయం, తహకా రహిత రుణాలు.",
    who: "Traditional artisans and craftspeople in listed trades.",
    whoTe: "పేర్కొన్న వృత్తుల్లోని సాంప్రదాయ కరగరలు, శిల్పులు.",
    url: "https://pmvishwakarma.gov.in",
  },
  {
    level: "central", name: "PM Fasal Bima Yojana", telugu: "ప్రధాన మంత్రి ఫసల్ బీమా యోజన", category: "Farmers", categoryTe: "రైతులు",
    benefit: "Crop insurance against natural calamities, pests and disease at a low farmer premium.",
    benefitTe: "ప్రకృతి వైపరీత్యాలు, తెగుళ్లు, వ్యాధుల నుంచి తక్కువ ప్రీమియంతో పంట బీమా.",
    who: "Farmers growing notified crops in notified areas, including tenant farmers.",
    whoTe: "నోటిఫై చేసిన ప్రాంతాల్లో నోటిఫై చేసిన పంటలు పండించే రైతులు, కౌలు రైతులతో సహా.",
    url: "https://pmfby.gov.in",
  },
  {
    level: "central", name: "Kisan Credit Card", telugu: "కిసాన్ క్రెడిట్ కార్డు", category: "Farmers", categoryTe: "రైతులు",
    benefit: "Short-term crop loans at concessional interest through banks.",
    benefitTe: "బ్యాంకుల ద్వారా రాయితీ వడ్డీతో స్వల్పకాల పంట రుణాలు.",
    who: "Farmers, tenant farmers, fishers and animal-husbandry farmers.",
    whoTe: "రైతులు, కౌలు రైతులు, మత్స్యకారులు, పశుపోషకులు.",
    url: "https://pmkisan.gov.in",
  },
  {
    level: "central", name: "Soil Health Card", telugu: "సాయిల్ హెల్త్ కార్డు", category: "Farmers", categoryTe: "రైతులు",
    benefit: "Free soil testing with crop-wise fertiliser advice.",
    benefitTe: "ఉచిత మట్టి పరీక్ష, పంటవారీ ఎరువుల సలహా.",
    who: "All farmers.",
    whoTe: "రైతులందరూ.",
    url: "https://soilhealth.dac.gov.in",
  },
  {
    level: "central", name: "PM Mudra Yojana", telugu: "ప్రధాన మంత్రి ముద్ర యోజన", category: "Business", categoryTe: "వ్యాపారం",
    benefit: "Collateral-free loans for small non-farm businesses through banks.",
    benefitTe: "బ్యాంకుల ద్వారా చిన్న వ్యవసాయేతర వ్యాపారాలకు హామీ లేని రుణాలు.",
    who: "Small and micro business owners and new entrepreneurs.",
    whoTe: "చిన్న, సూక్ష్మ వ్యాపారులు, కొత్త వ్యాపారవేత్తలు.",
    url: "https://www.mudra.org.in",
  },
  {
    level: "central", name: "Stand-Up India", telugu: "స్టాండ్-అప్ ఇండియా", category: "Business", categoryTe: "వ్యాపారం",
    benefit: "Bank loans to start a new (greenfield) enterprise.",
    benefitTe: "కొత్త వ్యాపారం ప్రారంభించడానికి బ్యాంకు రుణాలు.",
    who: "SC/ST and women entrepreneurs.",
    whoTe: "SC/ST, మహిళా వ్యాపారవేత్తలు.",
    url: "https://www.standupmitra.in",
  },
  {
    level: "central", name: "PM SVANidhi", telugu: "ప్రధాన మంత్రి స్వనిధి", category: "Business", categoryTe: "వ్యాపారం",
    benefit: "Small working-capital loans for street vendors, with interest subsidy.",
    benefitTe: "వీధి వ్యాపారులకు వడ్డీ రాయితీతో చిన్న పెట్టుబడి రుణాలు.",
    who: "Street vendors in urban areas.",
    whoTe: "పట్టణ ప్రాంతాల్లోని వీధి వ్యాపారులు.",
    url: "https://pmsvanidhi.mohua.gov.in",
  },
  {
    level: "central", name: "PM Matru Vandana Yojana", telugu: "ప్రధాన మంత్రి మాతృ వందన యోజన", category: "Women", categoryTe: "మహిళలు",
    benefit: "Cash support to pregnant women and new mothers for nutrition.",
    benefitTe: "గర్భిణులు, బాలింతలకు పోషణ కోసం నగదు సాయం.",
    who: "Pregnant and lactating women, as per scheme rules.",
    whoTe: "పథకం నియమాల ప్రకారం గర్భిణులు, పాలిచ్చే తల్లులు.",
    url: "https://pmmvy.wcd.gov.in",
  },
  {
    level: "central", name: "National Scholarship Portal", telugu: "జాతీయ స్కాలర్‌షిప్ పోర్టల్", category: "Education", categoryTe: "విద్య",
    benefit: "One place to apply for central and state scholarships.",
    benefitTe: "కేంద్ర, రాష్ట్ర స్కాలర్‌షిప్‌లకు ఒకే చోట దరఖాస్తు.",
    who: "Students meeting each scholarship's rules.",
    whoTe: "ప్రతి స్కాలర్‌షిప్ నియమాలు పాటించే విద్యార్థులు.",
    url: "https://scholarships.gov.in",
  },
  {
    level: "central", name: "PM Kaushal Vikas Yojana", telugu: "ప్రధాన మంత్రి కౌశల్ వికాస్ యోజన", category: "Livelihood", categoryTe: "జీవనోపాధి",
    benefit: "Free skill training and certification for jobs.",
    benefitTe: "ఉద్యోగాల కోసం ఉచిత నైపుణ్య శిక్షణ, సర్టిఫికెట్.",
    who: "Youth looking for skill training.",
    whoTe: "నైపుణ్య శిక్షణ కోరే యువత.",
    url: "https://www.pmkvyofficial.org",
  },
  {
    level: "central", name: "PM Shram Yogi Maandhan", telugu: "ప్రధాన మంత్రి శ్రమ యోగి మాన్‌ధన్", category: "Pension", categoryTe: "పెన్షన్",
    benefit: "Voluntary pension scheme giving a monthly pension after 60.",
    benefitTe: "60 ఏళ్ల తర్వాత నెలవారీ పెన్షన్ ఇచ్చే స్వచ్ఛంద పథకం.",
    who: "Unorganised workers aged 18–40 with low monthly income.",
    whoTe: "తక్కువ నెల ఆదాయం ఉన్న 18–40 ఏళ్ల అసంఘటిత కార్మికులు.",
    url: "https://maandhan.in",
  },
  {
    level: "central", name: "PM Surya Ghar Muft Bijli Yojana", telugu: "ప్రధాన మంత్రి సూర్య ఘర్ ముఫ్త్ బిజిలీ యోజన", category: "Household", categoryTe: "గృహం",
    benefit: "Subsidy for rooftop solar panels on homes.",
    benefitTe: "ఇళ్లపై రూఫ్‌టాప్ సోలార్ ప్యానెళ్లకు రాయితీ.",
    who: "Households with their own roof and an electricity connection.",
    whoTe: "సొంత పైకప్పు, విద్యుత్ కనెక్షన్ ఉన్న కుటుంబాలు.",
    url: "https://pmsuryaghar.gov.in",
  },
];

export const schemes: Scheme[] = [...baseSchemes, ...moreSchemes];

export const schemesKnowledge = schemes
  .map((s) => `- [${s.level === "state" ? "AP State" : "Central"}] (${s.category}) ${s.name}${s.telugu ? ` (${s.telugu})` : ""}: ${s.benefit} Who: ${s.who} Official site: ${s.url}`)
  .join("\n");
