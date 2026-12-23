/* ==========================================================================
   TzoiTzoi (tzoitzoi.com) — Main Script
   - Strict DOM safety: uses textContent only (zero innerHTML sinks).
   - GDPR/ePrivacy consent gate: optional localStorage persistence and IP
     country lookup run only after user consent; "Essential Only" clears
     optional storage and avoids external geolocation requests.
   - Bilingual EN / EL localization with manual toggle and ?lang= override.
   - Copy-link sharing and progressive scroll-reveal animations.
   ========================================================================== */

(function () {
    "use strict";

    const GREEK_COUNTRY_CODES = new Set(["GR", "CY"]);
    const STORAGE_CONSENT_KEY = "tzoitzoi_cookie_consent";
    const STORAGE_MANUAL_KEY = "tzoitzoi_lang_manual";
    const STORAGE_IP_KEY = "tzoitzoi_lang_ip";

    const TRANSLATIONS = {
        en: {
            pageTitle: "TzoiTzoi · tzoitzoi.com — Supply Chain, Operations & AI Systems",
            metaDescription:
                "TzoiTzoi (tzoitzoi.com) — Personal brand of Themistoklis Panagiotis Mantzios. Supply Chain & Operations professional bridging warehouse operations, logistics, and public procurement with SoftOne ERP, KPI reporting, and practical AI automation.",
            skipLink: "Skip to main content",
            navApproach: "Approach",
            navExperience: "Experience",
            navEcosystem: "Ecosystem",
            navCta: "Connect",
            langGroupLabel: "Language selection",

            heroEyebrow: "Supply Chain & Operations · Data & AI Systems · Athens, Greece",
            heroTitle: "Turn complex operations into clear, reliable systems.",
            heroLeadPrefix: "I’m ",
            heroLeadName: "Themistoklis Panagiotis Mantzios",
            heroLeadSuffix:
                " (TzoiTzoi) — a Supply Chain & Operations professional bridging hands-on warehouse, logistics, and public procurement experience with ERP data, operational KPI reporting, and practical AI automation.",
            heroPrimaryCta: "Connect on LinkedIn",
            heroSecondaryCta: "View Track Record",
            proofLabel1: "Education & Tech",
            proofValue1: "Supply Chain Systems · Web Dev (EKPA)",
            proofLabel2: "Operational Scope",
            proofValue2: "Greece & Germany · 10+ Team Leadership",
            proofLabel3: "Systems & Analytics",
            proofValue3: "SoftOne ERP · RF Scanning · Excel KPIs",

            stakesKicker: "The Challenge",
            stakesTitle: "Operational friction quietly drains time, accuracy, and performance.",
            stakesLead:
                "Most supply chain bottlenecks do not stem from a lack of effort — they stem from fragmented data, inefficient floor workflows, and decisions made without clear operational visibility.",
            stake1Title: "Inventory Discrepancies",
            stake1Desc:
                "When ERP records drift from physical stock and spreadsheets operate in silos, teams spend their day reacting to errors instead of preventing them.",
            stake2Title: "Execution Bottlenecks",
            stake2Desc:
                "Suboptimal warehouse layouts, slow picking routines, and uncoordinated handoffs between functions turn daily dispatches into avoidable delivery delays.",
            stake3Title: "Guesswork Over Visibility",
            stake3Desc:
                "Daily operations should not depend on constant firefighting. Every organisation deserves structured processes and reliable KPIs that make execution predictable.",

            guideKicker: "Your Guide",
            guideTitle: "Grounded in daily operations. Focused on data-driven consulting.",
            guideP1:
                "I know how quickly a plan that looks solid on paper breaks down during a busy morning dispatch. Having led a 10+ person warehouse team in Athens, coordinated client records logistics and digitisation, managed Greek public procurement under Law 4412/2016, and worked in German logistics operations in Flensburg, I approach operational challenges from the ground up.",
            guideP2Prefix: "My focus is bringing ",
            guideP2Strong: "accurate data, efficient processes, and cross-functional coordination",
            guideP2Suffix:
                " together — combining SoftOne ERP, RF scanning, Excel KPI reporting, and formal Web Development training to solve operational challenges across organisations.",
            guideP3Prefix: "And why ",
            guideP3Suffix:
                "? Because an authentic personal brand reflects the whole person, not a static CV. Alongside supply chain and operations, TzoiTzoi is where I build practical AI tools in the lab, ship calm educational web apps for children, and connect with online communities.",
            guideQuote:
                "“Strong operations are not about working harder inside chaos — they are about building clear systems where accurate data and people work in sync.”",

            ledgerTitle: "Profile Snapshot",
            ledgerBadge: "Athens, Greece",
            ledgerKey1: "Education & Certifications",
            ledgerVal1:
                "Supply Chain Systems Management (TEI of Central Macedonia) · Web Developer & Marketing/Brand (EKPA) · International Trade & Digital Tech (City Unity, 2025)",
            ledgerKey2: "Operational Leadership",
            ledgerVal2:
                "Finished Goods Warehouse (10+ Team), Layout & Picking Optimization, Stock Audits, Express & Customs Dispatch (DE)",
            ledgerKey3: "Systems & Analytics",
            ledgerVal3:
                "SoftOne ERP, CRM, RF Scanning Systems, Advanced Excel (Pivot Tables, Operational KPIs), AI & Automation",
            ledgerKey4: "Compliance & Languages",
            ledgerVal4:
                "Public Procurement (Greek Law 4412/2016) · Greek (Native), English (B2), German (B1)",
            ledgerKey5: "Career Direction",
            ledgerVal5: "Supply Chain & Operations Consulting",

            planKicker: "The Approach",
            planTitle: "A clear 3-step framework from operational friction to control.",
            planLead:
                "Whether contributing to a consulting engagement or managing daily operations, measurable improvement follows a disciplined sequence.",
            step1Label: "Step 01",
            step1Title: "Operational Diagnosis",
            step1Desc:
                "Map warehouse layouts, picking processes, inventory records, and cross-functional handoffs to pinpoint where accuracy and time are lost.",
            step2Label: "Step 02",
            step2Title: "Data & KPI Visibility",
            step2Desc:
                "Structure ERP inventory monitoring and Excel Pivot Table KPI reporting (lead time, stock accuracy, delays) so decisions rely on verified data.",
            step3Label: "Step 03",
            step3Title: "Process Optimization",
            step3Desc:
                "Refine daily workflows and apply practical automation to maintain stock accuracy, reduce delivery delays, and sustain reliable execution.",

            expKicker: "Track Record",
            expTitle: "Hands-on experience across Greece and Germany — private logistics to public procurement.",
            expLead:
                "Direct operational accountability across warehouses, international dispatch, records digitisation, and public tenders.",
            exp1Tag: "Jan 2025 – Present · Athens",
            exp1Role: "Warehouse Manager",
            exp1Summary:
                "Managing the finished goods warehouse and leading a team of 10+ staff, with SKU and stock monitoring via SoftOne ERP. Reorganised shelving and warehouse layouts for faster order picking, conducted inventory audits to maintain high stock accuracy, and reduced delivery delays through workflow restructuring.",
            exp1Pill1: "SoftOne ERP & Audits",
            exp1Pill2: "10+ Team Leadership",
            exp1Pill3: "Layout & Picking Optimization",
            exp1Pill4: "Delivery Delay Reduction",
            exp2Tag: "May 2023 – Nov 2024 · Heraklion",
            exp2Role: "Logistics Manager (promoted from Digitisation)",
            exp2Summary:
                "Promoted from Digitisation Officer to Logistics Manager. Managed and optimised physical archive flows (receiving, indexing, storage, returns), coordinated client transports, supervised digitisation quality, and enforced strict security and confidentiality protocols.",
            exp2Pill1: "Physical & Digital Archive Flows",
            exp2Pill2: "Transport Coordination",
            exp2Pill3: "Data Confidentiality & Security",
            exp3Tag: "Sep 2020 – Apr 2023 · Heraklion",
            exp3Org: "Municipality of Hersonissos",
            exp3Role: "Procurement Department",
            exp3Summary:
                "Executed public procurement procedures under Greek Law 4412/2016 over 2.5+ years, building strong discipline in administrative control, tender documentation, regulatory compliance, and institutional coordination.",
            exp3Pill1: "Greek Law 4412/2016",
            exp3Pill2: "Public Procurement",
            exp3Pill3: "Administrative Control",
            exp4Tag: "Jun 2018 – Oct 2019 · Flensburg, DE",
            exp4Role: "Warehouse & Dispatch Operations",
            exp4Summary:
                "Hands-on international logistics experience in Germany coordinating parcel and pallet dispatches, processing Express and customs orders, preparing and verifying loading lists, executing orders via RF scanners, and managing inbound goods and returns.",
            exp4Pill1: "Express & Customs Orders",
            exp4Pill2: "Loading Lists & RF Scanning",
            exp4Pill3: "International Logistics (DE)",

            ecoKicker: "The TzoiTzoi Ecosystem",
            ecoTitle: "Where I build with AI, ship live products, and stay human.",
            ecoLead:
                "People work with people, not resumes. Beyond supply chain and operations, these are the digital spaces and live web projects I actively build and maintain.",
            labsSubtitle: "AI · Data · Automation",
            labsDesc:
                "Practical experiments in artificial intelligence, data workflows, and automation tools designed to simplify repetitive operational tasks.",
            gamerSubtitle: "Gaming · Twitch · Community",
            gamerDesc:
                "Live streams, gameplay sessions, and a welcoming corner for gamers — keeping creativity, community, and play part of the story.",
            statusOnline: "Live Project",
            kidsTitle: "TzoiTzoi Kids",
            kidsDesc:
                "A calm, ad-free platform for children (ages 3–7) featuring Loumis & His Friends: interactive storybooks, 7 educational games, printable coloring pages, and a collectible sticker album.",
            kidsHref: "https://kids.tzoitzoi.com/en/",
            gameDesc:
                "An interactive live web game hosted on the TzoiTzoi network — designed, built, and playable directly in the browser.",
            opensNewTab: " (opens in a new tab)",

            ctaKicker: "Let’s Connect",
            ctaTitle: "Ready to bring clarity and reliability to your operations?",
            ctaLead:
                "Whether you are recruiting for a Supply Chain & Operations Consulting team, improving warehouse and ERP workflows, or exploring practical AI automation — connect directly via LinkedIn.",
            ctaLinkedinBtn: "Connect on LinkedIn",
            copyLink: "Copy page link",
            linkCopied: "Link copied!",
            ctaLocation: "Athens, Greece",

            cookieSettingsLink: "Cookie Settings",
            cookieTitle: "Cookies & Privacy Preferences",
            cookieDesc:
                "This site does not use advertising or tracking cookies. Essential local storage remembers your consent choice. With your permission, we also store your language preference (EL/EN) and perform a country-level IP lookup to display the site in your language automatically.",
            cookieAccept: "Accept All",
            cookieEssential: "Essential Only"
        },

        el: {
            pageTitle: "TzoiTzoi · tzoitzoi.com — Εφοδιαστική Αλυσίδα, Λειτουργίες & Συστήματα AI",
            metaDescription:
                "TzoiTzoi (tzoitzoi.com) — Προσωπικό brand του Θεμιστοκλή Παναγιώτη Μάντζιου. Επαγγελματίας Εφοδιαστικής Αλυσίδας & Επιχειρησιακών Λειτουργιών (Supply Chain & Operations) με εμπειρία σε Ελλάδα και Γερμανία, SoftOne ERP, RF Scanning, KPIs και αυτοματισμούς AI.",
            skipLink: "Μετάβαση στο κύριο περιεχόμενο",
            navApproach: "Μεθοδολογία",
            navExperience: "Εμπειρία",
            navEcosystem: "Οικοσύστημα",
            navCta: "Σύνδεση",
            langGroupLabel: "Επιλογή γλώσσας",

            heroEyebrow: "Εφοδιαστική Αλυσίδα & Λειτουργίες · Δεδομένα & AI · Αθήνα",
            heroTitle: "Μετατρέπω σύνθετες λειτουργίες σε καθαρά, αξιόπιστα συστήματα.",
            heroLeadPrefix: "Είμαι ο ",
            heroLeadName: "Θεμιστοκλής Παναγιώτης Μάντζιος",
            heroLeadSuffix:
                " (TzoiTzoi) — επαγγελματίας Εφοδιαστικής Αλυσίδας & Επιχειρησιακών Λειτουργιών (Supply Chain & Operations), που συνδυάζει την πρακτική εμπειρία σε αποθήκες, logistics και δημόσιες προμήθειες με δεδομένα ERP, αναφορές επιχειρησιακών δεικτών (KPIs) και πρακτικούς αυτοματισμούς AI.",
            heroPrimaryCta: "Σύνδεση στο LinkedIn",
            heroSecondaryCta: "Δες την Επαγγελματική Πορεία",
            proofLabel1: "Σπουδές & Τεχνολογία",
            proofValue1: "Διοίκηση Συστημάτων Εφοδιασμού · Web Dev (ΕΚΠΑ)",
            proofLabel2: "Επιχειρησιακό Εύρος",
            proofValue2: "Ελλάδα & Γερμανία · Καθοδήγηση Ομάδας 10+ Ατόμων",
            proofLabel3: "Συστήματα & Αναλύσεις",
            proofValue3: "SoftOne ERP · RF Scanning · Excel KPIs",

            stakesKicker: "Η Πρόκληση",
            stakesTitle: "Η λειτουργική τριβή κοστίζει σιωπηλά χρόνο, ακρίβεια και απόδοση.",
            stakesLead:
                "Τα περισσότερα εμπόδια στην εφοδιαστική αλυσίδα δεν οφείλονται σε έλλειψη προσπάθειας — προκύπτουν από κατακερματισμένα δεδομένα, μη αποδοτικές ροές εργασίας και αποφάσεις χωρίς καθαρή επιχειρησιακή εικόνα.",
            stake1Title: "Αποκλίσεις στα Αποθέματα",
            stake1Desc:
                "Όταν οι εγγραφές του ERP αποκλίνουν από το φυσικό απόθεμα και τα αρχεία Excel λειτουργούν απομονωμένα, οι ομάδες σπαταλούν χρόνο διορθώνοντας λάθη αντί να τα προλαμβάνουν.",
            stake2Title: "Σημεία Συμφόρησης στην Εκτέλεση",
            stake2Desc:
                "Μη βελτιστοποιημένες διατάξεις αποθήκης, αργές διαδικασίες συλλογής παραγγελιών (picking) και ελλιπής διατμηματικός συντονισμός οδηγούν σε αποτρέψιμες καθυστερήσεις παραδόσεων.",
            stake3Title: "Εικασίες Αντί για Επιχειρησιακή Ορατότητα",
            stake3Desc:
                "Η καθημερινή λειτουργία δεν πρέπει να βασίζεται σε διαρκείς αυτοσχεδιασμούς. Κάθε οργανισμός αξίζει δομημένες διαδικασίες και αξιόπιστους δείκτες απόδοσης (KPIs) για προβλέψιμη εκτέλεση.",

            guideKicker: "Προφίλ & Προσέγγιση",
            guideTitle: "Με βάση την καθημερινή πράξη. Με προσανατολισμό το data-driven consulting.",
            guideP1:
                "Γνωρίζω από πρώτο χέρι πόσο γρήγορα ένα πλάνο που φαίνεται άρτιο στο χαρτί δοκιμάζεται την ώρα της πρωινής φόρτωσης. Έχοντας καθοδηγήσει ομάδα 10+ ατόμων σε αποθήκη ετοίμων προϊόντων στην Αθήνα, συντονίσει logistics και ψηφιοποίηση αρχείων, εφαρμόσει τον Ν. 4412/2016 στις δημόσιες προμήθειες και εργαστεί στα logistics στη Γερμανία (Flensburg), προσεγγίζω κάθε επιχειρησιακή πρόκληση με ρεαλισμό και μεθοδικότητα.",
            guideP2Prefix: "Εστιάζω στη σύνδεση ",
            guideP2Strong: "ακριβών δεδομένων, αποδοτικών διαδικασιών και διατμηματικού συντονισμού",
            guideP2Suffix:
                " — αξιοποιώντας SoftOne ERP, συστήματα RF scanning, αναφορές επιχειρησιακών δεικτών KPIs στο Excel και εκπαίδευση Web Development (ΕΚΠΑ) για τη βελτίωση λειτουργιών σε ευρύτερη κλίμακα.",
            guideP3Prefix: "Και γιατί ",
            guideP3Suffix:
                "; Διότι ένα αυθεντικό προσωπικό brand αποτυπώνει ολόκληρο τον άνθρωπο, όχι ένα στατικό βιογραφικό. Παράλληλα με την εφοδιαστική αλυσίδα και τις επιχειρησιακές λειτουργίες, το TzoiTzoi είναι ο χώρος όπου αναπτύσσω πρακτικά εργαλεία AI, δημιουργώ εκπαιδευτικές εφαρμογές για παιδιά και επικοινωνώ με online κοινότητες.",
            guideQuote:
                "«Οι αποτελεσματικές λειτουργίες δεν απαιτούν περισσότερη προσπάθεια μέσα στην ασάφεια — απαιτούν καθαρά συστήματα όπου τα αξιόπιστα δεδομένα και οι άνθρωποι λειτουργούν συντονισμένα.»",

            ledgerTitle: "Σύνοψη Προφίλ",
            ledgerBadge: "Αθήνα, Ελλάδα",
            ledgerKey1: "Εκπαίδευση & Πιστοποιήσεις",
            ledgerVal1:
                "Πτυχίο Διοίκησης Συστημάτων Εφοδιασμού (Τ.Ε.Ι. Κεντρικής Μακεδονίας) · Web Developer & Marketing/Brand (ΕΚΠΑ) · Διεθνές Εμπόριο & Νέες Τεχνολογίες (City Unity, 2025)",
            ledgerKey2: "Επιχειρησιακή Ηγεσία",
            ledgerVal2:
                "Αποθήκη Ετοίμων Προϊόντων (Ομάδα 10+ Ατόμων), Βελτιστοποίηση Διάταξης & Picking, Απογραφές, Διεθνείς & Τελωνειακές Αποστολές (DE)",
            ledgerKey3: "Συστήματα & Αναλύσεις",
            ledgerVal3:
                "SoftOne ERP, CRM, RF Scanning Systems, Προχωρημένο Microsoft Excel (Pivot Tables, Επιχειρησιακοί Δείκτες KPIs), AI & Αυτοματισμοί",
            ledgerKey4: "Συμμόρφωση & Γλώσσες",
            ledgerVal4:
                "Δημόσιες Συμβάσεις (Ν. 4412/2016) · Ελληνικά (Μητρική), Αγγλικά (B2), Γερμανικά (B1)",
            ledgerKey5: "Επαγγελματικός Προσανατολισμός",
            ledgerVal5:
                "Συμβουλευτική Εφοδιαστικής Αλυσίδας & Λειτουργιών (Supply Chain & Operations Consulting)",

            planKicker: "Η Μεθοδολογία",
            planTitle: "Ένα ξεκάθαρο πλαίσιο 3 βημάτων από τη λειτουργική τριβή στον έλεγχο.",
            planLead:
                "Είτε στο πλαίσιο συμβουλευτικού έργου είτε στη διοίκηση καθημερινών λειτουργιών, η μετρήσιμη βελτίωση ακολουθεί μια πειθαρχημένη αλληλουχία.",
            step1Label: "Βήμα 01",
            step1Title: "Επιχειρησιακή Διάγνωση",
            step1Desc:
                "Χαρτογράφηση της διάταξης αποθήκης, των διαδικασιών picking, των εγγραφών αποθέματος και των διατμηματικών παραδόσεων για τον εντοπισμό των πραγματικών απωλειών χρόνου και ακρίβειας.",
            step2Label: "Βήμα 02",
            step2Title: "Διαφάνεια Δεδομένων & KPIs",
            step2Desc:
                "Δομημένη παρακολούθηση αποθεμάτων στο ERP και αναφορές δεικτών KPIs με Pivot Tables στο Excel (χρόνος εκτέλεσης, ακρίβεια αποθεμάτων, καθυστερήσεις), ώστε οι αποφάσεις να βασίζονται σε τεκμηριωμένα στοιχεία.",
            step3Label: "Βήμα 03",
            step3Title: "Βελτιστοποίηση Διαδικασιών",
            step3Desc:
                "Ανασχεδιασμός καθημερινών ροών εργασίας και αξιοποίηση πρακτικών αυτοματισμών για διατήρηση της ακρίβειας αποθέματος, μείωση καθυστερήσεων και σταθερή επιχειρησιακή εκτέλεση.",

            expKicker: "Επαγγελματική Πορεία",
            expTitle: "Πρακτική εμπειρία σε Ελλάδα και Γερμανία — από τα ιδιωτικά logistics έως τις δημόσιες προμήθειες.",
            expLead:
                "Άμεση επιχειρησιακή ευθύνη σε αποθήκες, διεθνείς αποστολές, ψηφιοποίηση αρχείων και δημόσιες συμβάσεις.",
            exp1Tag: "Ιαν 2025 – Σήμερα · Αθήνα",
            exp1Role: "Διευθυντής Αποθήκης (Warehouse Manager)",
            exp1Summary:
                "Διαχείριση της αποθήκης ετοίμων προϊόντων και καθοδήγηση ομάδας 10+ ατόμων, με παρακολούθηση κωδικών και αποθεμάτων μέσω SoftOne ERP. Οργάνωση ραφιών και βελτιστοποίηση διάταξης αποθήκης για ταχύτερη συλλογή παραγγελιών (picking), διενέργεια απογραφών για υψηλή ακρίβεια αποθεμάτων και μείωση καθυστερήσεων μέσω αναδιοργάνωσης διαδικασιών.",
            exp1Pill1: "SoftOne ERP & Απογραφές",
            exp1Pill2: "Καθοδήγηση Ομάδας 10+ Ατόμων",
            exp1Pill3: "Διάταξη & Διαδικασίες Picking",
            exp1Pill4: "Μείωση Καθυστερήσεων",
            exp2Tag: "Μαΐ 2023 – Νοε 2024 · Ηράκλειο",
            exp2Role: "Υπεύθυνος Logistics (προαγωγή από Ψηφιοποίηση)",
            exp2Summary:
                "Εσωτερική εξέλιξη από Υπάλληλος Ψηφιοποίησης σε Logistics Manager. Διαχείριση και βελτιστοποίηση ροής φυσικών αρχείων (παραλαβή, καταγραφή, αποθήκευση, επιστροφή), συντονισμός μεταφορών πελατών, έλεγχος ποιότητας ψηφιοποίησης και διασφάλιση διαδικασιών ασφαλείας και εμπιστευτικότητας.",
            exp2Pill1: "Ροές Φυσικών & Ψηφιακών Αρχείων",
            exp2Pill2: "Συντονισμός Μεταφορών",
            exp2Pill3: "Ασφάλεια & Εμπιστευτικότητα",
            exp3Tag: "Σεπ 2020 – Απρ 2023 · Ηράκλειο",
            exp3Org: "Δήμος Χερσονήσου",
            exp3Role: "Τμήμα Προμηθειών",
            exp3Summary:
                "Εφαρμογή διαδικασιών δημοσίων συμβάσεων και προμηθειών σύμφωνα με τον Νόμο 4412/2016 για περισσότερα από 2,5 έτη, με έμφαση στην κανονιστική συμμόρφωση, την τεκμηρίωση, τον διοικητικό έλεγχο και τον υπηρεσιακό συντονισμό.",
            exp3Pill1: "Νόμος 4412/2016",
            exp3Pill2: "Δημόσιες Προμήθειες",
            exp3Pill3: "Διοικητικός Έλεγχος",
            exp4Tag: "Ιουν 2018 – Οκτ 2019 · Flensburg, Γερμανία",
            exp4Role: "Λειτουργίες Αποθήκης & Αποστολών",
            exp4Summary:
                "Διεθνής εμπειρία logistics στη Γερμανία με συντονισμό αποστολών δεμάτων και παλετών, επεξεργασία Express και τελωνειακών παραγγελιών, δημιουργία και έλεγχο λιστών φόρτωσης, εκτέλεση παραγγελιών με RF scanner και διαχείριση παραλαβών και επιστροφών.",
            exp4Pill1: "Express & Τελωνειακές Παραγγελίες",
            exp4Pill2: "Λίστες Φόρτωσης & RF Scanning",
            exp4Pill3: "Διεθνή Logistics (Γερμανία)",

            ecoKicker: "Το Οικοσύστημα TzoiTzoi",
            ecoTitle: "Εκεί όπου αναπτύσσω λύσεις AI, δημοσιεύω εφαρμογές και μένω άνθρωπος.",
            ecoLead:
                "Οι άνθρωποι συνεργάζονται με ανθρώπους, όχι με βιογραφικά. Πέρα από την εφοδιαστική αλυσίδα και τις επιχειρησιακές λειτουργίες, αυτοί είναι οι ψηφιακοί χώροι και τα ενεργά web projects που δημιουργώ.",
            labsSubtitle: "AI · Δεδομένα · Αυτοματισμοί",
            labsDesc:
                "Πρακτικοί πειραματισμοί στην τεχνητή νοημοσύνη, ροές δεδομένων και εργαλεία αυτοματισμού που απλοποιούν επαναλαμβανόμενες επιχειρησιακές εργασίες.",
            gamerSubtitle: "Gaming · Twitch · Κοινότητα",
            gamerDesc:
                "Live streams, gameplay sessions και μια φιλόξενη γωνιά για gamers — κρατώντας τη δημιουργικότητα, την κοινότητα και το παιχνίδι μέρος της διαδρομής.",
            statusOnline: "Ενεργό Project",
            kidsTitle: "TzoiTzoi Kids",
            kidsDesc:
                "Μια ήρεμη πλατφόρμα χωρίς διαφημίσεις για παιδιά (3–7 ετών) με τον Λούμη και την Παρέα του: διαδραστικά παραμύθια, 7 εκπαιδευτικά παιχνίδια, σελίδες ζωγραφικής και άλμπουμ αυτοκόλλητων.",
            kidsHref: "https://kids.tzoitzoi.com/",
            gameDesc:
                "Ένα διαδραστικό web game που φιλοξενείται στο δίκτυο του TzoiTzoi — σχεδιασμένο, υλοποιημένο και διαθέσιμο απευθείας στον browser.",
            opensNewTab: " (ανοίγει σε νέα καρτέλα)",

            ctaKicker: "Επικοινωνία",
            ctaTitle: "Έτοιμοι να φέρουμε καθαρότητα και αξιοπιστία στις λειτουργίες σας;",
            ctaLead:
                "Είτε αναζητάτε στέλεχος για ομάδα Supply Chain & Operations Consulting, είτε βελτιστοποιείτε ροές αποθήκης και ERP, είτε εξερευνάτε πρακτικούς αυτοματισμούς AI — συνδεθείτε απευθείας μέσω LinkedIn.",
            ctaLinkedinBtn: "Σύνδεση στο LinkedIn",
            copyLink: "Αντιγραφή συνδέσμου",
            linkCopied: "Αντιγράφηκε!",
            ctaLocation: "Αθήνα, Ελλάδα",

            cookieSettingsLink: "Ρυθμίσεις Cookies",
            cookieTitle: "Cookies & Προτιμήσεις Απορρήτου",
            cookieDesc:
                "Η ιστοσελίδα δεν χρησιμοποιεί cookies διαφήμισης ή παρακολούθησης (tracking). Η απαραίτητη τοπική αποθήκευση διατηρεί την επιλογή συγκατάθεσής σας. Με την άδειά σας, αποθηκεύεται επίσης η προτίμηση γλώσσας (ΕΛ/EN) και γίνεται αναγνώριση χώρας μέσω IP για αυτόματη εμφάνιση στη γλώσσα σας.",
            cookieAccept: "Αποδοχή Όλων",
            cookieEssential: "Μόνο Απαραίτητα"
        }
    };

    let currentLang = "en";

    function getConsent() {
        try {
            const val = localStorage.getItem(STORAGE_CONSENT_KEY);
            if (val === "accepted" || val === "essential") return val;
        } catch {
            // Storage unavailable
        }
        return null;
    }

    function setConsent(value) {
        try {
            localStorage.setItem(STORAGE_CONSENT_KEY, value);
            if (value === "essential") {
                localStorage.removeItem(STORAGE_MANUAL_KEY);
                sessionStorage.removeItem(STORAGE_IP_KEY);
            }
        } catch {
            // Ignore storage errors
        }
    }

    function applyLanguage(lang) {
        const safeLang = lang === "el" ? "el" : "en";
        currentLang = safeLang;
        const t = TRANSLATIONS[safeLang];

        document.documentElement.lang = safeLang;
        document.title = t.pageTitle;

        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute("content", t.metaDescription);
        }

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            const key = el.getAttribute("data-i18n");
            if (key && Object.prototype.hasOwnProperty.call(t, key)) {
                el.textContent = t[key];
            }
        });

        const kidsCard = document.getElementById("project-kids");
        if (kidsCard) {
            kidsCard.setAttribute("href", t.kidsHref);
        }

        const footerKids = document.getElementById("footer-kids-link");
        if (footerKids) {
            footerKids.setAttribute("href", t.kidsHref);
        }

        const langGroup = document.querySelector(".lang-switcher");
        if (langGroup) {
            langGroup.setAttribute("aria-label", t.langGroupLabel);
        }

        document.querySelectorAll(".lang-btn").forEach(function (btn) {
            const isSelected = btn.getAttribute("data-lang") === safeLang;
            btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
        });
    }

    function getQueryLang() {
        try {
            const params = new URLSearchParams(window.location.search);
            const q = (params.get("lang") || "").toLowerCase();
            if (q === "el" || q === "gr") return "el";
            if (q === "en") return "en";
        } catch {
            // Ignore malformed URLs
        }
        return null;
    }

    function getNavigatorGuess() {
        const navLang = (navigator.language || "").toLowerCase();
        return navLang.startsWith("el") ? "el" : "en";
    }

    async function fetchWithTimeout(url, timeoutMs) {
        const controller = new AbortController();
        const timer = setTimeout(function () {
            controller.abort();
        }, timeoutMs);
        try {
            const res = await fetch(url, {
                signal: controller.signal,
                headers: { Accept: "application/json" }
            });
            if (!res.ok) throw new Error("HTTP " + res.status);
            return await res.json();
        } finally {
            clearTimeout(timer);
        }
    }

    async function detectLanguageByIp() {
        if (getConsent() !== "accepted") {
            return null;
        }

        try {
            const cached = sessionStorage.getItem(STORAGE_IP_KEY);
            if (cached === "el" || cached === "en") {
                return cached;
            }
        } catch {
            // Ignore storage access restrictions
        }

        const endpoints = [
            "https://get.geojs.io/v1/ip/country.json",
            "https://api.country.is/"
        ];

        for (let i = 0; i < endpoints.length; i++) {
            try {
                const data = await fetchWithTimeout(endpoints[i], 2500);
                const country = String(data.country || data.country_code || "").toUpperCase();
                if (country) {
                    const detected = GREEK_COUNTRY_CODES.has(country) ? "el" : "en";
                    try {
                        sessionStorage.setItem(STORAGE_IP_KEY, detected);
                    } catch {
                        // Ignore storage errors
                    }
                    return detected;
                }
            } catch {
                // Try next geolocation endpoint
            }
        }

        return null;
    }

    async function initLocalization() {
        const queryLang = getQueryLang();
        if (queryLang) {
            applyLanguage(queryLang);
            return;
        }

        const consent = getConsent();

        if (consent === "accepted") {
            try {
                const savedManual = localStorage.getItem(STORAGE_MANUAL_KEY);
                if (savedManual === "el" || savedManual === "en") {
                    applyLanguage(savedManual);
                    return;
                }
            } catch {
                // Ignore storage errors
            }
        }

        applyLanguage(getNavigatorGuess());

        if (consent === "accepted") {
            const ipLang = await detectLanguageByIp();
            if (ipLang) {
                let manualNow = null;
                try {
                    manualNow = localStorage.getItem(STORAGE_MANUAL_KEY);
                } catch {
                    // Ignore
                }
                if (!manualNow) {
                    applyLanguage(ipLang);
                }
            }
        }
    }

    function initLanguageToggle() {
        document.querySelectorAll(".lang-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const chosen = btn.getAttribute("data-lang");
                if (chosen !== "el" && chosen !== "en") return;
                if (getConsent() === "accepted") {
                    try {
                        localStorage.setItem(STORAGE_MANUAL_KEY, chosen);
                    } catch {
                        // Ignore storage errors
                    }
                }
                applyLanguage(chosen);
            });
        });
    }

    function initCookieBanner() {
        const banner = document.getElementById("cookie-banner");
        const acceptBtn = document.getElementById("cookie-accept-btn");
        const essentialBtn = document.getElementById("cookie-essential-btn");
        const settingsTrigger = document.getElementById("cookie-settings-trigger");

        if (!banner) return;

        function showBanner() {
            banner.hidden = false;
        }

        function hideBanner() {
            banner.hidden = true;
        }

        if (!getConsent()) {
            showBanner();
        }

        if (acceptBtn) {
            acceptBtn.addEventListener("click", function () {
                setConsent("accepted");
                try {
                    localStorage.setItem(STORAGE_MANUAL_KEY, currentLang);
                } catch {
                    // Ignore
                }
                hideBanner();
            });
        }

        if (essentialBtn) {
            essentialBtn.addEventListener("click", function () {
                setConsent("essential");
                hideBanner();
            });
        }

        if (settingsTrigger) {
            settingsTrigger.addEventListener("click", function () {
                showBanner();
                if (acceptBtn) acceptBtn.focus();
            });
        }
    }

    function initCopyLinkButton() {
        const copyBtn = document.getElementById("copy-bio-link");
        if (!copyBtn) return;

        const label = copyBtn.querySelector(".share-btn-label");
        let resetTimer;

        copyBtn.addEventListener("click", async function () {
            const url = copyBtn.getAttribute("data-url") || window.location.href;
            const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

            try {
                await navigator.clipboard.writeText(url);
                copyBtn.setAttribute("data-copied", "true");
                if (label) label.textContent = t.linkCopied;
            } catch {
                copyBtn.setAttribute("data-copied", "true");
                if (label) label.textContent = "tzoitzoi.com";
            }

            clearTimeout(resetTimer);
            resetTimer = setTimeout(function () {
                const latest = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
                copyBtn.removeAttribute("data-copied");
                if (label) label.textContent = latest.copyLink;
            }, 2000);
        });
    }

    function initScrollReveal() {
        const items = document.querySelectorAll(".reveal");
        if (!items.length || !("IntersectionObserver" in window)) return;

        document.documentElement.classList.add("js-ready");

        const observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
        );

        items.forEach(function (el) {
            observer.observe(el);
        });
    }

    initLanguageToggle();
    initCookieBanner();
    initCopyLinkButton();
    initScrollReveal();
    initLocalization();
})();
