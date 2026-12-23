/* ==========================================================================
   TzoiTzoi (tzoitzoi.com) — Main Script
   - Zero IP geolocation or external API calls.
   - Clean path-based multilingual routing (/en/ and /el/) with localStorage
     persistence and browser-language fallback on root (/).
   - Strict DOM safety: uses textContent only (zero innerHTML sinks).
   - GDPR/ePrivacy cookie consent banner, copy-link sharing, scroll reveal.
   ========================================================================== */

(function () {
    "use strict";

    const STORAGE_CONSENT_KEY = "tzoitzoi_cookie_consent";
    const STORAGE_LANG_KEY = "tzoitzoi_lang_manual";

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
                localStorage.removeItem(STORAGE_LANG_KEY);
            }
        } catch {
            // Ignore storage errors
        }
    }

    function getSavedLang() {
        try {
            const saved = localStorage.getItem(STORAGE_LANG_KEY);
            if (saved === "el" || saved === "en") return saved;
        } catch {
            // Ignore storage errors
        }
        return null;
    }

    function saveLang(lang) {
        if (lang !== "el" && lang !== "en") return;
        if (getConsent() === "essential") return;
        try {
            localStorage.setItem(STORAGE_LANG_KEY, lang);
        } catch {
            // Ignore storage errors
        }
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

    function getBrowserDefaultLang() {
        const navLang = (navigator.language || "").toLowerCase();
        return navLang.startsWith("el") ? "el" : "en";
    }

    /**
     * On root (/), route once to /el/ or /en/ based on:
     * 1. Explicit ?lang= query parameter
     * 2. Saved localStorage preference (if any)
     * 3. Browser language (navigator.language) -> default English (en)
     * Never uses IP geolocation.
     */
    function handleRootRedirect() {
        const isRoot = document.body && document.body.getAttribute("data-is-root") === "true";
        if (!isRoot) return;

        const targetLang = getQueryLang() || getSavedLang() || getBrowserDefaultLang();
        const hash = window.location.hash || "";
        window.location.replace(targetLang + "/" + hash);
    }

    function initLanguageSwitcher() {
        const pageLang = (document.body && document.body.getAttribute("data-page-lang")) || "en";

        document.querySelectorAll(".lang-btn[data-lang]").forEach(function (link) {
            link.addEventListener("click", function (event) {
                const chosen = link.getAttribute("data-lang");
                if (chosen !== "el" && chosen !== "en") return;

                saveLang(chosen);

                if (chosen === pageLang) {
                    event.preventDefault();
                    return;
                }

                const href = link.getAttribute("href");
                const hash = window.location.hash || "";
                if (href && hash) {
                    event.preventDefault();
                    window.location.assign(href + hash);
                }
            });
        });
    }

    function initCookieBanner() {
        const banner = document.getElementById("cookie-banner");
        const acceptBtn = document.getElementById("cookie-accept-btn");
        const essentialBtn = document.getElementById("cookie-essential-btn");
        const settingsTrigger = document.getElementById("cookie-settings-trigger");

        if (!banner) return;

        const pageLang = (document.body && document.body.getAttribute("data-page-lang")) || "en";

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
                saveLang(pageLang);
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
        const defaultLabel = copyBtn.getAttribute("data-copy-label") || "Copy page link";
        const copiedLabel = copyBtn.getAttribute("data-copied-label") || "Link copied!";
        let resetTimer;

        copyBtn.addEventListener("click", async function () {
            const url = copyBtn.getAttribute("data-url") || window.location.href;

            try {
                await navigator.clipboard.writeText(url);
                copyBtn.setAttribute("data-copied", "true");
                if (label) label.textContent = copiedLabel;
            } catch {
                copyBtn.setAttribute("data-copied", "true");
                if (label) label.textContent = "tzoitzoi.com";
            }

            clearTimeout(resetTimer);
            resetTimer = setTimeout(function () {
                copyBtn.removeAttribute("data-copied");
                if (label) label.textContent = defaultLabel;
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

    handleRootRedirect();
    initLanguageSwitcher();
    initCookieBanner();
    initCopyLinkButton();
    initScrollReveal();
})();
