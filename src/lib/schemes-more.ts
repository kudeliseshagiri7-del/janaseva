import type { Scheme } from "./schemes";

const T = { category: "Tribal Welfare", categoryTe: "గిరిజన సంక్షేమం" };
const SC = { category: "Social Welfare", categoryTe: "సాంఘిక సంక్షేమం" };
const BC = { category: "BC Welfare", categoryTe: "బీసీ సంక్షేమం" };
const MW = { category: "Minority Welfare", categoryTe: "మైనారిటీ సంక్షేమం" };
const WC = { category: "Women & Child", categoryTe: "మహిళా శిశు సంక్షేమం" };
const RD = { category: "Rural Development", categoryTe: "గ్రామీణాభివృద్ధి" };
const CS = { category: "Civil Supplies", categoryTe: "పౌర సరఫరాలు" };
const LB = { category: "Labour", categoryTe: "కార్మిక శాఖ" };
const ED = { category: "Education", categoryTe: "విద్య" };
const HL = { category: "Health", categoryTe: "ఆరోగ్యం" };
const FM = { category: "Farmers", categoryTe: "రైతులు" };
const HS = { category: "Housing", categoryTe: "ఇళ్లు" };
const BZ = { category: "Business", categoryTe: "వ్యాపారం" };

// Department-wise additions (Dec 2026). Amounts and rules change; always confirm on the official site.
export const moreSchemes: Scheme[] = [
  // ---- AP State: Tribal Welfare ----
  { level: "state", ...T, name: "Gurukulam / Ashram Schools (APTWREIS)", telugu: "గిరిజన గురుకుల, ఆశ్రమ పాఠశాలలు",
    benefit: "Free residential schooling with food, books, uniforms and hostel for tribal children.", benefitTe: "గిరిజన పిల్లలకు ఉచిత నివాస విద్య, భోజనం, పుస్తకాలు, యూనిఫారాలు, హాస్టల్.",
    who: "ST students; admission through the APTWREIS entrance or local ITDA.", whoTe: "ఎస్టీ విద్యార్థులు; APTWREIS ప్రవేశ పరీక్ష లేదా ITDA ద్వారా ప్రవేశం.", url: "https://twreiscet.apcfss.in" },
  { level: "state", ...T, name: "ST Post-Matric Scholarship (Jnanabhumi)", telugu: "ఎస్టీ పోస్ట్ మెట్రిక్ స్కాలర్‌షిప్",
    benefit: "Full tuition fee and maintenance allowance for intermediate, degree and higher studies.", benefitTe: "ఇంటర్, డిగ్రీ, ఉన్నత చదువులకు పూర్తి ఫీజు, నిర్వహణ భత్యం.",
    who: "ST students with family income within the limit (about ₹2.5 lakh a year).", whoTe: "కుటుంబ ఆదాయం పరిమితిలో (సుమారు ఏటా ₹2.5 లక్షలు) ఉన్న ఎస్టీ విద్యార్థులు.", url: "https://jnanabhumi.ap.gov.in" },
  { level: "state", ...T, name: "ITDA Economic Support Schemes", telugu: "ఐటీడీఏ ఆర్థిక సహాయ పథకాలు",
    benefit: "Subsidised loans and units for farming, dairy, sheep, small shops and skills in tribal areas.", benefitTe: "గిరిజన ప్రాంతాల్లో వ్యవసాయం, పాడి, గొర్రెలు, చిన్న దుకాణాలు, నైపుణ్యాలకు రాయితీ రుణాలు.",
    who: "ST families in ITDA areas (Paderu, Rampachodavaram, Seethampeta, Parvathipuram, KR Puram, Srisailam and others).", whoTe: "ఐటీడీఏ ప్రాంతాల్లోని ఎస్టీ కుటుంబాలు (పాడేరు, రంపచోడవరం, సీతంపేట, పార్వతీపురం, కేఆర్ పురం, శ్రీశైలం మొదలైనవి).", url: "https://twd.ap.gov.in" },
  { level: "state", ...T, name: "Free power for SC/ST homes", telugu: "ఎస్సీ/ఎస్టీ ఇళ్లకు ఉచిత విద్యుత్",
    benefit: "Free electricity up to 200 units a month.", benefitTe: "నెలకు 200 యూనిట్ల వరకు ఉచిత విద్యుత్.",
    who: "SC and ST households in Andhra Pradesh.", whoTe: "ఆంధ్రప్రదేశ్‌లోని ఎస్సీ, ఎస్టీ కుటుంబాలు.", url: "https://twd.ap.gov.in" },
  { level: "state", ...T, name: "Girijan Cooperative Corporation (GCC) support", telugu: "గిరిజన సహకార సంస్థ (GCC)",
    benefit: "Fair-price purchase of forest produce and coffee, plus essential goods through GCC outlets.", benefitTe: "అటవీ ఉత్పత్తులు, కాఫీకి సరైన ధరకు కొనుగోలు, GCC దుకాణాల ద్వారా నిత్యావసరాలు.",
    who: "Tribal gatherers and farmers in agency areas.", whoTe: "ఏజెన్సీ ప్రాంత గిరిజన సేకరణదారులు, రైతులు.", url: "https://apgirijan.com" },
  // ---- AP State: Social / BC / Minority ----
  { level: "state", ...SC, name: "NTR Vidyonnathi (Civil services coaching)", telugu: "ఎన్టీఆర్ విద్యోన్నతి",
    benefit: "Free coaching and stipend for Civil Services and Group exams.", benefitTe: "సివిల్ సర్వీసెస్, గ్రూప్ పరీక్షలకు ఉచిత కోచింగ్, స్టైపెండ్.",
    who: "SC, ST, BC, minority graduates within income limits.", whoTe: "ఆదాయ పరిమితిలో ఉన్న ఎస్సీ, ఎస్టీ, బీసీ, మైనారిటీ పట్టభద్రులు.", url: "https://jnanabhumi.ap.gov.in" },
  { level: "state", ...SC, name: "Ambedkar Overseas Vidya Nidhi", telugu: "అంబేద్కర్ ఓవర్సీస్ విద్యా నిధి",
    benefit: "Financial help for postgraduate studies at foreign universities.", benefitTe: "విదేశీ విశ్వవిద్యాలయాల్లో పీజీ చదువులకు ఆర్థిక సహాయం.",
    who: "SC/ST students with admission abroad, within income limits.", whoTe: "విదేశాల్లో ప్రవేశం పొందిన, ఆదాయ పరిమితిలో ఉన్న ఎస్సీ/ఎస్టీ విద్యార్థులు.", url: "https://jnanabhumi.ap.gov.in" },
  { level: "state", ...SC, name: "Chandranna Pelli Kanuka", telugu: "చంద్రన్న పెళ్లి కానుక",
    benefit: "Marriage assistance for brides from poor families (higher for SC/ST, disabled and others).", benefitTe: "పేద కుటుంబాల వధువులకు వివాహ సహాయం (ఎస్సీ/ఎస్టీ, వికలాంగులకు ఎక్కువ).",
    who: "Brides from BPL families; marriage must be registered.", whoTe: "BPL కుటుంబాల వధువులు; వివాహం నమోదు తప్పనిసరి.", url: "https://gsws-nbm.ap.gov.in" },
  { level: "state", ...BC, name: "BC Corporation self-employment loans", telugu: "బీసీ కార్పొరేషన్ స్వయం ఉపాధి రుణాలు",
    benefit: "Subsidised bank loans to start small businesses and units.", benefitTe: "చిన్న వ్యాపారాలు, యూనిట్లు ప్రారంభించడానికి రాయితీ బ్యాంకు రుణాలు.",
    who: "BC and EWS youth within income limits.", whoTe: "ఆదాయ పరిమితిలో ఉన్న బీసీ, EWS యువత.", url: "https://apobmms.apcfss.in" },
  { level: "state", ...BC, name: "BC Post-Matric Scholarship & hostels", telugu: "బీసీ పోస్ట్ మెట్రిక్ స్కాలర్‌షిప్, హాస్టళ్లు",
    benefit: "Fee reimbursement, maintenance allowance and hostel seats.", benefitTe: "ఫీజు రీయింబర్స్‌మెంట్, నిర్వహణ భత్యం, హాస్టల్ సీట్లు.",
    who: "BC, EBC and Kapu students within income limits.", whoTe: "ఆదాయ పరిమితిలో ఉన్న బీసీ, ఈబీసీ, కాపు విద్యార్థులు.", url: "https://jnanabhumi.ap.gov.in" },
  { level: "state", ...MW, name: "Minority Welfare schemes", telugu: "మైనారిటీ సంక్షేమ పథకాలు",
    benefit: "Scholarships, self-employment loans, Imam/Muezzin and Pastor honorarium.", benefitTe: "స్కాలర్‌షిప్‌లు, స్వయం ఉపాధి రుణాలు, ఇమామ్/మౌజన్, పాస్టర్ గౌరవ వేతనం.",
    who: "Muslim, Christian and other minority families in AP.", whoTe: "ఏపీలోని ముస్లిం, క్రైస్తవ, ఇతర మైనారిటీ కుటుంబాలు.", url: "https://apsmfc.ap.gov.in" },
  // ---- AP State: Women & Child, Education, Civil Supplies, others ----
  { level: "state", ...WC, name: "Anganwadi services & nutrition", telugu: "అంగన్‌వాడీ సేవలు, పోషణ",
    benefit: "Take-home ration, eggs, milk and pre-school for pregnant women, mothers and children under 6.", benefitTe: "గర్భిణులు, బాలింతలు, 6 ఏళ్లలోపు పిల్లలకు రేషన్, గుడ్లు, పాలు, ప్రీ-స్కూల్.",
    who: "All pregnant women, nursing mothers and young children.", whoTe: "గర్భిణులు, బాలింతలు, చిన్న పిల్లలందరూ.", url: "https://wdcw.ap.gov.in" },
  { level: "state", ...WC, name: "DWCRA / SHG loans (SERP)", telugu: "డ్వాక్రా పొదుపు సంఘాల రుణాలు",
    benefit: "Bank linkage and interest support for women's self-help groups.", benefitTe: "మహిళా పొదుపు సంఘాలకు బ్యాంకు రుణాలు, వడ్డీ సహాయం.",
    who: "Women members of registered SHGs.", whoTe: "నమోదైన పొదుపు సంఘాల మహిళా సభ్యులు.", url: "https://serp.ap.gov.in" },
  { level: "state", ...ED, name: "Dokka Seethamma Midday Meal", telugu: "డొక్కా సీతమ్మ మధ్యాహ్న భోజనం",
    benefit: "Free hot lunch in government schools and junior colleges.", benefitTe: "ప్రభుత్వ పాఠశాలలు, జూనియర్ కళాశాలల్లో ఉచిత మధ్యాహ్న భోజనం.",
    who: "Students in government and aided schools/colleges.", whoTe: "ప్రభుత్వ, ఎయిడెడ్ పాఠశాలలు/కళాశాలల విద్యార్థులు.", url: "https://pmposhan.ap.gov.in" },
  { level: "state", ...ED, name: "Sarvepalli Radhakrishnan Vidyarthi Mitra", telugu: "సర్వేపల్లి రాధాకృష్ణన్ విద్యార్థి మిత్ర",
    benefit: "Free kit: books, notebooks, uniforms, shoes, bag and belt.", benefitTe: "ఉచిత కిట్: పుస్తకాలు, నోట్‌బుక్స్, యూనిఫారాలు, బూట్లు, బ్యాగు, బెల్టు.",
    who: "Students of Classes 1–10 in government schools.", whoTe: "ప్రభుత్వ పాఠశాలల్లో 1–10 తరగతుల విద్యార్థులు.", url: "https://cse.ap.gov.in" },
  { level: "state", ...CS, name: "Anna Canteens", telugu: "అన్న క్యాంటీన్లు",
    benefit: "Meals for ₹5 (breakfast, lunch, dinner).", benefitTe: "₹5కే భోజనం (టిఫిన్, మధ్యాహ్న, రాత్రి భోజనం).",
    who: "Anyone, at canteens in towns and cities.", whoTe: "పట్టణాలు, నగరాల క్యాంటీన్లలో ఎవరైనా.", url: "https://annacanteens.ap.gov.in" },
  { level: "state", ...CS, name: "Ration (PDS) through white ration card", telugu: "రేషన్ సరుకులు",
    benefit: "Free/subsidised rice, plus sugar and other items at ration shops.", benefitTe: "రేషన్ షాపుల్లో ఉచిత/రాయితీ బియ్యం, చక్కెర ఇతర సరుకులు.",
    who: "Families holding a rice card.", whoTe: "రైస్ కార్డు ఉన్న కుటుంబాలు.", url: "https://epds2.ap.gov.in" },
  { level: "state", ...HS, name: "Housing for All (AP Housing)", telugu: "అందరికీ ఇళ్లు",
    benefit: "House site and construction help, linked with PMAY.", benefitTe: "ఇంటి స్థలం, నిర్మాణ సహాయం, PMAYతో అనుసంధానం.",
    who: "Houseless poor families in AP.", whoTe: "ఏపీలో ఇల్లు లేని పేద కుటుంబాలు.", url: "https://apgovhousing.apcfss.in" },
  { level: "state", ...RD, name: "P4 – Zero Poverty (Bangaru Kutumbam)", telugu: "పీ4 – బంగారు కుటుంబం",
    benefit: "Links the poorest families with mentors and support for education and livelihood.", benefitTe: "పేద కుటుంబాలను మార్గదర్శకులతో కలిపి విద్య, జీవనోపాధికి సహాయం.",
    who: "Families identified as poorest in survey.", whoTe: "సర్వేలో అత్యంత పేదలుగా గుర్తించిన కుటుంబాలు.", url: "https://zeropovertyp4.ap.gov.in" },
  { level: "state", ...LB, name: "Building Workers Welfare Board", telugu: "భవన నిర్మాణ కార్మికుల సంక్షేమ బోర్డు",
    benefit: "Accident, death, marriage and maternity help for construction workers.", benefitTe: "నిర్మాణ కార్మికులకు ప్రమాద, మరణ, వివాహ, ప్రసూతి సహాయం.",
    who: "Registered building and construction workers.", whoTe: "నమోదైన భవన నిర్మాణ కార్మికులు.", url: "https://labour.ap.gov.in" },
  // ---- Central: Tribal Affairs ----
  { level: "central", ...T, name: "PM-JANMAN", telugu: "పీఎం-జన్‌మన్",
    benefit: "Houses, roads, water, power, health and education for the most vulnerable tribal groups.", benefitTe: "అత్యంత బలహీన గిరిజన తెగలకు ఇళ్లు, రోడ్లు, నీరు, విద్యుత్, ఆరోగ్యం, విద్య.",
    who: "PVTG families (e.g. Chenchu, Bondo, Savara, Kondareddi in AP).", whoTe: "PVTG కుటుంబాలు (ఏపీలో చెంచు, బోండో, సవర, కొండరెడ్డి మొదలైనవి).", url: "https://tribal.nic.in" },
  { level: "central", ...T, name: "Dharti Aaba Janjatiya Gram Utkarsh Abhiyan", telugu: "ధర్తీ ఆబా జనజాతీయ గ్రామ ఉత్కర్ష్ అభియాన్",
    benefit: "Basic facilities and livelihoods in tribal-majority villages.", benefitTe: "గిరిజన గ్రామాల్లో మౌలిక సదుపాయాలు, జీవనోపాధి.",
    who: "Tribal-majority villages and aspirational blocks.", whoTe: "గిరిజనులు ఎక్కువగా ఉన్న గ్రామాలు.", url: "https://tribal.nic.in" },
  { level: "central", ...T, name: "Eklavya Model Residential Schools", telugu: "ఏకలవ్య మోడల్ రెసిడెన్షియల్ పాఠశాలలు",
    benefit: "Free quality residential schooling, Classes 6–12.", benefitTe: "6–12 తరగతులకు ఉచిత నాణ్యమైన నివాస విద్య.",
    who: "ST students, through entrance test.", whoTe: "ప్రవేశ పరీక్ష ద్వారా ఎస్టీ విద్యార్థులు.", url: "https://emrs.tribal.gov.in" },
  { level: "central", ...T, name: "Scholarships for ST students", telugu: "ఎస్టీ విద్యార్థుల స్కాలర్‌షిప్‌లు",
    benefit: "Pre-matric, post-matric, national fellowship and overseas scholarships.", benefitTe: "ప్రీ-మెట్రిక్, పోస్ట్-మెట్రిక్, నేషనల్ ఫెలోషిప్, విదేశీ స్కాలర్‌షిప్‌లు.",
    who: "ST students within income limits.", whoTe: "ఆదాయ పరిమితిలో ఉన్న ఎస్టీ విద్యార్థులు.", url: "https://scholarships.gov.in" },
  { level: "central", ...T, name: "PM Van Dhan Yojana", telugu: "పీఎం వన్ ధన్ యోజన",
    benefit: "Training and support to process and sell forest produce through Van Dhan Kendras.", benefitTe: "వన్ ధన్ కేంద్రాల ద్వారా అటవీ ఉత్పత్తుల ప్రాసెసింగ్, అమ్మకాలకు శిక్షణ, సహాయం.",
    who: "Tribal forest produce gatherers, mainly women SHGs.", whoTe: "అటవీ ఉత్పత్తులు సేకరించే గిరిజనులు, ముఖ్యంగా మహిళా సంఘాలు.", url: "https://trifed.tribal.gov.in" },
  { level: "central", ...T, name: "Forest Rights Act titles", telugu: "అటవీ హక్కుల పట్టాలు (ROFR)",
    benefit: "Legal rights over forest land you cultivate and community forest resources.", benefitTe: "సాగు చేసే అటవీ భూమి, సామూహిక అటవీ వనరులపై చట్టబద్ధ హక్కులు.",
    who: "Scheduled Tribes and traditional forest dwellers.", whoTe: "ఎస్టీలు, సంప్రదాయ అటవీ నివాసులు.", url: "https://tribal.nic.in" },
  // ---- Central: others ----
  { level: "central", ...RD, name: "MGNREGA (Upadhi Hami)", telugu: "ఉపాధి హామీ పథకం",
    benefit: "Up to 100 days of paid work a year per rural household.", benefitTe: "గ్రామీణ కుటుంబానికి ఏటా 100 రోజుల వరకు వేతన పని.",
    who: "Rural adults willing to do unskilled work; need a job card.", whoTe: "పని చేయాలనుకునే గ్రామీణ వయోజనులు; జాబ్ కార్డు అవసరం.", url: "https://nrega.nic.in" },
  { level: "central", ...CS, name: "PM Garib Kalyan Anna Yojana", telugu: "పీఎం గరీబ్ కళ్యాణ్ అన్న యోజన",
    benefit: "5 kg free foodgrains per person per month.", benefitTe: "ప్రతి వ్యక్తికి నెలకు 5 కిలోల ఉచిత ఆహార ధాన్యాలు.",
    who: "NFSA ration card holders.", whoTe: "NFSA రేషన్ కార్డుదారులు.", url: "https://nfsa.gov.in" },
  { level: "central", ...HL, name: "Janani Suraksha Yojana", telugu: "జనని సురక్ష యోజన",
    benefit: "Cash help for delivery in a government or approved hospital.", benefitTe: "ప్రభుత్వ/అనుమతి ఆసుపత్రిలో ప్రసవానికి నగదు సహాయం.",
    who: "Pregnant women from BPL, SC and ST families.", whoTe: "BPL, ఎస్సీ, ఎస్టీ కుటుంబాల గర్భిణులు.", url: "https://nhm.gov.in" },
  { level: "central", ...FM, name: "PM Kisan Maandhan", telugu: "పీఎం కిసాన్ మాన్‌ధన్",
    benefit: "₹3,000 monthly pension after age 60.", benefitTe: "60 ఏళ్ల తర్వాత నెలకు ₹3,000 పెన్షన్.",
    who: "Small and marginal farmers aged 18–40.", whoTe: "18–40 ఏళ్ల చిన్న, సన్నకారు రైతులు.", url: "https://maandhan.in" },
  { level: "central", ...BZ, name: "PMEGP", telugu: "ప్రధాన మంత్రి ఉపాధి కల్పన కార్యక్రమం",
    benefit: "15–35% subsidy on loans for new small units.", benefitTe: "కొత్త చిన్న యూనిట్ల రుణాలపై 15–35% రాయితీ.",
    who: "Individuals 18+, SHGs; higher subsidy for SC/ST, women, rural.", whoTe: "18+ వ్యక్తులు, సంఘాలు; ఎస్సీ/ఎస్టీ, మహిళలు, గ్రామీణులకు ఎక్కువ రాయితీ.", url: "https://kviconline.gov.in/pmegpeportal" },
  { level: "central", ...LB, name: "e-Shram card", telugu: "ఈ-శ్రమ్ కార్డు",
    benefit: "National ID for unorganised workers, with accident insurance cover.", benefitTe: "అసంఘటిత కార్మికులకు జాతీయ గుర్తింపు, ప్రమాద బీమా.",
    who: "Unorganised workers aged 16–59.", whoTe: "16–59 ఏళ్ల అసంఘటిత కార్మికులు.", url: "https://eshram.gov.in" },
];
