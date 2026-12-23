/* ==========================================================================
   TzoiTzoi Personal Hub — Main Script
   - Automatic IP-based Greek (GR/CY) vs English localization with graceful
     fallback and manual EL/EN toggle.
   - Copy-link action for bio sharing.
   ========================================================================== */

(function () {
    "use strict";

    const GREEK_COUNTRY_CODES = new Set(["GR", "CY"]);
    const STORAGE_MANUAL_KEY = "tzoitzoi_lang_manual";
    const STORAGE_IP_KEY = "tzoitzoi_lang_ip";

    const TRANSLATIONS = {
        en: {
            pageTitle: "TzoiTzoi — One identity. Two worlds.",
            metaDescription:
                "TzoiTzoi — One identity, two worlds. Personal hub connecting TzoiTzoi Labs (AI, Data & Automation), TzoiTzoi Gamer (Gaming & Streams), TzoiTzoi Kids, and live web projects.",
            tagline: "One identity, two worlds",
            bioHtml:
                "Hey, I&rsquo;m <strong>TzoiTzoi</strong>. I build AI and automation tools in the lab, unwind with live gaming and community streams, and ship interactive projects on the web.",
            tagAi: "AI & Automation",
            tagData: "Data Workflows",
            tagGaming: "Gaming & Streams",
            tagWeb: "Web Projects",
            spacesKicker: "Spaces",
            spacesHeading: "Explore My Worlds",
            labsSubtitle: "AI · Data · Automation",
            labsDesc:
                "Experiments in artificial intelligence, data workflows, and practical automation tools.",
            gamerSubtitle: "Gaming · Twitch · Community",
            gamerDesc:
                "Live streams, gameplay sessions, and a welcoming corner for gamers to hang out.",
            projectsKicker: "Currently Online",
            projectsHeading: "Live Projects",
            projectsSubtitle:
                "Interactive web apps and platforms you can jump into right now.",
            statusOnline: "Online",
            gameDesc:
                "Play and explore the live web game project hosted on the TzoiTzoi network.",
            kidsTitle: "TzoiTzoi Kids",
            kidsDesc:
                "A calm, ad-free platform for kids (ages 3–7) featuring Loumis & His Friends: interactive storybooks, 7 educational games, printable coloring pages, and a collectible sticker album.",
            kidsHref: "https://kids.tzoitzoi.com/en/",
            opensNewTab: " (opens in a new tab)",
            aboutHeading: "Behind TzoiTzoi",
            aboutBody:
                "This page is my central home on the web — a simple place that brings together two sides of what I enjoy most: building smart tools with AI and data, and sharing good times through gaming and live projects. Pick a world above or try something live.",
            copyLink: "Copy page link",
            linkCopied: "Link copied!",
            contactNote: "Direct contact · Coming soon",
            langGroupLabel: "Language selection"
        },
        el: {
            pageTitle: "TzoiTzoi — Μία ταυτότητα. Δύο κόσμοι.",
            metaDescription:
                "TzoiTzoi — Μία ταυτότητα, δύο κόσμοι. Το κεντρικό hub για το TzoiTzoi Labs (AI, Δεδομένα & Αυτοματισμοί), το TzoiTzoi Gamer (Gaming & Streams), το TzoiTzoi Kids και live web projects.",
            tagline: "Μία ταυτότητα, δύο κόσμοι",
            bioHtml:
                "Γεια σου, είμαι ο <strong>TzoiTzoi</strong>. Φτιάχνω εργαλεία AI και αυτοματισμούς στο lab, χαλαρώνω με live gaming και streams, και δημιουργώ διαδραστικά projects στο web.",
            tagAi: "AI & Αυτοματισμοί",
            tagData: "Ροές Δεδομένων",
            tagGaming: "Gaming & Streams",
            tagWeb: "Web Projects",
            spacesKicker: "Κόσμοι",
            spacesHeading: "Εξερεύνησε τους Κόσμους μου",
            labsSubtitle: "AI · Δεδομένα · Αυτοματισμοί",
            labsDesc:
                "Πειραματισμοί στην τεχνητή νοημοσύνη, ροές δεδομένων και πρακτικά εργαλεία αυτοματισμού.",
            gamerSubtitle: "Gaming · Twitch · Κοινότητα",
            gamerDesc:
                "Live streams, gameplay sessions και μια φιλόξενη γωνιά για gamers.",
            projectsKicker: "Διαθέσιμα Τώρα",
            projectsHeading: "Live Projects",
            projectsSubtitle:
                "Διαδραστικές εφαρμογές και πλατφόρμες που μπορείς να δοκιμάσεις τώρα.",
            statusOnline: "Online",
            gameDesc:
                "Παίξε και εξερεύνησε το web game project που φιλοξενείται στο δίκτυο του TzoiTzoi.",
            kidsTitle: "TzoiTzoi Kids",
            kidsDesc:
                "Μια ήρεμη πλατφόρμα χωρίς διαφημίσεις για παιδιά (3–7 ετών) με τον Λούμη και την Παρέα του: διαδραστικά παραμύθια, 7 εκπαιδευτικά παιχνίδια, σελίδες ζωγραφικής και άλμπουμ αυτοκόλλητων.",
            kidsHref: "https://kids.tzoitzoi.com/",
            opensNewTab: " (ανοίγει σε νέα καρτέλα)",
            aboutHeading: "Πίσω από το TzoiTzoi",
            aboutBody:
                "Αυτή η σελίδα είναι το κεντρικό μου σημείο στο διαδίκτυο — ένας απλός χώρος που ενώνει δύο πλευρές που αγαπώ: τη δημιουργία έξυπνων εργαλείων με AI και δεδομένα, και την παρέα μέσα από το gaming και τα live projects. Διάλεξε έναν κόσμο παραπάνω ή δοκίμασε κάτι live.",
            copyLink: "Αντιγραφή συνδέσμου",
            linkCopied: "Αντιγράφηκε!",
            contactNote: "Άμεση επικοινωνία · Σύντομα διαθέσιμη",
            langGroupLabel: "Επιλογή γλώσσας"
        }
    };

    let currentLang = "en";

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

        document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
            const key = el.getAttribute("data-i18n-html");
            if (key && Object.prototype.hasOwnProperty.call(t, key)) {
                el.innerHTML = t[key];
            }
        });

        const kidsCard = document.getElementById("project-kids");
        if (kidsCard) {
            kidsCard.setAttribute("href", t.kidsHref);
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
        // Check session cache first so repeat visits are instant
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
        // 1. Explicit URL parameter (?lang=el or ?lang=en)
        const queryLang = getQueryLang();
        if (queryLang) {
            applyLanguage(queryLang);
            return;
        }

        // 2. Saved manual preference from previous toggle
        try {
            const savedManual = localStorage.getItem(STORAGE_MANUAL_KEY);
            if (savedManual === "el" || savedManual === "en") {
                applyLanguage(savedManual);
                return;
            }
        } catch {
            // Ignore storage errors
        }

        // 3. Instant browser-language guess while IP lookup runs
        applyLanguage(getNavigatorGuess());

        // 4. Authoritative IP-based country detection (GR/CY -> Greek, others -> English)
        const ipLang = await detectLanguageByIp();
        if (ipLang) {
            // Only apply if user hasn't manually switched while waiting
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

    function initLanguageToggle() {
        document.querySelectorAll(".lang-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const chosen = btn.getAttribute("data-lang");
                if (chosen !== "el" && chosen !== "en") return;
                try {
                    localStorage.setItem(STORAGE_MANUAL_KEY, chosen);
                } catch {
                    // Ignore storage errors
                }
                applyLanguage(chosen);
            });
        });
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

    initLanguageToggle();
    initCopyLinkButton();
    initLocalization();
})();
