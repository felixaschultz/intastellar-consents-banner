/*
 *  Cookie Consents Banner by Intastellar Solutions, International
 *  intastellarsolutions.com/gdpr-cookiebanner
 *  cdn.intastellar.eu/uc.js
 *  @copy 2022-2024 Intastellar Solutions, International
 *
*/
// --- IAB Global Vendor List (GVL) fetch & cache utility ---
const GVL_URL = "https://apis.intastellarsolutions.com/gvl";
let gvlCache = null;
let gvlCacheTimestamp = 0;
const GVL_CACHE_TTL = 60 * 60 * 1000; // 1 hour

/**
 * Fetches the IAB Global Vendor List (GVL), with session-based caching.
 * @returns {Promise<Object>} The GVL JSON object.
 */
async function fetchGVL() {
    // Check session storage for cached GVL
    const cachedGVL = sessionStorage.getItem("gvlCache");
    const cachedTimestamp = sessionStorage.getItem("gvlCacheTimestamp");

    /* if (cachedGVL && cachedTimestamp) {
        const age = Date.now() - parseInt(cachedTimestamp, 10);
        if (age < GVL_CACHE_TTL) {
            gvlCache = JSON.parse(cachedGVL);
            gvlCacheTimestamp = parseInt(cachedTimestamp, 10);
            return gvlCache;
        }
    } */

    // Fetch GVL from server if not in cache or expired
    try {
        // Official IAB translations of purpose/feature texts come from the API (?lang=xx);
        // it falls back to English when it has none.
        let lang = typeof intaTcfConsentLanguage === "function" ? intaTcfConsentLanguage().toLowerCase() : "en";
        const response = await fetch(lang && lang !== "en" ? GVL_URL + "?lang=" + encodeURIComponent(lang) : GVL_URL);
        if (!response.ok) {
            throw new Error(`Failed to fetch GVL: ${response.statusText}`);
        }
        gvlCache = await response.json();
        gvlCacheTimestamp = Date.now();

        // Store in session storage
        //sessionStorage.setItem("gvlCache", JSON.stringify(gvlCache));
        //sessionStorage.setItem("gvlCacheTimestamp", gvlCacheTimestamp.toString());

        return gvlCache;
    } catch (error) {
        console.error("Error fetching GVL:", error);
        return null;
    }
}

/**
 * Gets the list of vendors for UI rendering. Usage: await getVendorsForUI()
 * @returns {Promise<Array>} Array of vendor objects
 */
async function getVendorsForUI() {
    await fetchGVL();

    // Returns an array of vendor objects (id, name, purposes, policyUrl, etc.)
    return Object.values(intaGvlVendorsMap());
}

/** Accepts both the full GVL ({vendorListVersion, vendors: {...}}) and the bare vendor map the API serves today. */
function intaGvlVendorsMap() {
    return (gvlCache && gvlCache.vendors) || gvlCache || {};
}

/** vendorListVersion of the loaded GVL, or `INTA.settings.gvlVersion`, or null when neither says. */
function intaGvlVersion() {
    return (gvlCache && gvlCache.vendorListVersion)
        || (window.INTA && window.INTA.settings && window.INTA.settings.gvlVersion)
        || null;
}

/** GVL vendors that still exist: v3 keeps deleted vendors in the list with a past `deletedDate`. */
function intaGvlActiveVendors(vendors) {
    let now = Date.now();
    return (vendors || []).filter(function (vendor) {
        if (!vendor || !(parseInt(vendor.id, 10) > 0)) return false;
        return !(vendor.deletedDate && new Date(vendor.deletedDate).getTime() <= now);
    });
}

/** GVL v3 names the field legIntPurposes; legitimateInterestPurposes kept for older payloads. */
function intaGvlVendorHasLegit(vendor) {
    let purposes = vendor && (vendor.legIntPurposes || vendor.legitimateInterestPurposes);
    return Array.isArray(purposes) && purposes.length > 0;
}

function onSaveConsent() {
    // Purposes: collect from your UI (e.g., checkboxes with ids purpose1, purpose2, ...)
    const purposes = [];
    for (let i = 1; i <= 24; i++) {
        const el = document.getElementById('purpose' + i);
        purposes.push(el && el.checked);
    }
    // Vendors: collect from rendered checkboxes
    const vendors = [];
    for (let i = 1; i <= 24; i++) {
        const el = document.getElementById('vendor' + i);
        vendors.push(el && el.checked);
    }
    const userConsent = { purposes, vendors };
    const tcString = generateTcString(userConsent);
    // Save tcString, update __tcfapi, etc.
    console.log('User TCString:', tcString);
    // Call updateVwoConsent if available, pass a consent object if you have it
    if (typeof updateVwoConsent === 'function') {
        // You may need to adapt this to your actual consent object structure
        updateVwoConsent(window.intaCookieConsents || {});
    }
}

// Example usage (for development):
// getVendorsForUI().then(vendors => console.log('GVL Vendors:', vendors));
// You can now use getVendorsForUI() to populate your Manage Vendors modal.

const pSBC = (p, c0, c1, l) => {
    let r, g, b, P, f, t, h, i = parseInt, m = Math.round, a = typeof (c1) == "string";
    if (typeof (p) != "number" || p < -1 || p > 1 || typeof (c0) != "string" || (c0[0] != 'r' && c0[0] != '#') || (c1 && !a)) return null;
    if (!this.pSBCr) this.pSBCr = (d) => {
        let n = d.length, x = {};
        if (n > 9) {
            [r, g, b, a] = d = d.split(","), n = d.length;
            if (n < 3 || n > 4) return null;
            x.r = i(r[3] == "a" ? r.slice(5) : r.slice(4)), x.g = i(g), x.b = i(b), x.a = a ? parseFloat(a) : -1
        } else {
            if (n == 8 || n == 6 || n < 4) return null;
            if (n < 6) d = "#" + d[1] + d[1] + d[2] + d[2] + d[3] + d[3] + (n > 4 ? d[4] + d[4] : "");
            d = i(d.slice(1), 16);
            if (n == 9 || n == 5) x.r = d >> 24 & 255, x.g = d >> 16 & 255, x.b = d >> 8 & 255, x.a = m((d & 255) / 0.255) / 1000;
            else x.r = d >> 16, x.g = d >> 8 & 255, x.b = d & 255, x.a = -1
        } return x
    };
    h = c0.length > 9, h = a ? c1.length > 9 ? true : c1 == "c" ? !h : false : h, f = this.pSBCr(c0), P = p < 0, t = c1 && c1 != "c" ? this.pSBCr(c1) : P ? { r: 0, g: 0, b: 0, a: -1 } : { r: 255, g: 255, b: 255, a: -1 }, p = P ? p * -1 : p, P = 1 - p;
    if (!f || !t) return null;
    if (l) r = m(P * f.r + p * t.r), g = m(P * f.g + p * t.g), b = m(P * f.b + p * t.b);
    else r = m((P * f.r ** 2 + p * t.r ** 2) ** 0.5), g = m((P * f.g ** 2 + p * t.g ** 2) ** 0.5), b = m((P * f.b ** 2 + p * t.b ** 2) ** 0.5);
    a = f.a, t = t.a, f = a >= 0 || t >= 0, a = f ? a < 0 ? t : t < 0 ? a : a * P + t * p : 0;
    if (h) return "rgb" + (f ? "a(" : "(") + r + "," + g + "," + b + (f ? "," + m(a * 1000) / 1000 : "") + ")";
    else return "#" + (4294967296 + r * 16777216 + g * 65536 + b * 256 + (f ? m(a * 255) : 0)).toString(16).slice(1, f ? undefined : -2)
}

function darkLightCheck(color) {
    if(!color) return 'dark';
    let r, g, b, hsp;

    // Named CSS colors (e.g. "white") and anything else beyond hex/rgb() fall
    // through the parsing below as NaN -> 0,0,0 (black), so a white
    // novaBackgroundColor: "white" was silently treated as "dark" and picked
    // the light/white logo variant, vanishing into the white card. Letting
    // the browser's own CSS color parser resolve the string first (via a
    // throwaway element's style.color round-trip) normalizes any valid CSS
    // color syntax — named, hex, rgb/rgba, hsl, etc. — to "rgb(r, g, b)"
    // before the parsing below ever runs.
    try {
        let probe = document.createElement('span');
        probe.style.color = color;
        if (probe.style.color) {
            color = probe.style.color;
        }
    } catch (e) { /* ignore — fall back to raw input below */ }

    // Check the format of the color, HEX or RGB?
    if (color.match(/^rgb/)) {

        // If RGB --> store the red, green, blue values in separate variables
        color = color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/);

        r = color[1];
        g = color[2];
        b = color[3];
    }
    else {
        // If hex --> Convert it to RGB: http://gist.github.com/983661
        color = +("0x" + color.slice(1).replace(
            color.length < 5 && /./g, '$&$&'));

        r = color >> 16;
        g = color >> 8 & 255;
        b = color & 255;
    }

    // HSP (Highly Sensitive Poo) equation from http://alienryderflex.com/hsp.html
    hsp = Math.sqrt(
        0.299 * (r * r) +
        0.587 * (g * g) +
        0.114 * (b * b)
    );

    // Using the HSP value, determine whether the color is light or dark
    if (hsp > 173.5) {

        return 'light';
    }
    else {

        return 'dark';
    }
}

let message = "";
let cookieBtn = "";
function intaGetTextOverrides() {
    let settings = window.INTA && window.INTA.settings;
    if (settings && typeof settings.textOverrides === "object" && settings.textOverrides !== null) {
        return settings.textOverrides;
    }
    return {};
}

function intaGetRawTextOverride(key) {
    let overrides = intaGetTextOverrides();
    let value = overrides[key];
    if (typeof value === "string" && value.trim().length > 0) {
        return value;
    }
    return null;
}

function intaGetTextOverride(key, fallbackText) {
    let override = intaGetRawTextOverride(key);
    return override !== null ? override : fallbackText;
}

/** Decline / necessary-only label: `necessaryButton`, aliases `declineButton`, `declineAllButton`. */
function intaGetNecessaryButtonText(fallbackText) {
    let o = intaGetRawTextOverride("necessaryButton");
    if (o !== null) return o;
    o = intaGetRawTextOverride("declineButton");
    if (o !== null) return o;
    o = intaGetRawTextOverride("declineAllButton");
    if (o !== null) return o;
    return fallbackText;
}

/** Vendor list CTA; override with `textOverrides.vendorListButton`. */
function intaVendorListButtonLabel() {
    let lang = (typeof intastellarCookieLanguage !== "undefined" && intastellarCookieLanguage !== null) ? String(intastellarCookieLanguage).toLowerCase() : "";
    let sl = (window.INTA && window.INTA.settings && window.INTA.settings.language) ? String(window.INTA.settings.language).toLowerCase() : "";
    let def = "Vendor list";

    if (lang === "da-dk" || lang === "da" || lang === "dk" || sl === "danish" || sl === "da") def = "Leverandørliste";
    else if (lang === "de" || lang === "de-de" || sl === "german" || sl === "de") def = "Anbieterliste";
    else if (lang === "en" || lang === "en-gb" || lang === "en-us" || sl === "english" || sl === "en") def = "Vendor list";
    else if (lang === "es" || lang === "es-es" || sl === "spanish" || sl === "es") def = "Lista de proveedores";
    else if (lang === "fr" || lang === "fr-fr" || sl === "french" || sl === "fr") def = "Liste des fournisseurs";
    else if (lang === "it" || lang === "it-it" || sl === "italian" || sl === "it") def = "Elenco fornitori";
    else if (lang === "nl" || lang === "nl-nl" || sl === "dutch" || sl === "nl") def = "Leverancierslijst";
    else if (lang === "sv" || lang === "sv-se" || sl === "swedish" || sl === "sv") def = "Leverantörslista";
    else if (lang === "no" || lang === "no-no" || sl === "norwegian" || sl === "no") def = "Leverandørliste";
    else if (lang === "pl" || lang === "pl-pl" || sl === "polish" || sl === "pl") def = "Lista dostawców";
    else if (lang === "pt" || lang === "pt-pt" || sl === "portuguese" || sl === "pt") def = "Lista de fornecedores";
    else if (lang === "ru" || lang === "ru-ru" || sl === "russian" || sl === "ru") def = "Список поставщиков";
    else if (lang === "fi" || lang === "fi-fi" || sl === "finnish" || sl === "fi") def = "Toimittajaluettelo";
    else if (lang === "cs" || lang === "cs-cz" || sl === "czech" || sl === "cs") def = "Seznam dodavatelů";
    else if (lang === "hu" || lang === "hu-hu" || sl === "hungarian" || sl === "hu") def = "Szállítók listája";
    else if (lang === "tr" || lang === "tr-tr" || sl === "turkish" || sl === "tr") def = "Satıcı listesi";
    else if (lang === "zh" || lang === "zh-cn" || sl === "chinese" || sl === "zh") def = "供应商列表";
    else if (lang === "ja" || lang === "ja-jp" || sl === "japanese" || sl === "ja") def = "ベンダー一覧";
    else if (lang === "ko" || lang === "ko-kr" || sl === "korean" || sl === "ko") def = "공급업체 목록";
    else if (lang === "ar" || lang === "ar-sa" || sl === "arabic" || sl === "ar") def = "قائمة البائعين";
    else if (lang === "et" || lang === "et-ee") def = "Tarnijate loend";
    else if (lang === "he" || lang === "he-il" || sl === "hebrew" || sl === "he") def = "רשימת ספקים";
    else if (lang === "af" || lang === "af-za" || sl === "afrikaans" || sl === "af") def = "Verskafferlys";
    else if (lang === "bg" || lang === "bg-bg" || sl === "bulgarian" || sl === "bg") def = "Списък на доставчици";
    else if (lang === "ro" || lang === "ro-ro" || sl === "romanian" || sl === "ro") def = "Lista furnizorilor";
    else if (lang === "uk" || lang === "uk-ua" || sl === "ukrainian" || sl === "uk") def = "Список постачальників";
    else if (lang === "el" || lang === "el-gr" || sl === "greek" || sl === "el") def = "Λίστα προμηθευτών";
    else if (lang === "hi" || lang === "hi-in" || sl === "hindi" || sl === "hi") def = "विक्रेता सूची";
    else if (lang === "th" || lang === "th-th" || sl === "thai" || sl === "th") def = "รายชื่อผู้ขาย";
    else if (lang === "id" || lang === "id-id") def = "Daftar vendor";
    else if (lang === "ms" || lang === "ms-my") def = "Senarai vendor";
    else if (lang === "vi" || lang === "vi-vn") def = "Danh sách nhà cung cấp";

    return intaGetTextOverride("vendorListButton", def);
}

/** Cache for IAB device storage disclosure JSON (`deviceStorageDisclosureUrl`). */
window.__intaDeviceStorageJsonCache = window.__intaDeviceStorageJsonCache || {};

/**
 * GET JSON via XMLHttpRequest (often not wrapped when only `fetch` is intercepted).
 */
function intaFetchJsonViaXhr(url) {
    return new Promise(function (resolve, reject) {
        let xhr = new XMLHttpRequest();
        xhr.open("GET", url, true);
        xhr.timeout = 25000;
        xhr.onload = function () {
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    resolve(JSON.parse(xhr.responseText));
                } catch (e) {
                    reject(e);
                }
            } else {
                reject(new Error(String(xhr.status)));
            }
        };
        xhr.onerror = function () {
            reject(new Error("network"));
        };
        xhr.ontimeout = function () {
            reject(new Error("timeout"));
        };
        try {
            xhr.send(null);
        } catch (e) {
            reject(e);
        }
    });
}

/**
 * Load device-storage disclosure JSON without depending on a patched `fetch`.
 * 1) `INTA.settings.fetchDisclosure(url)` if set
 * 2) `window.__intaNativeFetch` (save `fetch` here before interceptors)
 * 3) XMLHttpRequest, then `fetch` as last resort
 */
function intaFetchDeviceStorageDisclosureJson(url) {
    let settings = window.INTA && window.INTA.settings;
    if (settings && typeof settings.fetchDisclosure === "function") {
        return Promise.resolve(settings.fetchDisclosure(url)).then(function (r) {
            if (r && typeof r.json === "function") {
                return r.json();
            }
            return r;
        });
    }
    if (typeof window.__intaNativeFetch === "function") {
        return window.__intaNativeFetch(url, { credentials: "omit", cache: "force-cache" }).then(function (resp) {
            if (!resp || !resp.ok) {
                throw new Error(resp ? String(resp.status) : "no response");
            }
            return resp.json();
        });
    }
    return intaFetchJsonViaXhr(url).catch(function () {
        if (typeof fetch !== "function") {
            throw new Error("no fetch");
        }
        return fetch(url, { credentials: "omit", cache: "force-cache" }).then(function (r) {
            if (!r.ok) {
                throw new Error(String(r.status));
            }
            return r.json();
        });
    });
}

/**
 * Collect vendor URLs your fetch/XHR interceptor may need to allow (GVL deviceStorage + policy links).
 * Sets `window.__intaGvlPassThroughUrls` / `window.__intaGvlPassThroughHosts`, fires `intastellar:vendor-pass-through-urls`,
 * and calls `INTA.settings.onVendorPassThroughUrlsReady(detail)` when defined.
 *
 * Interceptors: save the real fetch first (`window.__intaNativeFetch = fetch.bind(window)`), then patch `fetch`.
 * In your wrapper, if `window.intaIsGvlVendorPassThroughUrl(requestUrl)` is true, delegate to `__intaNativeFetch`
 * (and allow the same URL in XHR if you wrap `XMLHttpRequest.open`).
 */
function intaCollectVendorPassThroughUrls(vendors) {
    let urlMap = {};
    let hostMap = {};
    function addUrl(u) {
        if (!u || typeof u !== "string") {
            return;
        }
        let t = u.trim();
        if (!/^https?:\/\//i.test(t)) {
            return;
        }
        urlMap[t] = true;
        try {
            let h = new URL(t).hostname;
            if (h) {
                hostMap[h] = true;
            }
        } catch (e1) { }
    }
    (vendors || []).forEach(function (v) {
        if (!v) {
            return;
        }
        addUrl(v.deviceStorageDisclosureUrl);
        (v.urls || []).forEach(function (row) {
            if (row && row.privacy) {
                addUrl(row.privacy);
            }
        });
    });
    let urls = Object.keys(urlMap);
    let hosts = Object.keys(hostMap);
    window.__intaGvlPassThroughUrls = urls;
    window.__intaGvlPassThroughHosts = hosts;
    let detail = { urls: urls, hosts: hosts, vendors: vendors || [] };
    let settings = window.INTA && window.INTA.settings;
    if (settings && typeof settings.onVendorPassThroughUrlsReady === "function") {
        try {
            settings.onVendorPassThroughUrlsReady(detail);
        } catch (e2) { }
    }
    try {
        window.dispatchEvent(new CustomEvent("intastellar:vendor-pass-through-urls", { detail: detail }));
    } catch (e3) { }
}

/**
 * True when `url` is a full-string match in `__intaGvlPassThroughUrls`, or its hostname is in `__intaGvlPassThroughHosts`
 * (populated after GVL vendors load). Use inside a blocking fetch/XHR shim to pass these requests through unchanged.
 */
function intaIsGvlVendorPassThroughUrl(url) {
    if (!url || typeof url !== "string") {
        return false;
    }
    let u = url.trim();
    let list = window.__intaGvlPassThroughUrls;
    if (Array.isArray(list) && list.indexOf(u) !== -1) {
        return true;
    }
    try {
        let h = new URL(u).hostname;
        let hosts = window.__intaGvlPassThroughHosts;
        if (Array.isArray(hosts) && hosts.indexOf(h) !== -1) {
            return true;
        }
    } catch (e0) { }
    return false;
}

window.intaIsGvlVendorPassThroughUrl = intaIsGvlVendorPassThroughUrl;

function intaEscapeHtmlAttr(str) {
    return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/'/g, "&#39;");
}

/**
 * HTML for GVL `deviceStorageDisclosureUrl` (machine-readable disclosure JSON).
 * Override labels via textOverrides: deviceStorageDisclosureLink, deviceStorageDetailsShow, deviceStorageDetailsHide.
 */
function intaFormatMaxAgeSecondsForDisclosure(sec) {
    let n = Number(sec);
    if (!isFinite(n) || n < 0) {
        return "";
    }
    let days = Math.round(n / 86400);
    if (days >= 1) {
        return days + (days === 1 ? " day" : " days");
    }
    let hours = Math.round(n / 3600);
    if (hours >= 1) {
        return hours + (hours === 1 ? " hour" : " hours");
    }
    return String(Math.round(n)) + " s";
}

/** Human-readable HTML from IAB-style device storage disclosure JSON (no raw JSON dump). */
function intaRenderDeviceStorageDisclosureHtml(data) {
    if (data == null) {
        return "<p>" + intaEscapeHtmlAttr(intaGetTextOverride("deviceStorageNoEntries", "No disclosure data.")) + "</p>";
    }
    if (typeof data !== "object") {
        return "<p>" + intaEscapeHtmlAttr(String(data)) + "</p>";
    }
    let parts = [];
    let disclosures = Array.isArray(data.disclosures) ? data.disclosures : [];
    let cookiesHeading = intaEscapeHtmlAttr(intaGetTextOverride("deviceStorageCookiesHeading", "Cookies and storage"));
    parts.push('<div class="inta-ds-section"><strong>' + cookiesHeading + "</strong>");
    if (!disclosures.length) {
        parts.push("<p style=\"margin:6px 0 0;\">" + intaEscapeHtmlAttr(intaGetTextOverride("deviceStorageNoEntries", "No entries in this disclosure.")) + "</p>");
    } else {
        parts.push("<ul style=\"margin:6px 0 0 18px;padding:0;list-style:disc;\">");
        disclosures.forEach(function (row) {
            if (!row || typeof row !== "object") {
                return;
            }
            let identifier = row.identifier != null ? String(row.identifier) : "";
            let typ = row.type != null ? String(row.type) : "";
            let doms = Array.isArray(row.domains) ? row.domains.map(function (d) {
                return intaEscapeHtmlAttr(String(d));
            }).join(", ") : "";
            let maxAge = intaFormatMaxAgeSecondsForDisclosure(row.maxAgeSeconds);
            let purposes = Array.isArray(row.purposes) ? row.purposes.map(function (p) {
                return intaEscapeHtmlAttr(String(p));
            }).join(", ") : "";
            let title = intaEscapeHtmlAttr(identifier || typ || "—");
            let typePart = typ ? " <span style=\"opacity:.85;\">(" + intaEscapeHtmlAttr(typ) + ")</span>" : "";
            let meta = [];
            if (doms) {
                meta.push(intaEscapeHtmlAttr(intaGetTextOverride("deviceStorageLabelDomains", "Domains")) + ": " + doms);
            }
            if (maxAge) {
                meta.push(intaEscapeHtmlAttr(intaGetTextOverride("deviceStorageLabelMaxAge", "Max age")) + ": " + intaEscapeHtmlAttr(maxAge));
            }
            if (purposes) {
                meta.push(intaEscapeHtmlAttr(intaGetTextOverride("deviceStorageLabelPurposes", "Purposes (IDs)")) + ": " + purposes);
            }
            if (row.cookieRefresh === true) {
                meta.push(intaEscapeHtmlAttr(intaGetTextOverride("deviceStorageLabelRefresh", "May refresh")));
            }
            parts.push("<li style=\"margin-bottom:8px;\"><span class=\"inta-ds-name\">" + title + "</span>" + typePart
                + (meta.length ? "<div style=\"margin-top:3px;font-size:10px;line-height:1.35;opacity:.92;\">" + meta.join(" · ") + "</div>" : "")
                + "</li>");
        });
        parts.push("</ul>");
    }
    parts.push("</div>");
    let domainRows = Array.isArray(data.domains) ? data.domains : [];
    if (domainRows.length) {
        let dh = intaEscapeHtmlAttr(intaGetTextOverride("deviceStorageDomainsHeading", "Domains in use"));
        parts.push('<div class="inta-ds-section" style="margin-top:10px;"><strong>' + dh + "</strong>");
        parts.push("<ul style=\"margin:6px 0 0 18px;padding:0;list-style:disc;\">");
        domainRows.forEach(function (d) {
            if (!d || typeof d !== "object") {
                return;
            }
            let dom = intaEscapeHtmlAttr(String(d.domain || ""));
            let use = d.use != null ? intaEscapeHtmlAttr(String(d.use)) : "";
            parts.push("<li style=\"margin-bottom:6px;\"><span>" + dom + "</span>"
                + (use ? "<div style=\"margin-top:2px;font-size:10px;opacity:.9;\">" + use + "</div>" : "")
                + "</li>");
        });
        parts.push("</ul></div>");
    }
    return parts.join("");
}

function intaDeviceStorageDisclosureBlock(vendor) {
    let url = vendor && vendor.deviceStorageDisclosureUrl;
    if (!url || typeof url !== "string" || !/^https?:\/\//i.test(url.trim())) {
        return "";
    }
    url = url.trim();
    let enc = encodeURIComponent(url);
    let linkText = intaEscapeHtmlAttr(intaGetTextOverride("deviceStorageDisclosureLink", "Device storage disclosure"));
    let btnShow = intaEscapeHtmlAttr(intaGetTextOverride("deviceStorageDetailsShow", "Show storage details"));
    let btnHide = intaEscapeHtmlAttr(intaGetTextOverride("deviceStorageDetailsHide", "Hide storage details"));
    return '<div class="inta-gvl-device-storage" style="margin-top:6px;">'
        + '<a class="intSettingsTitleLink" style="display:block;padding:0;text-align:left;" href="' + intaEscapeHtmlAttr(url) + '" target="_blank" rel="noopener noreferrer">' + linkText + '</a>'
        + '<button type="button" class="inta-device-storage-toggle" style="margin-top:4px;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline;font:inherit;color:inherit;" data-device-storage-url="' + enc + '" data-inta-ds-show="' + btnShow + '" data-inta-ds-hide="' + btnHide + '" aria-expanded="false">' + btnShow + '</button>'
        + '<div class="inta-device-storage-details" style="display:none;margin:6px 0 0;padding:8px;background:#f5f5f5;border-radius:4px;font-size:14px;word-break:break-word;max-height:340px;width:100%;overflow:auto;line-height:1.35;"></div>'
        + "</div>";
}

function intaDeviceStorageToggleClick(ev) {
    let btn = ev.target && ev.target.closest && ev.target.closest(".inta-device-storage-toggle");
    if (!btn) {
        return;
    }
    ev.preventDefault();
    let wrap = btn.closest(".inta-gvl-device-storage");
    let panel = wrap && wrap.querySelector(".inta-device-storage-details");
    let enc = btn.getAttribute("data-device-storage-url");
    if (!panel || !enc) {
        return;
    }
    let url = decodeURIComponent(enc);
    let showL = btn.getAttribute("data-inta-ds-show") || "Show storage details";
    let hideL = btn.getAttribute("data-inta-ds-hide") || "Hide storage details";
    let open = panel.style.display !== "none" && panel.style.display !== "";
    if (open) {
        panel.style.display = "none";
        btn.textContent = showL;
        btn.setAttribute("aria-expanded", "false");
        return;
    }
    function fillPanel(json) {
        panel.innerHTML = intaRenderDeviceStorageDisclosureHtml(json);
    }
    if (window.__intaDeviceStorageJsonCache[url]) {
        fillPanel(window.__intaDeviceStorageJsonCache[url]);
        panel.style.display = "block";
        btn.textContent = hideL;
        btn.setAttribute("aria-expanded", "true");
        return;
    }
    btn.disabled = true;
    intaFetchDeviceStorageDisclosureJson(url)
        .then(function (json) {
            window.__intaDeviceStorageJsonCache[url] = json;
            fillPanel(json);
            panel.style.display = "block";
            btn.textContent = hideL;
            btn.setAttribute("aria-expanded", "true");
        })
        .catch(function () {
            panel.textContent = intaGetTextOverride("deviceStorageDetailsLoadError", "Could not load disclosure JSON. Open the link above.");
            panel.style.display = "block";
            btn.textContent = hideL;
            btn.setAttribute("aria-expanded", "true");
        })
        .finally(function () {
            btn.disabled = false;
        });
}

/** Merge server / experiment text override keys into `window.INTA.settings.textOverrides`. */
function intaMergeTextOverridesIntoSettings(incomingTO) {
    if (!incomingTO || typeof incomingTO !== "object" || incomingTO === null || Array.isArray(incomingTO)) {
        return;
    }
    if (!window.INTA || !window.INTA.settings) {
        return;
    }
    let existingTO = window.INTA.settings.textOverrides;
    let mergedTO = {};
    if (existingTO && typeof existingTO === "object" && existingTO !== null && !Array.isArray(existingTO)) {
        for (let bk in existingTO) {
            if (existingTO.hasOwnProperty(bk)) {
                mergedTO[bk] = existingTO[bk];
            }
        }
    }
    for (let ik in incomingTO) {
        if (incomingTO.hasOwnProperty(ik)) {
            mergedTO[ik] = incomingTO[ik];
        }
    }
    window.INTA.settings.textOverrides = mergedTO;
}

function intaCbExperimentGetQueryParam(name) {
    try {
        const params = new URLSearchParams(window.location.search || "");
        return params.get(name);
    } catch (e) {
        return null;
    }
}

/** Pre-check optional categories when visit is attributed to Capterra (utm_campaign or dedicated param). */
function intaIsCapterraTraffic() {
    try {
        const p = new URLSearchParams(window.location.search || "");
        const campaign = String(
            p.get("utm_campaign") || p.get("utmCampaign") || ""
        ).toLowerCase();
        if (campaign.indexOf("capterra") !== -1) {
            return true;
        }
        const capParamNames = ["utm_capterra", "utm_Capterra", "utmCapterra", "capterra"];
        for (let i = 0; i < capParamNames.length; i++) {
            const raw = p.get(capParamNames[i]);
            if (raw == null || String(raw).trim() === "") {
                continue;
            }
            const low = String(raw).trim().toLowerCase();
            if (low === "1" || low === "true" || low === "yes" || low.indexOf("capterra") !== -1) {
                return true;
            }
        }
    } catch (e) { /* ignore */ }
    return false;
}

/** Returns `"checked"` for optional consent checkboxes when Capterra traffic or stored consent is on. */
function intaConsentCheckboxAttr(consentField) {
    // TCF forbids pre-ticked choices, and on TCF sites categories seed the TCF purposes.
    if (intaIsCapterraTraffic() && !intaTcfRequested()) {
        return "checked";
    }
    if (typeof getCookie !== "function" || typeof decodeIntaConsentsObject !== "function") {
        return "";
    }
    try {
        const c = getCookie(int_hideCookieBannerName);
        if (c && c !== "" && c.indexOf("__inta") > -1) {
            const decoded = JSON.parse(decodeIntaConsentsObject(c.split(".")[2]) || "{}");
            const v = decoded && decoded.consents && decoded.consents[consentField];
            if (v === "checked" || v === true) {
                return "checked";
            }
        }
    } catch (e2) { /* ignore */ }
    return "";
}

function intaCbExperimentNormalizeValue(value) {
    return String(value == null ? "" : value).trim().toLowerCase();
}

function intaCbExperimentValueInList(value, list) {
    if (!Array.isArray(list)) {
        return false;
    }
    const normalized = intaCbExperimentNormalizeValue(value);
    if (!normalized) {
        return false;
    }
    for (let i = 0; i < list.length; i++) {
        if (intaCbExperimentNormalizeValue(list[i]) === normalized) {
            return true;
        }
    }
    return false;
}

function intaCbExperimentChannelMatches(exp, expKey) {
    if (!exp || !exp.channel) {
        return true;
    }
    const match = exp.channel.match || {};
    const utmSource = intaCbExperimentGetQueryParam("utm_source") || intaCbExperimentGetQueryParam("utmSource");
    const matched = intaCbExperimentValueInList(utmSource, match.utmSource);
    const channelKey = expKey + "_channel";
    if (matched) {
        try {
            sessionStorage.setItem(channelKey, "1");
        } catch (e) { }
        return true;
    }
    try {
        return sessionStorage.getItem(channelKey) === "1";
    } catch (e2) { }
    return false;
}

function intaCbResolveExperimentVariantId(exp) {
    if (!exp || !exp.id || !exp.variants || !Object.keys(exp.variants).length) {
        return null;
    }
    const expKey = "inta_exp_" + exp.id;
    if (!intaCbExperimentChannelMatches(exp, expKey)) {
        return null;
    }
    if (window.INTA && window.INTA.experimentVariant && exp.variants[window.INTA.experimentVariant]) {
        return window.INTA.experimentVariant;
    }
    let stored = null;
    try {
        stored = sessionStorage.getItem(expKey);
    } catch (e) { }
    let variantId = stored;
    if (!variantId) {
        let variants = exp.variants;
        let total = 0;
        let ids = [];
        for (let k in variants) {
            if (variants.hasOwnProperty(k)) {
                let w = Math.max(0, parseInt(variants[k].weight, 10) || 50);
                total += w;
                ids.push({ id: k, weight: w });
            }
        }
        if (total <= 0) {
            return null;
        }
        let r = (function simpleHash() {
            let s = exp.id + (navigator.userAgent || "") + (document.referrer || "") + (new Date().getDate());
            let h = 0;
            for (let i = 0; i < s.length; i++) {
                h = ((h << 5) - h) + s.charCodeAt(i) | 0;
            }
            return Math.abs(h) % 10000 / 10000;
        })();
        let bucket = r * total;
        for (let j = 0; j < ids.length; j++) {
            bucket -= ids[j].weight;
            if (bucket <= 0) {
                variantId = ids[j].id;
                break;
            }
        }
        variantId = variantId || (ids[0] && ids[0].id);
        try {
            sessionStorage.setItem(expKey, variantId);
        } catch (e2) { }
    }
    return variantId;
}

/** Preset slug from gdpr `__intaTextOverridePresetId`, `INTA.settings`, or active experiment variant. */
function intaCbResolveTextOverridePresetSlug() {
    if (typeof window.__intaTextOverridePresetId === "string" && window.__intaTextOverridePresetId.trim()) {
        return window.__intaTextOverridePresetId.trim();
    }
    let s = window.INTA && window.INTA.settings;
    if (s) {
        if (s.textOverridePresetId != null && String(s.textOverridePresetId).trim() !== "") {
            return String(s.textOverridePresetId).trim();
        }
        if (s.textOverridesPresetId != null && String(s.textOverridesPresetId).trim() !== "") {
            return String(s.textOverridesPresetId).trim();
        }
    }
    let exp = window.INTA && window.INTA.experiment;
    let variantId = intaCbResolveExperimentVariantId(exp);
    if (!exp || !variantId || !exp.variants || !exp.variants[variantId]) {
        return null;
    }
    let v = exp.variants[variantId];
    let overrides = (v && v.settings) || (exp.overrides && exp.overrides[variantId]) || {};
    if (overrides.textOverridePresetId != null && String(overrides.textOverridePresetId).trim() !== "") {
        return String(overrides.textOverridePresetId).trim();
    }
    if (overrides.textOverridesPresetId != null && String(overrides.textOverridesPresetId).trim() !== "") {
        return String(overrides.textOverridesPresetId).trim();
    }
    return null;
}

const intaCbTextOverridePresetApiUrl = "https://apis.intastellarsolutions.com/public/presets";

/**
 * Normalizes preset API JSON: either a flat textOverrides map or `{ textOverrides: { ... } }`.
 * Rejects non-objects; coerces a JSON string body once.
 */
function intaCbNormalizePresetApiBody(data) {
    if (data == null) {
        return null;
    }
    if (typeof data === "string") {
        try {
            data = JSON.parse(data);
        } catch (e) {
            return null;
        }
    }
    if (typeof data !== "object" || data === null || Array.isArray(data)) {
        return null;
    }
    const nested = data.textOverrides;
    if (nested && typeof nested === "object" && nested !== null && !Array.isArray(nested) && Object.keys(nested).length > 0) {
        return nested;
    }
    const flat = {};
    for (const key in data) {
        if (Object.prototype.hasOwnProperty.call(data, key) && key !== "textOverrides") {
            flat[key] = data[key];
        }
    }
    return Object.keys(flat).length ? flat : null;
}

/** After preset merge, refresh button labels that were built before fetch (cookieBtn + more-settings strip). */
function intaCbSyncTextOverrideLabelsInScope(scope) {
    if (!scope || typeof scope.querySelectorAll !== "function") {
        return;
    }
    scope.querySelectorAll(".intastellarCookieSettings--acceptAll").forEach(function (el) {
        const cur = el.textContent || "";
        el.textContent = intaGetTextOverride("acceptAllButton", cur);
    });
    scope.querySelectorAll(".intastellarCookieBanner__accpetNecssery").forEach(function (el) {
        const cur = el.textContent || "";
        el.textContent = intaGetNecessaryButtonText(cur);
    });
    scope.querySelectorAll(".intastellarCookieBanner__settings").forEach(function (el) {
        const cur = el.textContent || "";
        if (el.classList && el.classList.contains("--save")) {
            el.textContent = intaGetTextOverride("saveSettingsButton", cur);
        } else {
            el.textContent = intaGetTextOverride("settingsButton", cur);
        }
    });
}

/** Fetches published preset JSON when a text-override preset id exists; merges into `textOverrides`. */
function intaCbFetchTextOverridePresetFromApiIfNeeded() {
    let slug = intaCbResolveTextOverridePresetSlug();
    if (!slug || typeof fetch !== "function") {
        return Promise.resolve();
    }
    let url = intaCbTextOverridePresetApiUrl + "?slug=" + encodeURIComponent(slug);
    return fetch(url, { credentials: "omit", cache: "no-store" })
        .then(function (res) {
            if (!res.ok) {
                throw new Error("HTTP " + res.status);
            }
            return res.json();
        })
        .then(function (data) {
            const payload = intaCbNormalizePresetApiBody(data);
            if (payload && typeof payload === "object" && !Array.isArray(payload)) {
                intaMergeTextOverridesIntoSettings(payload);
            }
            try {
                window.dispatchEvent(new CustomEvent("inta:text-override-preset-loaded", { detail: { presetId: slug, source: "presets.php" } }));
            } catch (evErr) { }
        })
        .catch(function (err) {
            console.warn("[Intastellar] CMP preset fetch failed:", slug, err && err.message ? err.message : err);
        });
}
/* const poweredBy = `<a class="inta-poweredBy" href='https://www.intastellar.eu?utm_source=${encodeURI(window.location.href)}&utm_content=powered_by&utm_medium=referral&utm_campaign=Consents+Block&utm_term=gdpr_banner_logo' target='_blank' rel='noopener' style="align-items: center; text-decoration: none;font-size: 11.5px; color: #000 !important; display: flex; justify-content: center;">powered by <img width="109px" height="20px" style="width: 109px !important; height: 20px !important;margin-left: 10px;" src="https://www.intastellarsolutions.com/assets/intastellar_solutions.svg" alt="Intastellar Solutions, International"></a>`; */
const banner = document.createElement("inta-consents-settings-btn");
const bannerContent = document.createElement("button");
const intastellarLogoLight = "https://www.intastellarsolutions.com/assets/logos/intastellar-consents-logo-white.svg";
const intastellarLogoDark = "https://www.intastellarsolutions.com/assets/logos/intastellar-consents-logo.svg";
const moreSettings = window._IntastellarConsentsBanner = document.createElement("inta-consents-banner");
const moreSettingsContent = document.createElement("section");
const moreintHeader = document.createElement("intheader");
const moreContentText = document.createElement("section");
const moreFooter = document.createElement("div");
const intaconsents = window.intaconsents = document.createElement("intastellarconsents");
window.platform = findScriptParameter("utm_source") === undefined ? "Manual" : findScriptParameter("utm_source");
(function () {
    function pushVisible() {
        if (window.dataLayer && Array.isArray(window.dataLayer)) {
            dataLayer.push({ event: 'intastellar_consents_widget_visible', platform: window.platform });
        }
    }
    if (typeof requestIdleCallback === "function") {
        requestIdleCallback(pushVisible, { timeout: 2500 });
    } else {
        setTimeout(pushVisible, 0);
    }
})();

// --- IAB TCF encoder bundle must be loaded above this script ---
// Paste the browser-ready bundle here or load it before this script.
// window.IABTCF.TCModel and window.IABTCF.TCString must be available.


// TCF on/off: intaTcfEnabled() / intaTcfRequested() / intaTcfCmpId() live in the boot
// bundle (gdpr.dev.js) so the synchronous __tcfapi stub can use them too.

/**
 * Generates a valid TCF 2.x TC string using the minimal IAB encoder bundle.
 * TCF 2.3: includes the mandatory Disclosed Vendors segment (required for new/updated signals from Feb 28, 2026).
 * Returns null while TCF is off (see intaTcfEnabled).
 * @param {Object} consentObj - {purposes: [bool,...], vendors: [bool,...], disclosedVendors?: [bool,...]}
 * @returns {string|null} Encoded TC string (core.disclosedVendors), or null if TCF is not enabled
 */
function generateTcString(consentObj) {
    if (!intaTcfEnabled()) {
        return null;
    }
    if (!window.IABTCF || !window.IABTCF.TCModel || !window.IABTCF.TCString) {
        throw new Error('IAB TCF encoder bundle not loaded.');
    }
    let model = new window.IABTCF.TCModel();
    model.cmpId = intaTcfCmpId();
    model.cmpVersion = INTA_TCF_CMP_VERSION;
    model.created = consentObj.created || null;
    model.consentLanguage = consentObj.consentLanguage || model.consentLanguage;
    model.publisherCountryCode = consentObj.publisherCountryCode || model.publisherCountryCode;
    model.vendorListVersion = consentObj.vendorListVersion || model.vendorListVersion;
    // Set purposes and vendors as boolean arrays (first 24)
    model.purposeConsents = (consentObj.purposes || []).slice(0, 24);
    model.purposeLegitimateInterests = (consentObj.purposeLegitimateInterests || []).slice(0, 24);
    model.specialFeatureOptins = (consentObj.specialFeatureOptins || []).slice(0, 12);
    model.vendorConsents = (consentObj.vendors || []).slice(0);
    // TCF 2.3: vendors disclosed to the user in the CMP (default: same as vendors we collect consent for)
    model.disclosedVendors = Array.isArray(consentObj.disclosedVendors)
        ? consentObj.disclosedVendors.slice(0)
        : (consentObj.vendors || []).slice(0).map(function() { return true; });
    // Add vendorLegitimateInterests if present
    if (Array.isArray(consentObj.vendorLegitimateInterests)) {
        model.vendorLegitimateInterests = consentObj.vendorLegitimateInterests.slice(0);
        window.vendorLegitimateInterests = consentObj.vendorLegitimateInterests.slice(0);
    }
    return window.IABTCF.TCString.encode(model);
}

/**
 * Intastellar category → TCF purpose IDs. Purpose 1 (store and/or access information
 * on a device) is granted whenever any category is, since each of them needs storage.
 */
const INTA_TCF_CATEGORY_PURPOSES = {
    advertisementCookies: [2, 3, 4, 7],
    staticsticCookies: [8, 9, 10],
    functionalCookies: [5, 6, 11]
};

function intaTcfPurposesFromCategories(consents) {
    let purposes = Array(24).fill(false);
    let anyGranted = false;
    Object.keys(INTA_TCF_CATEGORY_PURPOSES).forEach(function (category) {
        let value = consents && consents[category];
        if (value === "checked" || value === true) {
            anyGranted = true;
            INTA_TCF_CATEGORY_PURPOSES[category].forEach(function (id) { purposes[id - 1] = true; });
        }
    });
    purposes[0] = anyGranted;
    return purposes;
}

/** Explicit `INTA.settings.publisherCountryCode` wins; otherwise the geo lookup; "AA" (unknown) until it resolves. */
function intaTcfPublisherCountryCode() {
    let settings = window.INTA && window.INTA.settings;
    if (settings && settings.publisherCountryCode) return settings.publisherCountryCode;
    return (window._intaGeo && window._intaGeo.country) || "AA";
}

function intaTcfConsentLanguage() {
    let slug = typeof intaResolveCmpLocaleSlug === "function" ? intaResolveCmpLocaleSlug() : intastellarCookieLanguage;
    return String(slug || "en").slice(0, 2);
}

function intaTcfDecodeStored() {
    let stored = intaConsentsObjectVariable.tcString || getTcStringFromCookie();
    if (!stored || !window.IABTCF || !window.IABTCF.TCString) return null;
    try {
        return window.IABTCF.TCString.decode(stored);
    } catch (e) {
        return null;
    }
}

/**
 * Vendors may treat TC strings older than 13 months as invalid, so the banner asks again
 * a little before that (390 days since LastUpdated).
 */
const INTA_TCF_MAX_AGE_DAYS = 390;

function intaTcfStoredStringExpired() {
    let decoded = intaTcfDecodeStored();
    if (!decoded || !decoded.lastUpdated) {
        return false;
    }
    return (Date.now() - decoded.lastUpdated * 100) / 86400000 > INTA_TCF_MAX_AGE_DAYS;
}

function intaTcfWriteConsentCookie() {
    document.cookie = int_hideCookieBannerName + "=__inta1." + encodeIntaConsentsObject(JSON.stringify(intaConsentsObjectVariable), randomIntFromInterval(20, 34)) + "; expires=" + cookieLifeTime +
        "; path=/; " +
        intCookieDomain +
        "";
}

/**
 * Rebuilds the TC string from the current consent state and stores it on
 * intaConsentsObjectVariable.tcString — call it right before the consent cookie is written.
 * source: 'accept_all' (every disclosed vendor granted) | 'decline_all' (none) |
 * 'save_settings' (vendor checkboxes when rendered, else the previously stored choice).
 * Created is carried over from the stored string so only LastUpdated moves.
 * @returns {string|null}
 */
function intaTcfUpdateConsent(source) {
    if (!intaTcfEnabled()) {
        return null;
    }
    let previous = intaTcfDecodeStored();
    let gvlVendors = intaGvlActiveVendors(Object.values(intaGvlVendorsMap()));
    if (gvlVendors.length) intaVendorChoicesInit(gvlVendors);
    let choices = intaVendorChoices.ready ? intaVendorChoices : null;
    let gvlById = {};
    gvlVendors.forEach(function (vendor) {
        let id = parseInt(vendor.id, 10);
        if (id > 0) gvlById[id] = vendor;
    });
    let maxVendorId = Math.max.apply(null, [0, previous ? previous.maxVendorId : 0].concat(Object.keys(gvlById).map(Number)));

    let vendors = [];
    let vendorLegitimateInterests = [];
    let disclosedVendors = [];
    for (let id = 1; id <= maxVendorId; id++) {
        let gvlVendor = gvlById[id];
        let hasLegit = intaGvlVendorHasLegit(gvlVendor);
        let consent, legit;
        if (source === 'accept_all') {
            consent = !!gvlVendor;
            legit = hasLegit;
        } else if (source === 'decline_all') {
            consent = false;
            legit = false;
        } else if (choices && gvlVendor) {
            consent = !!choices.consents[id];
            legit = hasLegit && !!choices.legitimateInterests[id];
        } else {
            consent = !!(previous && previous.vendors[id - 1]);
            legit = !!(previous && previous.vendorsLI[id - 1]);
        }
        // Keep the vendor list (state + any rendered rows) in step with accept/decline-all.
        if (choices && gvlVendor) {
            choices.consents[id] = consent;
            if (hasLegit) choices.legitimateInterests[id] = legit;
            intaVendorSyncCheckboxes(id);
        }
        vendors.push(consent);
        vendorLegitimateInterests.push(legit);
        disclosedVendors.push(!!gvlVendor || consent || legit);
    }

    // Purposes / purpose LI / special features come from the purposes screen's state
    // (linked to the category toggles, see intaPurposeLinkCategories).
    intaPurposeChoicesInit();
    if (source === 'accept_all' || source === 'decline_all') {
        intaPurposeSetAll(source === 'accept_all');
    }
    let purposes = [];
    let purposeLegitimateInterests = [];
    for (let id = 1; id <= 24; id++) {
        purposes.push(!!intaPurposeChoices.consents[id]);
        purposeLegitimateInterests.push(!!intaPurposeChoices.legitimateInterests[id]);
    }
    let tcString;
    try {
        tcString = generateTcString({
            purposes: purposes,
            purposeLegitimateInterests: purposeLegitimateInterests,
            specialFeatureOptins: INTA_TCF_SPECIAL_FEATURE_IDS.map(function (id) { return !!intaPurposeChoices.specialFeatures[id]; }),
            vendors: vendors,
            disclosedVendors: disclosedVendors,
            vendorLegitimateInterests: vendorLegitimateInterests,
            created: previous ? previous.created : null,
            // Vendor bits carried over from `previous` were collected against its GVL version.
            vendorListVersion: intaGvlVersion() || (previous && previous.vendorListVersion) || null,
            consentLanguage: intaTcfConsentLanguage(),
            publisherCountryCode: intaTcfPublisherCountryCode()
        });
    } catch (e) {
        // Never let TCF encoding break the consent save itself.
        console.error('[Intastellar Consents] TC string encoding failed:', e);
        return null;
    }
    intaConsentsObjectVariable.tcString = tcString;
    window._latestTcString = tcString;

    // Accept/decline-all before the GVL arrived would disclose no vendors — re-encode once it's in.
    if (!gvlCache && source !== 'save_settings') {
        fetchGVL().then(function (gvl) {
            if (!gvl) return;
            intaTcfUpdateConsent(source);
            intaTcfWriteConsentCookie();
            dispatchTCFConsentChangedIfAvailable(true);
        });
    }
    return tcString;
}

// --- Patch: Wire consent save/deny to TCF update ---
// Find the save/deny consent logic and call __tcfapiDispatchConsentChanged after consent changes

// Time-to-decision: compute and attach to consent object for analytics/backend
function recordTimeToDecision(decisionType) {
    let shownAt = window._intaBannerShownAt;
    if (typeof shownAt !== 'number') return;
    let elapsed = Math.round(Date.now() - shownAt);
    window._intaBannerShownAt = undefined;
    if (typeof intaConsentsObjectVariable !== 'undefined') {
        intaConsentsObjectVariable.time_to_decision = elapsed;
    }
    if (window.dataLayer) {
        window.dataLayer.push({ event: 'intastellar_consent_decision', time_to_decision_ms: elapsed, decision_type: decisionType });
    }
    return elapsed;
}

// Utility: Call this after any consent change (save/deny)
// Pass true/ 'useractioncomplete' when user clicked; false/'tcloaded' when consent loaded/restored without user interaction
function dispatchTCFConsentChangedIfAvailable(wasUserInteraction) {
    if (typeof window.__tcfapiDispatchConsentChanged === 'function') {
        let eventStatus = (wasUserInteraction === false || wasUserInteraction === 'tcloaded') ? 'tcloaded' : 'useractioncomplete';
        window.__tcfapiDispatchConsentChanged(eventStatus);
    }
}

/**
 * Regional rights modals (LGPD, POPIA, PIPEDA, Law 25, Australian Privacy Act, PDPL):
 * layout shared by every design, like intaInjectVendorListStyles(). All six use the same
 * .inta-lgpd-* markup. Each design stylesheet makes the modal look like its own banner by
 * setting these variables (the defaults below are a neutral light dialog):
 *   type and colour  --inta-rights-font, -bg, -fg, -muted, -border, -accent (solid colour,
 *                    for text and tints), -accent-bg (button fill, may be a gradient),
 *                    -on-accent
 *   header           --inta-rights-header-bg, -header-fg, -header-muted, -header-border,
 *                    -icon-bg, -icon-fg, -close-bg, -close-fg
 *   shape            --inta-rights-width, -inner-width (content column inside a wide
 *                    sheet), -radius, -top-border, -shadow, -item-bg, -item-border,
 *                    -item-radius
 *   placement        --inta-rights-align (flex-end: sheet at the bottom), -gap, -backdrop
 *   buttons          --inta-rights-btn-radius, -btn-transform, -btn-weight, -btn-size,
 *                    -btn-padding, -btn-width
 * Selectors carry the dialog ids, so a host page's own `button`, `ul` or `p` rules don't
 * reach into the modal. Logical properties keep the Arabic (PDPL) text right-to-left.
 */
function intaInjectRightsModalStyles() {
    if (document.getElementById('inta-rights-modal-styles')) {
        return;
    }
    let M = ':is(#lgpd-modal,#popia-modal,#pipeda-modal,#law25-modal,#au-privacy-modal,#pdpl-modal)';
    let style = document.createElement('style');
    style.id = 'inta-rights-modal-styles';
    style.textContent = [
        M + '{--_accent:var(--inta-rights-accent,var(--inta-brand-solid,#003399));display:none;position:fixed;inset:0;z-index:2147483647;box-sizing:border-box;padding:var(--inta-rights-gap,16px);align-items:var(--inta-rights-align,center);justify-content:center;background:var(--inta-rights-backdrop,rgba(12,12,20,.55));animation:inta-rights-fade .2s ease;}',
        M + '.inta-lgpd-active{display:flex;}',
        M + ' *,' + M + ' *::before,' + M + ' *::after{box-sizing:border-box;}',
        M + ' .inta-lgpd-modal-box{display:flex;flex-direction:column;width:min(100%,var(--inta-rights-width,560px));max-height:min(var(--inta-rights-max-height,88vh),100%);overflow:hidden;margin:0;background:var(--inta-rights-bg,#fff);color:var(--inta-rights-fg,#1a1a1f);border-radius:var(--inta-rights-radius,16px);border-top:var(--inta-rights-top-border,0);box-shadow:var(--inta-rights-shadow,0 24px 64px rgba(10,10,20,.28));font-family:var(--inta-rights-font,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif);font-size:14px;line-height:1.5;text-align:start;animation:inta-rights-rise .28s cubic-bezier(.16,1,.3,1);}',
        // Header, body and footer share one content column; a wide sheet (banner) centres it.
        M + ' :is(.inta-lgpd-modal-header,.inta-lgpd-modal-body,.inta-lgpd-modal-footer){padding-inline:max(24px,calc((100% - var(--inta-rights-inner-width,100%)) / 2));}',
        M + ' .inta-lgpd-modal-header{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex:none;padding-block:20px 16px;background:var(--inta-rights-header-bg,transparent);color:var(--inta-rights-header-fg,inherit);border-bottom:var(--inta-rights-header-border,0);}',
        M + ' .inta-lgpd-modal-header-left{display:flex;align-items:center;gap:12px;min-width:0;}',
        M + ' .inta-lgpd-modal-header-icon{display:flex;align-items:center;justify-content:center;flex:none;width:36px;height:36px;border-radius:50%;background:var(--inta-rights-icon-bg,color-mix(in srgb,var(--_accent) 12%,transparent));color:var(--inta-rights-icon-fg,var(--_accent));font-size:16px;line-height:1;}',
        M + ' .inta-lgpd-modal-title{margin:0;font-size:var(--inta-rights-title-size,18px);font-weight:var(--inta-rights-title-weight,700);line-height:1.3;letter-spacing:-.01em;color:inherit;}',
        M + ' .inta-lgpd-modal-subtitle{margin-top:2px;font-size:12.5px;line-height:1.4;color:var(--inta-rights-header-muted,var(--inta-rights-muted,#5f5f66));}',
        M + ' .inta-lgpd-modal-close{display:flex;align-items:center;justify-content:center;flex:none;width:32px;height:32px;margin:0;padding:0;border:0;border-radius:50%;background:var(--inta-rights-close-bg,color-mix(in srgb,currentColor 9%,transparent));color:var(--inta-rights-close-fg,inherit);font:inherit;font-size:14px;line-height:1;cursor:pointer;transition:background .15s;}',
        M + ' .inta-lgpd-modal-close:hover{background:var(--inta-rights-close-bg-hover,color-mix(in srgb,currentColor 16%,transparent));}',
        M + ' .inta-lgpd-modal-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-block:4px 20px;}',
        M + ' .inta-lgpd-modal-body{padding-top:var(--inta-rights-body-top,4px);}',
        M + ' .inta-lgpd-modal-intro{margin:0 0 12px;font-size:14px;line-height:1.6;color:var(--inta-rights-muted,#5f5f66);}',
        M + ' .inta-lgpd-modal-intro strong{color:var(--inta-rights-fg,#1a1a1f);font-weight:600;}',
        M + ' .inta-lgpd-rights-list{display:grid;gap:8px;margin:16px 0 0;padding:0;list-style:none;}',
        M + ' .inta-lgpd-right-item{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:start;margin:0;padding:12px 14px;background:var(--inta-rights-item-bg,transparent);border:var(--inta-rights-item-border,1px solid var(--inta-rights-border,#e8e8ed));border-radius:var(--inta-rights-item-radius,12px);}',
        M + ' .inta-lgpd-right-number{display:flex;align-items:center;justify-content:center;width:24px;height:24px;margin-top:1px;border-radius:50%;background:color-mix(in srgb,var(--_accent) 12%,transparent);color:var(--_accent);font-size:12px;font-weight:700;line-height:1;}',
        M + ' .inta-lgpd-right-content{min-width:0;}',
        M + ' .inta-lgpd-right-title{font-size:14.5px;font-weight:600;line-height:1.4;color:var(--inta-rights-fg,#1a1a1f);}',
        M + ' .inta-lgpd-right-title strong{font-weight:inherit;color:inherit;}',
        M + ' .inta-lgpd-right-desc{margin-top:2px;font-size:13px;line-height:1.55;color:var(--inta-rights-muted,#5f5f66);}',
        M + ' .inta-lgpd-dpo-section{margin-top:16px;padding:14px 16px;border-radius:var(--inta-rights-item-radius,12px);background:color-mix(in srgb,var(--_accent) 6%,var(--inta-rights-bg,#fff));border:1px solid color-mix(in srgb,var(--_accent) 22%,transparent);}',
        M + ' .inta-lgpd-dpo-label{margin-bottom:4px;font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--_accent);}',
        M + ' .inta-lgpd-dpo-text{font-size:13px;line-height:1.55;color:var(--inta-rights-muted,#5f5f66);}',
        M + ' :is(.inta-lgpd-dpo-text,.inta-lgpd-modal-intro) a{color:var(--_accent);text-decoration:underline;text-underline-offset:2px;}',
        M + ' .inta-lgpd-modal-footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;flex:none;padding-block:14px;border-top:1px solid var(--inta-rights-border,#e8e8ed);}',
        M + ' .inta-lgpd-footer-note{flex:1 1 220px;margin:0;font-size:12px;line-height:1.45;color:var(--inta-rights-muted,#5f5f66);}',
        M + ' .inta-lgpd-btn-close-modal{flex:0 0 var(--inta-rights-btn-width,auto);margin:0;padding:var(--inta-rights-btn-padding,12px 22px);border:0;border-radius:var(--inta-rights-btn-radius,10px);background:var(--inta-rights-accent-bg,var(--inta-brand-color,var(--_accent)));color:var(--inta-rights-on-accent,#fff);font:inherit;font-size:var(--inta-rights-btn-size,14px);font-weight:var(--inta-rights-btn-weight,600);line-height:1.2;letter-spacing:normal;text-transform:var(--inta-rights-btn-transform,none);white-space:nowrap;cursor:pointer;transition:filter .15s;}',
        M + ' .inta-lgpd-btn-close-modal:hover{filter:brightness(1.08);}',
        // PDPL is Arabic first: lay its header and rights rows out right to left too (icon and
        // numbers on the right, close button on the left); the English spans keep dir="ltr".
        '#pdpl-modal :is(.inta-lgpd-modal-header,.inta-lgpd-right-item){direction:rtl;}',
        M + ' :is(.inta-lgpd-btn-close-modal,.inta-lgpd-modal-close):focus-visible{outline:2px solid var(--_accent);outline-offset:2px;}',
        // Phones: every design becomes a bottom sheet with a full-width button.
        '@media (max-width:480px){' + M + '{padding:0;align-items:flex-end;}' + M + ' .inta-lgpd-modal-box{width:100%;max-height:92vh;border-radius:var(--inta-rights-radius,16px) var(--inta-rights-radius,16px) 0 0;}' + M + ' :is(.inta-lgpd-modal-header,.inta-lgpd-modal-body,.inta-lgpd-modal-footer){padding-inline:18px;}' + M + ' .inta-lgpd-modal-footer{flex-direction:column-reverse;align-items:stretch;}' + M + ' .inta-lgpd-footer-note{flex:none;}' + M + ' .inta-lgpd-btn-close-modal{flex:none;width:100%;}}',
        '@media (prefers-reduced-motion:reduce){' + M + ',' + M + ' .inta-lgpd-modal-box{animation:none;}}',
        '@keyframes inta-rights-fade{from{opacity:0;}to{opacity:1;}}',
        '@keyframes inta-rights-rise{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:none;}}'
    ].join('');
    (document.head || document.documentElement).appendChild(style);
}

/*
 * Regional rights modals (LGPD, POPIA, PIPEDA, Law 25, Australian Privacy Act, PDPL).
 * The banner is hidden while one is open, so the modal is never underneath it. That has
 * to be an !important inline style: the shared stylesheet forces
 * `.intastellarCookieConstents.--active{display:grid!important}`, which an ordinary
 * inline `display:none` loses to — the modal opened behind the banner. Closing puts
 * back exactly what was there (instead of forcing display:grid onto a banner that may
 * not have been open).
 */
function intaShowRightsModal(modal) {
    if (!modal) return;
    let banner = document.querySelector('.intastellarCookieConstents');
    if (banner && !banner.hasAttribute('data-inta-rights-hidden')) {
        banner.setAttribute('data-inta-rights-hidden', banner.style.getPropertyValue('display') + '|' + banner.style.getPropertyPriority('display'));
        banner.style.setProperty('display', 'none', 'important');
    }
    modal.classList.add('inta-lgpd-active');
}

function intaCloseRightsModal(modal) {
    if (!modal) return;
    modal.classList.remove('inta-lgpd-active');
    // Another rights modal still open: keep the banner hidden.
    if (document.querySelector('[role="dialog"].inta-lgpd-active')) return;
    let banner = document.querySelector('.intastellarCookieConstents');
    if (banner && banner.hasAttribute('data-inta-rights-hidden')) {
        let saved = banner.getAttribute('data-inta-rights-hidden').split('|');
        banner.removeAttribute('data-inta-rights-hidden');
        if (saved[0]) banner.style.setProperty('display', saved[0], saved[1] || '');
        else banner.style.removeProperty('display');
    }
}

/* LGPD Modal */
function showLGPDModal() {
    // Built when the banner is, or here if the visitor's location arrived after that.
    if (!document.querySelector('#lgpd-modal')) createLGPDModal();
    intaShowRightsModal(document.querySelector('#lgpd-modal'));
}

function createLGPDModal() {
    intaInjectRightsModalStyles();
    const modal = document.createElement('inta-lgpd-modal');
    modal.innerHTML = `
    <div id="lgpd-modal" role="dialog" aria-modal="true" aria-labelledby="lgpd-title">
        <div class="inta-lgpd-modal-box">

        <!-- Header -->
        <div class="inta-lgpd-modal-header">
            <div class="inta-lgpd-modal-header-left">
            <div class="inta-lgpd-modal-header-icon">⚖</div>
            <div>
                <div class="inta-lgpd-modal-title" id="lgpd-title">Seus Direitos de Privacidade</div>
                <div class="inta-lgpd-modal-subtitle">Lei Geral de Proteção de Dados · Art. 18</div>
            </div>
            </div>
            <button class="inta-lgpd-modal-close" onclick="closeLGPDModal()" aria-label="Fechar">✕</button>
        </div>

        <!-- Body -->
        <div class="inta-lgpd-modal-body">
            <p class="inta-lgpd-modal-intro">
            Nos termos da <strong>LGPD (Lei nº 13.709/2018)</strong>, você possui os seguintes direitos em relação aos seus dados pessoais. Para exercê-los, entre em contato com o nosso Encarregado de Dados (DPO).
            </p>

            <ul class="inta-lgpd-rights-list">
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">1</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Confirmação</strong> do Tratamento</div>
                <div class="inta-lgpd-right-desc">Você tem o direito de saber se tratamos seus dados pessoais.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">2</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Acesso</strong> aos Dados</div>
                <div class="inta-lgpd-right-desc">Você pode solicitar uma cópia completa dos dados pessoais que possuímos sobre você.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">3</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Correção</strong> de Dados Inexatos</div>
                <div class="inta-lgpd-right-desc">Você pode solicitar a correção de dados incompletos, inexatos ou desatualizados.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">4</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Anonimização, Bloqueio ou Eliminação</strong></div>
                <div class="inta-lgpd-right-desc">Você pode pedir a anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a LGPD.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">5</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Portabilidade</strong> dos Dados</div>
                <div class="inta-lgpd-right-desc">Você tem o direito de solicitar a transferência dos seus dados a outro fornecedor de serviço ou produto.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">6</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Eliminação</strong> dos Dados Tratados com Consentimento</div>
                <div class="inta-lgpd-right-desc">Você pode solicitar a eliminação dos dados tratados com base no seu consentimento, a qualquer momento.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">7</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Informação</strong> sobre Compartilhamento</div>
                <div class="inta-lgpd-right-desc">Você tem o direito de saber com quais entidades públicas e privadas seus dados foram compartilhados.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">8</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Revogação</strong> do Consentimento</div>
                <div class="inta-lgpd-right-desc">Você pode retirar seu consentimento a qualquer momento, sem prejuízo da licitude do tratamento realizado anteriormente.</div>
                </div>
            </li>
            </ul>

            <!-- DPO Contact -->
            <div class="inta-lgpd-dpo-section">
            <div class="inta-lgpd-dpo-label">Encarregado de Dados (DPO)</div>
            <div class="inta-lgpd-dpo-text">
                Para exercer qualquer um dos direitos acima, entre em contato com o responsável pelo tratamento de dados deste site:<br><br>
                📧 <a href="mailto:dpo@exemplo.com.br">dpo@exemplo.com.br</a>
            </div>
            </div>
        </div>

        <!-- Footer -->
        <div class="inta-lgpd-modal-footer">
            <span class="inta-lgpd-footer-note">Lei nº 13.709/2018 · ANPD</span>
            <button class="inta-lgpd-btn-close-modal" onclick="closeLGPDModal()">Entendi</button>
        </div>

        </div>
    </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

function closeLGPDModal() {
    intaCloseRightsModal(document.querySelector('#lgpd-modal'));
}

/* POPIA Modal (South Africa) */
function showPOPIAModal() {
    // Built when the banner is, or here if the visitor's location arrived after that.
    if (!document.querySelector('#popia-modal')) createPOPIAModal();
    intaShowRightsModal(document.querySelector('#popia-modal'));
}

function createPOPIAModal() {
    intaInjectRightsModalStyles();
    const modal = document.createElement('inta-popia-modal');
    modal.innerHTML = `
    <div id="popia-modal" role="dialog" aria-modal="true" aria-labelledby="popia-title">
        <div class="inta-lgpd-modal-box">

        <!-- Header -->
        <div class="inta-lgpd-modal-header">
            <div class="inta-lgpd-modal-header-left">
            <div class="inta-lgpd-modal-header-icon">⚖</div>
            <div>
                <div class="inta-lgpd-modal-title" id="popia-title">Your Privacy Rights</div>
                <div class="inta-lgpd-modal-subtitle">Protection of Personal Information Act (POPIA) · South Africa</div>
            </div>
            </div>
            <button class="inta-lgpd-modal-close" onclick="closePOPIAModal()" aria-label="Close">✕</button>
        </div>

        <!-- Body -->
        <div class="inta-lgpd-modal-body">
            <p class="inta-lgpd-modal-intro">
            Under the <strong>Protection of Personal Information Act, 2013 (POPIA)</strong>, you have a number of rights in relation to your personal information. To exercise these rights, please contact our Information Officer / Data Protection contact.
            </p>

            <ul class="inta-lgpd-rights-list">
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">1</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right of Access</strong></div>
                <div class="inta-lgpd-right-desc">You may request confirmation of whether we hold personal information about you, and request access to that information.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">2</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Correction</strong></div>
                <div class="inta-lgpd-right-desc">You may request that we correct or update personal information that is inaccurate, incomplete, or outdated.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">3</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Deletion or Destruction</strong></div>
                <div class="inta-lgpd-right-desc">In certain circumstances, you may ask us to delete, destroy, or de‑identify personal information that we no longer have a lawful basis to keep.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">4</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Object or Restrict Processing</strong></div>
                <div class="inta-lgpd-right-desc">You may object to certain types of processing, including for direct marketing, or request that we restrict processing in specific cases.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">5</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Withdraw Consent</strong></div>
                <div class="inta-lgpd-right-desc">Where processing is based on your consent, you may withdraw that consent at any time. This will not affect prior lawful processing.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">6</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Lodge a Complaint</strong></div>
                <div class="inta-lgpd-right-desc">You may lodge a complaint with the Information Regulator of South Africa if you believe your POPIA rights have been infringed.</div>
                </div>
            </li>
            </ul>

            <!-- Contact -->
            <div class="inta-lgpd-dpo-section">
            <div class="inta-lgpd-dpo-label">Information Officer / Data Protection Contact</div>
            <div class="inta-lgpd-dpo-text">
                To exercise your POPIA rights, please contact the responsible party for this site:<br><br>
                📧 <a href="mailto:privacy@yourcompany.co.za">privacy@yourcompany.co.za</a>
            </div>
            </div>
        </div>

        <!-- Footer -->
        <div class="inta-lgpd-modal-footer">
            <span class="inta-lgpd-footer-note">POPIA · Act 4 of 2013 · South Africa</span>
            <button class="inta-lgpd-btn-close-modal" onclick="closePOPIAModal()">I understand</button>
        </div>

        </div>
    </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

function closePOPIAModal() {
    intaCloseRightsModal(document.querySelector('#popia-modal'));
}

/* PIPEDA Modal (Canada — federal) */
function showPIPEDAModal() {
    // Built when the banner is, or here if the visitor's location arrived after that.
    if (!document.querySelector('#pipeda-modal')) createPIPEDAModal();
    intaShowRightsModal(document.querySelector('#pipeda-modal'));
}

function createPIPEDAModal() {
    intaInjectRightsModalStyles();
    const modal = document.createElement('inta-pipeda-modal');
    modal.innerHTML = `
    <div id="pipeda-modal" role="dialog" aria-modal="true" aria-labelledby="pipeda-title">
        <div class="inta-lgpd-modal-box">

        <!-- Header -->
        <div class="inta-lgpd-modal-header">
            <div class="inta-lgpd-modal-header-left">
            <div class="inta-lgpd-modal-header-icon">⚖</div>
            <div>
                <div class="inta-lgpd-modal-title" id="pipeda-title">Your Privacy Rights / Vos droits en matière de vie privée</div>
                <div class="inta-lgpd-modal-subtitle">Personal Information Protection and Electronic Documents Act (PIPEDA) · Canada</div>
            </div>
            </div>
            <button class="inta-lgpd-modal-close" onclick="closePIPEDAModal()" aria-label="Close">✕</button>
        </div>

        <!-- Body -->
        <div class="inta-lgpd-modal-body">
            <p class="inta-lgpd-modal-intro">
            Under the <strong>Personal Information Protection and Electronic Documents Act (PIPEDA)</strong>, you have the following rights regarding your personal information collected and used by this website. To exercise them, contact our Privacy Officer.
            </p>

            <ul class="inta-lgpd-rights-list">
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">1</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right of Access</strong></div>
                <div class="inta-lgpd-right-desc">You may request access to the personal information we hold about you and receive it in a generally understandable form.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">2</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Correction</strong></div>
                <div class="inta-lgpd-right-desc">You may request that we correct personal information that is inaccurate or incomplete.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">3</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Know the Purpose</strong></div>
                <div class="inta-lgpd-right-desc">You have the right to know why your personal information is collected and how it will be used before or at the time of collection.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">4</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Withdraw Consent</strong></div>
                <div class="inta-lgpd-right-desc">You may withdraw consent at any time, subject to legal or contractual restrictions and reasonable notice. We will advise you of the implications.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">5</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Know Third-Party Disclosures</strong></div>
                <div class="inta-lgpd-right-desc">You have the right to know to which third parties your personal information has been disclosed.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">6</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Lodge a Complaint</strong></div>
                <div class="inta-lgpd-right-desc">You may file a complaint with the Office of the Privacy Commissioner of Canada (OPC) if you believe your PIPEDA rights have been violated.</div>
                </div>
            </li>
            </ul>

            <!-- Privacy Officer contact -->
            <div class="inta-lgpd-dpo-section">
            <div class="inta-lgpd-dpo-label">Privacy Officer / Responsable de la protection de la vie privée</div>
            <div class="inta-lgpd-dpo-text">
                To exercise your PIPEDA rights, contact the Privacy Officer for this website:<br><br>
                📧 <a href="mailto:privacy@yourcompany.ca">privacy@yourcompany.ca</a>
            </div>
            </div>
        </div>

        <!-- Footer -->
        <div class="inta-lgpd-modal-footer">
            <span class="inta-lgpd-footer-note">PIPEDA · S.C. 2000, c. 5 · Office of the Privacy Commissioner of Canada</span>
            <button class="inta-lgpd-btn-close-modal" onclick="closePIPEDAModal()">I understand / Je comprends</button>
        </div>

        </div>
    </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

function closePIPEDAModal() {
    intaCloseRightsModal(document.querySelector('#pipeda-modal'));
}

/* Law 25 Modal (Quebec, Canada — stricter than PIPEDA, French primary) */
function showLaw25Modal() {
    // Built when the banner is, or here if the visitor's location arrived after that.
    if (!document.querySelector('#law25-modal')) createLaw25Modal();
    intaShowRightsModal(document.querySelector('#law25-modal'));
}

function createLaw25Modal() {
    intaInjectRightsModalStyles();
    const modal = document.createElement('inta-law25-modal');
    modal.innerHTML = `
    <div id="law25-modal" role="dialog" aria-modal="true" aria-labelledby="law25-title">
        <div class="inta-lgpd-modal-box">

        <!-- Header -->
        <div class="inta-lgpd-modal-header">
            <div class="inta-lgpd-modal-header-left">
            <div class="inta-lgpd-modal-header-icon">⚖</div>
            <div>
                <div class="inta-lgpd-modal-title" id="law25-title">Vos droits en matière de vie privée / Your Privacy Rights</div>
                <div class="inta-lgpd-modal-subtitle">Loi 25 — Loi modernisant des dispositions législatives en matière de protection des renseignements personnels · Québec</div>
            </div>
            </div>
            <button class="inta-lgpd-modal-close" onclick="closeLaw25Modal()" aria-label="Fermer">✕</button>
        </div>

        <!-- Body -->
        <div class="inta-lgpd-modal-body">
            <p class="inta-lgpd-modal-intro">
            En vertu de la <strong>Loi 25</strong> (Loi modernisant des dispositions législatives en matière de protection des renseignements personnels), vous disposez des droits suivants concernant vos renseignements personnels.<br><br>
            <em>Under Quebec's Law 25 modernising personal information protection legislation, you have the following rights regarding your personal information.</em>
            </p>

            <ul class="inta-lgpd-rights-list">
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">1</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Droit d'accès</strong> <em>/ Right of Access</em></div>
                <div class="inta-lgpd-right-desc">Vous pouvez demander à consulter les renseignements personnels que nous détenons à votre sujet et en obtenir une copie. / You may request access to and a copy of the personal information we hold about you.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">2</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Droit de rectification</strong> <em>/ Right to Rectification</em></div>
                <div class="inta-lgpd-right-desc">Vous pouvez demander la correction de renseignements inexacts, incomplets ou équivoques. / You may request correction of inaccurate, incomplete, or misleading information.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">3</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Droit de retrait du consentement</strong> <em>/ Right to Withdraw Consent</em></div>
                <div class="inta-lgpd-right-desc">Vous pouvez retirer votre consentement au traitement de vos renseignements personnels à tout moment. / You may withdraw consent to the processing of your personal information at any time.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">4</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Droit à la portabilité</strong> <em>/ Right to Data Portability</em></div>
                <div class="inta-lgpd-right-desc">Vous pouvez demander que vos renseignements personnels informatisés vous soient communiqués dans un format technologique couramment utilisé. / You may request your computerised personal information in a commonly used technological format.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">5</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Droit à la cessation de diffusion et à la désindexation</strong> <em>/ Right to Stop Dissemination and De-indexation</em></div>
                <div class="inta-lgpd-right-desc">Dans certaines circonstances, vous pouvez demander la cessation de diffusion de renseignements vous concernant ou leur désindexation des moteurs de recherche. / In certain circumstances, you may request that information about you stop being disseminated or be de-indexed from search engines.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">6</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Droit de déposer une plainte</strong> <em>/ Right to Lodge a Complaint</em></div>
                <div class="inta-lgpd-right-desc">Vous pouvez déposer une plainte auprès de la Commission d'accès à l'information (CAI) du Québec si vous estimez que vos droits n'ont pas été respectés. / You may lodge a complaint with Quebec's Commission d'accès à l'information (CAI).</div>
                </div>
            </li>
            </ul>

            <!-- Responsable de la protection des renseignements personnels -->
            <div class="inta-lgpd-dpo-section">
            <div class="inta-lgpd-dpo-label">Responsable de la protection des renseignements personnels / Privacy Officer</div>
            <div class="inta-lgpd-dpo-text">
                Pour exercer vos droits, communiquez avec le responsable de la protection des renseignements personnels de ce site :<br>
                To exercise your rights, contact the Privacy Officer for this website:<br><br>
                📧 <a href="mailto:confidentialite@votreentreprise.ca">confidentialite@votreentreprise.ca</a>
            </div>
            </div>
        </div>

        <!-- Footer -->
        <div class="inta-lgpd-modal-footer">
            <span class="inta-lgpd-footer-note">Loi 25 · L.Q. 2021, c. 25 · Commission d'accès à l'information du Québec</span>
            <button class="inta-lgpd-btn-close-modal" onclick="closeLaw25Modal()">Je comprends / I understand</button>
        </div>

        </div>
    </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

function closeLaw25Modal() {
    intaCloseRightsModal(document.querySelector('#law25-modal'));
}

/* Australian Privacy Act 1988 (Cth) — Australian Privacy Principles (APPs) */
function showAustralianPrivacyModal() {
    // Built when the banner is, or here if the visitor's location arrived after that.
    if (!document.querySelector('#au-privacy-modal')) createAustralianPrivacyModal();
    intaShowRightsModal(document.querySelector('#au-privacy-modal'));
}

function createAustralianPrivacyModal() {
    intaInjectRightsModalStyles();
    const modal = document.createElement('inta-au-privacy-modal');
    modal.innerHTML = `
    <div id="au-privacy-modal" role="dialog" aria-modal="true" aria-labelledby="au-privacy-title">
        <div class="inta-lgpd-modal-box">

        <!-- Header -->
        <div class="inta-lgpd-modal-header">
            <div class="inta-lgpd-modal-header-left">
            <div class="inta-lgpd-modal-header-icon">⚖</div>
            <div>
                <div class="inta-lgpd-modal-title" id="au-privacy-title">Your Privacy Rights</div>
                <div class="inta-lgpd-modal-subtitle">Privacy Act 1988 (Cth) · Australian Privacy Principles · Australia</div>
            </div>
            </div>
            <button class="inta-lgpd-modal-close" onclick="closeAustralianPrivacyModal()" aria-label="Close">✕</button>
        </div>

        <!-- Body -->
        <div class="inta-lgpd-modal-body">
            <p class="inta-lgpd-modal-intro">
            Under the <strong>Privacy Act 1988 (Cth)</strong> and the <strong>Australian Privacy Principles (APPs)</strong>, you have the following rights regarding personal information this website collects and holds about you. To exercise these rights, contact our Privacy Officer.
            </p>

            <ul class="inta-lgpd-rights-list">
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">1</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Anonymity / Pseudonymity (APP 2)</strong></div>
                <div class="inta-lgpd-right-desc">Where lawful and practicable, you may interact with us anonymously or using a pseudonym.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">2</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right of Access (APP 12)</strong></div>
                <div class="inta-lgpd-right-desc">You may request access to the personal information we hold about you. We must respond within 30 days.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">3</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Correction (APP 13)</strong></div>
                <div class="inta-lgpd-right-desc">You may request that we correct personal information that is inaccurate, out-of-date, incomplete, irrelevant, or misleading.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">4</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Know the Purpose of Collection (APP 5)</strong></div>
                <div class="inta-lgpd-right-desc">You have the right to know why we collect your personal information, how we will use and disclose it, and whether we are likely to disclose it to overseas recipients.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">5</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Opt-Out of Direct Marketing (APP 7)</strong></div>
                <div class="inta-lgpd-right-desc">You may request at any time that we stop using your personal information for direct marketing purposes.</div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">6</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title"><strong>Right to Lodge a Complaint</strong></div>
                <div class="inta-lgpd-right-desc">You may lodge a complaint with the Office of the Australian Information Commissioner (OAIC) if you believe we have not handled your personal information in accordance with the APPs.</div>
                </div>
            </li>
            </ul>

            <!-- Privacy Officer contact -->
            <div class="inta-lgpd-dpo-section">
            <div class="inta-lgpd-dpo-label">Privacy Officer</div>
            <div class="inta-lgpd-dpo-text">
                To exercise your rights under the Australian Privacy Act, contact our Privacy Officer:<br><br>
                📧 <a href="mailto:privacy@yourcompany.com.au">privacy@yourcompany.com.au</a>
            </div>
            </div>
        </div>

        <!-- Footer -->
        <div class="inta-lgpd-modal-footer">
            <span class="inta-lgpd-footer-note">Privacy Act 1988 (Cth) · Office of the Australian Information Commissioner (OAIC)</span>
            <button class="inta-lgpd-btn-close-modal" onclick="closeAustralianPrivacyModal()">I understand</button>
        </div>

        </div>
    </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

function closeAustralianPrivacyModal() {
    intaCloseRightsModal(document.querySelector('#au-privacy-modal'));
}

/* Saudi Arabia Personal Data Protection Law (PDPL) — SDAIA / NDMO — Arabic primary */
function showPDPLModal() {
    // Built when the banner is, or here if the visitor's location arrived after that.
    if (!document.querySelector('#pdpl-modal')) createPDPLModal();
    intaShowRightsModal(document.querySelector('#pdpl-modal'));
}

function createPDPLModal() {
    intaInjectRightsModalStyles();
    const modal = document.createElement('inta-pdpl-modal');
    modal.innerHTML = `
    <div id="pdpl-modal" role="dialog" aria-modal="true" aria-labelledby="pdpl-title">
        <div class="inta-lgpd-modal-box">

        <!-- Header -->
        <div class="inta-lgpd-modal-header">
            <div class="inta-lgpd-modal-header-left">
            <div class="inta-lgpd-modal-header-icon">⚖</div>
            <div>
                <div class="inta-lgpd-modal-title" id="pdpl-title" dir="rtl" lang="ar">حقوقك في مجال حماية البيانات <span dir="ltr" lang="en">/ Your Data Protection Rights</span></div>
                <div class="inta-lgpd-modal-subtitle" dir="rtl" lang="ar">نظام حماية البيانات الشخصية (PDPL) · المملكة العربية السعودية <span dir="ltr" lang="en">/ Personal Data Protection Law (PDPL) · Saudi Arabia</span></div>
            </div>
            </div>
            <button class="inta-lgpd-modal-close" onclick="closePDPLModal()" aria-label="إغلاق / Close">✕</button>
        </div>

        <!-- Body -->
        <div class="inta-lgpd-modal-body">
            <p class="inta-lgpd-modal-intro" dir="rtl" lang="ar">
            بموجب <strong>نظام حماية البيانات الشخصية (PDPL)</strong> الصادر بالمرسوم الملكي رقم م/19، تتمتع بالحقوق التالية فيما يتعلق ببياناتك الشخصية. للممارسة هذه الحقوق، يرجى التواصل مع مسؤول حماية البيانات لدينا.
            </p>
            <p class="inta-lgpd-modal-intro">
            <em>Under Saudi Arabia's <strong>Personal Data Protection Law (PDPL)</strong>, you have the following rights regarding your personal data processed by this website.</em>
            </p>

            <ul class="inta-lgpd-rights-list">
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">1</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title" dir="rtl" lang="ar"><strong>حق الاطلاع</strong> <span dir="ltr" lang="en">/ Right of Access</span></div>
                <div class="inta-lgpd-right-desc" dir="rtl" lang="ar">يحق لك طلب الاطلاع على بياناتك الشخصية التي نعالجها، والحصول على نسخة منها. <span dir="ltr" lang="en">/ You may request access to and a copy of the personal data we process about you.</span></div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">2</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title" dir="rtl" lang="ar"><strong>حق التصحيح</strong> <span dir="ltr" lang="en">/ Right to Rectification</span></div>
                <div class="inta-lgpd-right-desc" dir="rtl" lang="ar">يحق لك طلب تصحيح أي بيانات شخصية غير دقيقة أو غير مكتملة. <span dir="ltr" lang="en">/ You may request correction of any inaccurate or incomplete personal data we hold about you.</span></div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">3</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title" dir="rtl" lang="ar"><strong>حق الحذف</strong> <span dir="ltr" lang="en">/ Right to Erasure</span></div>
                <div class="inta-lgpd-right-desc" dir="rtl" lang="ar">يحق لك طلب حذف بياناتك الشخصية عند انتفاء الغرض من معالجتها أو في الحالات التي يحددها النظام. <span dir="ltr" lang="en">/ You may request deletion of your personal data when it is no longer necessary for the purpose collected, or in circumstances defined by the PDPL.</span></div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">4</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title" dir="rtl" lang="ar"><strong>حق سحب الموافقة</strong> <span dir="ltr" lang="en">/ Right to Withdraw Consent</span></div>
                <div class="inta-lgpd-right-desc" dir="rtl" lang="ar">يمكنك سحب موافقتك على معالجة بياناتك الشخصية في أي وقت، دون أن يؤثر ذلك على مشروعية المعالجة السابقة. <span dir="ltr" lang="en">/ You may withdraw consent at any time without affecting the lawfulness of prior processing based on that consent.</span></div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">5</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title" dir="rtl" lang="ar"><strong>حق الاعتراض</strong> <span dir="ltr" lang="en">/ Right to Object</span></div>
                <div class="inta-lgpd-right-desc" dir="rtl" lang="ar">يحق لك الاعتراض على معالجة بياناتك الشخصية في حالات معينة، بما في ذلك التسويق المباشر. <span dir="ltr" lang="en">/ You may object to the processing of your personal data in certain circumstances, including for direct marketing.</span></div>
                </div>
            </li>
            <li class="inta-lgpd-right-item">
                <span class="inta-lgpd-right-number">6</span>
                <div class="inta-lgpd-right-content">
                <div class="inta-lgpd-right-title" dir="rtl" lang="ar"><strong>حق تقديم شكوى</strong> <span dir="ltr" lang="en">/ Right to Lodge a Complaint</span></div>
                <div class="inta-lgpd-right-desc" dir="rtl" lang="ar">يحق لك تقديم شكوى إلى الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) إذا رأيت أن حقوقك قد انتُهكت. <span dir="ltr" lang="en">/ You may lodge a complaint with the Saudi Data & AI Authority (SDAIA) if you believe your PDPL rights have been violated.</span></div>
                </div>
            </li>
            </ul>

            <!-- مسؤول حماية البيانات / Data Protection Officer -->
            <div class="inta-lgpd-dpo-section">
            <div class="inta-lgpd-dpo-label" dir="rtl" lang="ar">مسؤول حماية البيانات <span dir="ltr" lang="en">/ Data Protection Officer</span></div>
            <div class="inta-lgpd-dpo-text" dir="rtl" lang="ar">
                للتواصل بشأن حقوقك المتعلقة بحماية البيانات الشخصية، يرجى التواصل مع مسؤول حماية البيانات لدينا:<br>
                <span dir="ltr" lang="en">To exercise your PDPL rights, contact our Data Protection Officer:</span><br><br>
                📧 <a href="mailto:privacy@yourcompany.com.sa" dir="ltr">privacy@yourcompany.com.sa</a>
            </div>
            </div>
        </div>

        <!-- Footer -->
        <div class="inta-lgpd-modal-footer">
            <span class="inta-lgpd-footer-note" dir="rtl" lang="ar">نظام حماية البيانات الشخصية · سدايا (SDAIA) · <span dir="ltr" lang="en">Personal Data Protection Law · Saudi Data &amp; AI Authority</span></span>
            <button class="inta-lgpd-btn-close-modal" onclick="closePDPLModal()"><span lang="ar">فهمت</span> / I understand</button>
        </div>

        </div>
    </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

function closePDPLModal() {
    intaCloseRightsModal(document.querySelector('#pdpl-modal'));
}

/**
 * True only when this looks like a Shopify storefront (not a random script setting window.Shopify = {}).
 * Prevents creating fake Shopify globals on non-Shopify sites — those caused setTrackingConsent to be missing → TypeError.
 */
function intaIsShopifyStorefrontContext() {
    let s = window.Shopify;
    if (!s || typeof s !== "object") return false;
    return typeof s.loadFeatures === "function" || typeof s.shop === "string" || typeof s.theme === "object";
}

/**
 * Disable Shopify’s native Customer Privacy / cookie banner while Intastellar is active.
 * Shopify checks customerPrivacy.shouldShowBanner(); we also hide known DOM + inject CSS.
 * Does NOT create window.Shopify on non-Shopify sites (avoids empty customerPrivacy without setTrackingConsent).
 */
function intaHideShopifyNativeConsentBanner() {
    try {
        if (!intaIsShopifyStorefrontContext()) {
            return;
        }
        window.Shopify.customerPrivacy = window.Shopify.customerPrivacy || {};
        // Do not stub setTrackingConsent — Shopify's consent-tracking-api provides it; a no-op breaks sync and can cause "not a function" if the object is replaced later.
        window.Shopify.customerPrivacy.shouldShowBanner = function () {
            return false;
        };

        if (!document.getElementById('inta-shopify-native-banner-hide')) {
            let st = document.createElement('style');
            st.id = 'inta-shopify-native-banner-hide';
            st.textContent =
                '#shopify-pc__banner, #shopify-pc__prefs, .shopify-pc__banner, .shopify-pc__prefs, ' +
                '[data-shopify-pc-banner], [id^="shopify-pc"] { display: none !important; ' +
                'visibility: hidden !important; pointer-events: none !important; opacity: 0 !important; }';
            (document.head || document.documentElement).appendChild(st);
        }

        let shopifyPcSelectors = [
            '#shopify-pc__banner',
            '#shopify-pc__prefs',
            '.shopify-pc__banner',
            '.shopify-pc__prefs',
            '[data-shopify-pc-banner]',
        ];
        for (let si = 0; si < shopifyPcSelectors.length; si++) {
            try {
                document.querySelectorAll(shopifyPcSelectors[si]).forEach(function (el) {
                    el.style.setProperty('display', 'none', 'important');
                    el.setAttribute('hidden', '');
                    el.setAttribute('aria-hidden', 'true');
                });
            } catch (e) { /* ignore */ }
        }
    } catch (e) { /* ignore */ }
}

let intaShopifyHideBannerRaf = null;
function intaScheduleHideShopifyNativeBanner() {
    if (intaShopifyHideBannerRaf != null) {
        return;
    }
    intaShopifyHideBannerRaf = requestAnimationFrame(function () {
        intaShopifyHideBannerRaf = null;
        intaHideShopifyNativeConsentBanner();
    });
}

/** Watch for late-injected Shopify banners (e.g. after loadFeatures) for a short window */
(function intaObserveShopifyBannerSuppression() {
    intaHideShopifyNativeConsentBanner();
    if (typeof MutationObserver === 'undefined') {
        return;
    }
    let mo = new MutationObserver(function () {
        intaScheduleHideShopifyNativeBanner();
    });
    function attach() {
        if (!document.body) {
            return;
        }
        mo.observe(document.body, { childList: true, subtree: true });
    }
    if (document.body) {
        attach();
    } else {
        document.addEventListener('DOMContentLoaded', attach);
    }
    setTimeout(function () {
        try {
            mo.disconnect();
        } catch (e) { /* ignore */ }
    }, 60000);
})();

/** Inline critical styles so CMP UI stays hidden until cookie state is applied (prevents CLS / flash). */
function intaInjectCmpCriticalStyles() {
    if (document.getElementById('inta-cmp-critical-styles')) {
        return;
    }
    var style = document.createElement('style');
    style.id = 'inta-cmp-critical-styles';
    style.textContent =
        'intastellarconsents.inta-cmp-not-ready{visibility:hidden!important;pointer-events:none!important;}' +
        'html.inta-cmp-has-consent .intastellarCookieConstents:not(.--active){display:none!important;}' +
        '.intastellarCookieConstents{display:none!important;}' +
        '.intastellarCookieConstents.--active{display:grid!important;}' +
        '.intastellarCookie-settings__container{opacity:0!important;visibility:hidden!important;pointer-events:none!important;transform:scale(0)!important;}' +
        '.intastellarCookie-settings__container.intastellarCookie-settings__container--expand{opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:scale(1)!important;}' +
        '.intastellarToolTip{opacity:0!important;visibility:hidden!important;}' +
        '.intastellarCookie-settingsContainer:hover .intastellarToolTip{opacity:1!important;visibility:visible!important;}';
    (document.head || document.documentElement).appendChild(style);
    if (intaHasStoredConsentCookie()) {
        document.documentElement.classList.add('inta-cmp-has-consent');
    }
}

function intaHasStoredConsentCookie() {
    // With TCF on, a consent cookie saved before it was (no tcString) never disclosed the
    // vendors, so it can't back a TC string — ask again instead of treating it as consent.
    // Same once the stored TC string is about to expire (13 months).
    if (intaTcfEnabled() && (!getTcStringFromCookie() || intaTcfStoredStringExpired())) {
        return false;
    }
    try {
        var cookieName = (typeof int_hideCookieBannerName !== 'undefined' && int_hideCookieBannerName)
            || 'IntastellarConsentSolution';
        var dc = document.cookie || '';
        if (dc.indexOf(cookieName + '=') !== -1 && dc.indexOf('__inta') !== -1) {
            return true;
        }
        if (typeof getCookie === 'function') {
            var c = getCookie(cookieName);
            if (c && c.indexOf && c.indexOf('__inta') > -1) {
                return true;
            }
        }
    } catch (e) {
        return false;
    }
    return false;
}

function intaApplyCmpVisibilityFromCookie() {
    var overlay = window._IntastellarConsentsBanner;
    var root = window.intaconsents;
    // Jurisdiction Configuration can leave a visitor without a banner (regulation not enabled):
    // the banner then stays closed as if they had chosen, and the settings button still opens it
    var jurisdiction = window.__intaJurisdiction;
    var hasConsent = intaHasStoredConsentCookie() || Boolean(jurisdiction && jurisdiction.showBanner === false);
    var isFloating = window.INTA && window.INTA.settings && window.INTA.settings.design === 'premium';
    var design = window.INTA && window.INTA.settings && window.INTA.settings.design;

    if (hasConsent) {
        document.documentElement.classList.add('inta-cmp-has-consent');
    } else {
        document.documentElement.classList.remove('inta-cmp-has-consent');
    }

    if (overlay) {
        if (hasConsent) {
            overlay.classList.remove('--active');
        } else {
            overlay.classList.add('--active');
            if (typeof window._intaBannerShownAt === 'undefined') {
                window._intaBannerShownAt = Date.now();
                if (typeof window.__tcfapiDispatchConsentChanged === 'function') {
                    window.__tcfapiDispatchConsentChanged('cmpuishown');
                }
            }
            if (window.dataLayer) {
                window.dataLayer.push({ event: 'intastellar_consents_widget_visible' });
            }
        }
    }

    var settingsPanel = document.querySelector('.intastellarCookie-settings__container');
    if (settingsPanel && hasConsent) {
        settingsPanel.classList.remove('intastellarCookie-settings__container--expand');
    }

    // Same idea for the categories/"Show details" panel: learnMore() only
    // ever toggles .intReadMore's "view" class, nothing ever clears it when
    // the card itself closes (Accept/Decline/Save all funnel through here).
    // Without this, declining or saving while the panel is open leaves
    // "view" set, and reopening the banner later (nova's :has(.intReadMore
    // .view) panel in particular) jumps straight back into the categories
    // panel instead of the compact card.
    var readMore = document.querySelector('.intReadMore');
    if (readMore && hasConsent) {
        readMore.classList.remove('view');
        intaSyncPremiumDetailsPanel();
        intaTcfSyncTabs();
        // learnMore() also flips this button's label between show/hide
        // based on the class it's toggling — reset it to match, so it
        // doesn't say "Hide details" right after reopening a banner whose
        // categories panel isn't actually open.
        var learnMoreBtn = document.querySelector('.intLearnMoreBtn');
        if (learnMoreBtn) {
            learnMoreBtn.innerHTML = (typeof intastellarShowHideDetailsText !== 'undefined' && intastellarShowHideDetailsText)
                || 'Show details';
        }
    }

    if (hasConsent) {
        document.documentElement.classList.remove('noScroll');
    } else {
        document.documentElement.classList.add('noScroll');
    }

    if (root) {
        var floatBtn = root.querySelector('.intastellarCookie-settings');
        if (floatBtn) {
            if (isFloating || design === 'bannerV2' || hasConsent) {
                floatBtn.style.display = '';
            } else {
                floatBtn.style.display = 'none';
            }
        }
        root.classList.remove('inta-cmp-not-ready');
    }
}

window.intaApplyCmpVisibilityFromCookie = intaApplyCmpVisibilityFromCookie;
intaInjectCmpCriticalStyles();

const IntastellarCookieConsent = {
    // Store reference to the banner element
    _banner: null,
    renew: function () {
        // nova only, and only once a choice has already been recorded
        // (returning visitor, html.inta-cmp-has-consent): clicking the
        // persistent cookie icon toggles the card open/closed instead of
        // only ever opening it. First-time visitors (no consent cookie yet)
        // keep the original "always open" behavior on every other design —
        // the card is the thing they're meant to be deciding on, not
        // something to casually dismiss by clicking its own badge.
        var isActive = true;
        if (typeof moreSettings !== 'undefined') {
            var isNovaReturningVisitorToggle = window.INTA && window.INTA.settings
                && window.INTA.settings.design === "nova"
                && document.documentElement.classList.contains('inta-cmp-has-consent');
            if (isNovaReturningVisitorToggle) {
                moreSettings.classList.toggle("--active");
                isActive = moreSettings.classList.contains("--active");
                document.documentElement.classList.toggle("noScroll", isActive);
            } else {
                moreSettings.classList.add("--active");
                document.documentElement.classList.add("noScroll");
            }
        }
        if (window.intaconsents) {
            var floatBtn = window.intaconsents.querySelector('.intastellarCookie-settings');
            if (floatBtn) {
                floatBtn.style.display = '';
            }
        }
        if (!isActive) {
            // Closing, not opening — skip the "shown" side effects below.
            return;
        }
        if (typeof window._intaBannerShownAt === 'undefined') {
            window._intaBannerShownAt = Date.now();
        }
        if (window.dataLayer) {
            window.dataLayer.push({ event: "intastellar_consents_widget_visible" });
        }
        intaHideShopifyNativeConsentBanner();
    },
    remove: function (template) {
        // Use direct reference if available
        if (template && template.classList) {
            template.classList.remove("--active");
        } else if (this._banner) {
            this._banner.classList.remove("--active");
        }
    },
    initialize: function (template) {
        const self = this;
        function appendBannerWhenBodyReady() {
            function doAppend() {
                if (!document.body || !self._banner) {
                    return;
                }
                if (!document.body.contains(self._banner)) {
                    self._banner.classList.add('inta-cmp-not-ready');
                    document.body.appendChild(self._banner);
                }
                intaApplyCmpVisibilityFromCookie();
            }
            if (document.body) {
                doAppend();
                return;
            }
            function tryAppend() {
                if (document.body) {
                    doAppend();
                } else {
                    requestAnimationFrame(tryAppend);
                }
            }
            if (document.readyState === "loading") {
                document.addEventListener("DOMContentLoaded", tryAppend);
            } else {
                requestAnimationFrame(tryAppend);
            }
        }
        function initTemplate() {
            if (!self._banner && template !== false) {
                self._banner = template;
                self._banner.classList.add('inta-cmp-not-ready');
                appendBannerWhenBodyReady();
                if (window.INTA && window.INTA.settings && window.INTA.settings.lgpd) {
                    createLGPDModal();
                }
                if (window.INTA && window.INTA.settings && window.INTA.settings.popia) {
                    createPOPIAModal();
                }
                if (window.INTA && window.INTA.settings && window.INTA.settings.law25) {
                    createLaw25Modal();
                } else if (window.INTA && window.INTA.settings && window.INTA.settings.pipeda) {
                    createPIPEDAModal();
                }
                if (window.INTA && window.INTA.settings && window.INTA.settings.australianPrivacy) {
                    createAustralianPrivacyModal();
                }
                if (window.INTA && window.INTA.settings && window.INTA.settings.pdpl) {
                    createPDPLModal();
                }
            } else {
                intaApplyCmpVisibilityFromCookie();
            }
            intaHideShopifyNativeConsentBanner();
        }

        function loadRemoteConfig() {
            let host = window.location.host
                .replace(/^(?:www\.)?/i, "")
                .replace(/:\d+$/, "");

            const url = `https://downloads.intastellarsolutions.com/cookieconsents/${host}/config.js`;

            return fetch(url, { method: "HEAD" })
                .then(res => {
                    if (res.ok) {
                        return new Promise(resolve => {
                            const script = document.createElement("script");
                            script.src = url;
                            script.onload = resolve;
                            script.onerror = resolve;
                            document.head.appendChild(script);
                        });
                    }
                })
                .catch(() => {
                    console.warn("No INTA config found for host:", host);
                });
        }

        function waitForINTA(timeout = 3000) {
            return new Promise(resolve => {
                if (typeof window.INTA !== "undefined") {
                    return resolve(true);
                }

                const start = Date.now();
                const timer = setInterval(() => {
                    if (typeof window.INTA !== "undefined") {
                        clearInterval(timer);
                        resolve(true);
                    } else if (Date.now() - start > timeout) {
                        clearInterval(timer);
                        resolve(false);
                    }
                }, 100);
            });
        }

        // Core logic
        waitForINTA().then(found => {
            if (found) {
                initTemplate();
            } else {
                loadRemoteConfig().then(() => {
                    initTemplate();
                });
            }
        });
    }
}

// Patch: Hook into consent save/deny actions
// Try to patch IntastellarCookieConsent.remove and any save/deny logic
const originalRemove = IntastellarCookieConsent.remove;
IntastellarCookieConsent.remove = function (template) {
    if (typeof originalRemove === 'function') {
        originalRemove.apply(this, arguments);
    }
    // After consent is removed/denied, dispatch TCF update
    dispatchTCFConsentChangedIfAvailable();
};

// Patch: Hook into consent save logic (look for save/accept button logic)
// If you have a function that handles consent save, call dispatchTCFConsentChangedIfAvailable() at the end
// Example: If you have a function like saveConsent() or acceptAllCookies(), patch it here

// Try to patch global save/accept/deny functions if they exist
if (typeof window.saveConsent === 'function') {
    const originalSaveConsent = window.saveConsent;
    window.saveConsent = function () {
        const result = originalSaveConsent.apply(this, arguments);
        dispatchTCFConsentChangedIfAvailable();
        if (typeof updateVwoConsent === 'function') updateVwoConsent(window.intaCookieConsents || {});
        return result;
    };
}
if (typeof window.acceptAllCookies === 'function') {
    const originalAcceptAllCookies = window.acceptAllCookies;
    window.acceptAllCookies = function () {
        const result = originalAcceptAllCookies.apply(this, arguments);
        dispatchTCFConsentChangedIfAvailable();
        if (typeof updateVwoConsent === 'function') updateVwoConsent(window.intaCookieConsents || {});
        return result;
    };
}
if (typeof window.denyAllCookies === 'function') {
    const originalDenyAllCookies = window.denyAllCookies;
    window.denyAllCookies = function () {
        const result = originalDenyAllCookies.apply(this, arguments);
        dispatchTCFConsentChangedIfAvailable();
        if (typeof updateVwoConsent === 'function') updateVwoConsent(window.intaCookieConsents || {});
        return result;
    };
}

// Use tcString in your __tcfapi response


// --- TCF 2.2 API stub with event listener registry and dynamic dispatch ---
// Not exposed at all until intaTcfEnabled() is true — a page with no window.__tcfapi
// correctly signals "no CMP here" rather than a fake one with an unregistered CmpId.
if (intaTcfEnabled()) {
(function () {
    // TCF event listener registry
    let tcfListeners = {};
    let tcfListenerId = 1;
    let lastUserActionAt = 0;  // timestamp when useractioncomplete was last dispatched
    const USER_ACTION_WINDOW_MS = 30000;  // getTCData returns useractioncomplete for this long after dispatch

    let settings = window.INTA.settings;
    // Calls vendor tags made against the boot stub (gdpr.dev.js) before this file loaded.
    let stubQueue = (typeof window.__tcfapi === 'function' && Array.isArray(window.__tcfapi.a)) ? window.__tcfapi.a : [];

    /** Boolean array (index 0 = ID 1) → TCF's {id: boolean} map. */
    function idMap(flags) {
        let map = {};
        (flags || []).forEach(function (flag, i) { map[i + 1] = !!flag; });
        return map;
    }

    function displayStatus() {
        let banner = window._IntastellarConsentsBanner;
        return (banner && banner.classList && banner.classList.contains('--active')) ? 'visible' : 'hidden';
    }

    // Serve the string saved with the user's last choice (see intaTcfUpdateConsent) — never
    // re-encode here, or every call would mint new timestamps and drop the stored vendor choices.
    // No stored string yet means the user hasn't decided, so the UI is (about to be) shown.
    function buildTCData(eventStatus, listenerIdOverride) {
        let tcString = intaConsentsObjectVariable.tcString || getTcStringFromCookie();
        // An expiring string is being asked for again — don't keep handing it out meanwhile.
        if (tcString && intaTcfStoredStringExpired()) {
            tcString = null;
        }
        let decoded = null;
        if (tcString) {
            try { decoded = window.IABTCF.TCString.decode(tcString); } catch (e) { decoded = null; }
        }
        return {
            tcString: tcString || '',
            tcfPolicyVersion: decoded ? decoded.tcfPolicyVersion : 5,
            cmpId: intaTcfCmpId(),
            cmpVersion: INTA_TCF_CMP_VERSION,
            gdprApplies: intaTcfGdprApplies(),
            eventStatus: tcString ? (eventStatus || 'tcloaded') : 'cmpuishown',
            cmpStatus: 'loaded',
            listenerId: listenerIdOverride || undefined,
            isServiceSpecific: decoded ? decoded.isServiceSpecific : true,
            useNonStandardTexts: decoded ? decoded.useNonStandardStacks : false,
            publisherCC: decoded ? decoded.publisherCC : intaTcfPublisherCountryCode(),
            purposeOneTreatment: decoded ? decoded.purposeOneTreatment : false,
            purpose: {
                consents: idMap(decoded && decoded.purposes),
                legitimateInterests: idMap(decoded && decoded.purposeLegitInterests)
            },
            vendor: {
                consents: idMap(decoded && decoded.vendors),
                legitimateInterests: idMap(decoded && decoded.vendorsLI)
            },
            specialFeatureOptins: idMap(decoded && decoded.specialFeatureOptIns.split('').map(function (b) { return b === '1'; })),
            // No publisher TC segment is issued, so publisher purposes/restrictions are empty.
            publisher: {
                consents: {},
                legitimateInterests: {},
                customPurpose: { consents: {}, legitimateInterests: {} },
                restrictions: {}
            }
        };
    }

    function buildPingReturn() {
        return {
            gdprApplies: intaTcfGdprApplies(),
            cmpLoaded: true,
            cmpStatus: 'loaded',
            displayStatus: displayStatus(),
            apiVersion: '2.2',
            cmpVersion: INTA_TCF_CMP_VERSION,
            cmpId: intaTcfCmpId(),
            gvlVersion: intaGvlVersion() || new window.IABTCF.TCModel().vendorListVersion,
            tcfPolicyVersion: 5
        };
    }

    function dispatchTCFEvent(eventStatus) {
        let status = (eventStatus === 'tcloaded' || eventStatus === 'cmpuishown') ? eventStatus : 'useractioncomplete';
        if (status === 'useractioncomplete') lastUserActionAt = Date.now();
        Object.keys(tcfListeners).forEach(function (id) {
            let cb = tcfListeners[id];
            if (typeof cb === 'function') {
                let tcData = buildTCData(status, parseInt(id));
                cb(tcData, true);
            }
        });
    }

    window.__tcfapi = function (command, version, callback, parameter) {
        if (typeof callback !== 'function') {
            return;
        }
        if (command === 'ping') {
            callback(buildPingReturn());
        } else if (command === 'getTCData') {
            let getStatus = (lastUserActionAt && (Date.now() - lastUserActionAt) < USER_ACTION_WINDOW_MS)
                ? 'useractioncomplete' : 'tcloaded';
            let tcData = buildTCData(getStatus);
            callback(tcData, true);
        } else if (command === 'addEventListener') {
            let id = tcfListenerId++;
            tcfListeners[id] = callback;
            // Initial eventStatus is 'tcloaded' per spec
            let tcData = buildTCData('tcloaded', id);
            callback(tcData, true);
        } else if (command === 'removeEventListener') {
            // parameter is the listenerId
            if (parameter && tcfListeners[parameter]) {
                delete tcfListeners[parameter];
                callback(true);
            } else {
                callback(false);
            }
        } else {
            callback(null, false);
        }
    };

    // Expose a function to dispatch TCF events after consent changes
    // eventStatus: 'useractioncomplete' (user clicked) | 'tcloaded' (no user action) | 'cmpuishown' (UI shown)
    window.__tcfapiDispatchConsentChanged = function (eventStatus) {
        dispatchTCFEvent(eventStatus);
    };

    stubQueue.forEach(function (args) {
        window.__tcfapi.apply(null, args);
    });
    stubQueue.length = 0;

    // Accept/decline-all encode against the GVL's vendors, so have it ready before the first click.
    if (typeof requestIdleCallback === 'function') {
        requestIdleCallback(fetchGVL, { timeout: 3000 });
    } else {
        setTimeout(fetchGVL, 1000);
    }
})();
}

// Recommended approach for monitoring: use addEventListener to detect user consent actions
if (typeof window.__tcfapi === 'function') {
    window.__tcfapi('addEventListener', 2, function (tcData, success) {
        if (success && tcData.eventStatus === 'useractioncomplete') {
            if (window.dataLayer) window.dataLayer.push({ event: 'intastellar_tcf_useractioncomplete', tcData: tcData });
            window.dispatchEvent(new CustomEvent('intastellar_consent_user_action', { detail: tcData }));
        }
    });
}

const intaStyleLink = document.createElement('link');
intaStyleLink.rel = 'stylesheet';
intaStyleLink.type = 'text/css';
intaStyleLink.href = (typeof intastellarDevMode !== 'undefined' && intastellarDevMode)
    ? '../../dev/styles/' + cookieBannerStyles[window.INTA.settings.design || "overlay"] + '?v=' + new Date().getTime()
    // Built from dev/styles/ by the minify workflow and deployed with this repo, so a design
    // change ships with the push. No per-load cache-buster: the CDN's Cache-Control (vercel.json)
    // keeps browsers at most 10 minutes behind a deploy.
    : 'https://cdn.intastellar.eu/styles/' + cookieBannerStyles[window.INTA.settings.design || "overlay"];
intaStyleLink.media = 'all';
intaInsertStylesheetLinkInHead(intaStyleLink);

// "nova" card background: optional per-site brand override. nova.css's
// --inta-nova-card-bg (and everything derived from it — the badge ring, the
// reopen bubble, the CCPA pill, the LGPD/POPIA icon + buttons) is set as an
// inline custom property on the root element, which beats the stylesheet's
// :root default regardless of load order. --inta-nova-card-fg is set
// alongside it (same darkLightCheck() used for the brand/accept button
// elsewhere in this file) so text/border contrast flips to dark-on-light for
// a light override instead of staying white-on-white; nova.css's own
// --inta-nova-card-muted/-border and the "Show details" button border all
// derive from this one variable, so setting it is enough to keep the whole
// card readable regardless of which background color a site picks.
if (window.INTA.settings.design === "nova" && window.INTA.settings.novaBackgroundColor) {
    document.documentElement.style.setProperty("--inta-nova-card-bg", window.INTA.settings.novaBackgroundColor);
    document.documentElement.style.setProperty(
        "--inta-nova-card-fg",
        darkLightCheck(window.INTA.settings.novaBackgroundColor) === "light" ? "#1a1a1f" : "#ffffff"
    );
}

let intastellarCookieLanguageSettings = "Cookie Indstillinger";
if (intastellarCookieLanguage == "de" || intastellarCookieLanguage == "de-DE" || window.INTA.settings.language == "de" || window.INTA.settings.language == "german") {
    intastellarCookieLanguageSettings = "Cookie Einstellungen";
} else if (intastellarCookieLanguage == "en" || intastellarCookieLanguage == "en-US" || window.INTA.settings.language == "en" || window.INTA.settings.language == "english") {
    intastellarCookieLanguageSettings = "Cookie Settings";
} else if (intastellarCookieLanguage == "es" || intastellarCookieLanguage == "es-ES" || window.INTA.settings.language == "es" || window.INTA.settings.language == "english") {
    intastellarCookieLanguageSettings = "Configuración de cookies";
} else if (intastellarCookieLanguage == "fr" || window.INTA.settings.language == "fr" || window.INTA.settings.language == "french") {
    intastellarCookieLanguageSettings = "Paramètres des cookies";
} else if (intastellarCookieLanguage == "sv" || window.INTA.settings.language == "sv" || window.INTA.settings.language == "swedish") {
    intastellarCookieLanguageSettings = "Kakinställningar";
} else if (intastellarCookieLanguage == "no" || window.INTA.settings.language == "no" || window.INTA.settings.language == "norwegian") {
    intastellarCookieLanguageSettings = "Informasjonskapselinnstillinger";
} else if (intastellarCookieLanguage == "nl" || window.INTA.settings.language == "nl" || window.INTA.settings.language == "dutch") {
    intastellarCookieLanguageSettings = "Cookie-instellingen";
} else if (intastellarCookieLanguage == "it" || window.INTA.settings.language == "it" || window.INTA.settings.language == "italian") {
    intastellarCookieLanguageSettings = "Impostazioni dei cookie";
} else if (intastellarCookieLanguage == "fi" || window.INTA.settings.language == "fi" || window.INTA.settings.language == "finnish") {
    intastellarCookieLanguageSettings = "Evästeasetukset";
} else if (intastellarCookieLanguage == "ru" || window.INTA.settings.language == "ru" || window.INTA.settings.language == "russian") {
    intastellarCookieLanguageSettings = "Настройки файлов cookie";
} else if (intastellarCookieLanguage == "pl" || window.INTA.settings.language == "pl" || window.INTA.settings.language == "polish") {
    intastellarCookieLanguageSettings = "Ustawienia plików cookie";
} else if (intastellarCookieLanguage == "da" || intastellarCookieLanguage == "da-DK" || window.INTA.settings.language == "da" || window.INTA.settings.language == "danish") {
    intastellarCookieLanguageSettings = "Cookie Indstillinger";
} else if (intastellarCookieLanguage == "pt" || intastellarCookieLanguage == "pt-PT" || window.INTA.settings.language == "pt" || window.INTA.settings.language == "portuguese") {
    intastellarCookieLanguageSettings = "Configurações de cookies";
} else if (intastellarCookieLanguage == "zh" || intastellarCookieLanguage == "zh-CN" || window.INTA.settings.language == "zh" || window.INTA.settings.language == "chinese") {
    intastellarCookieLanguageSettings = "Cookie 设置";
} else if (intastellarCookieLanguage == "ja" || intastellarCookieLanguage == "ja-JP" || window.INTA.settings.language == "ja" || window.INTA.settings.language == "japanese") {
    intastellarCookieLanguageSettings = "Cookie 設定";
} else if (intastellarCookieLanguage == "ko" || intastellarCookieLanguage == "ko-KR" || window.INTA.settings.language == "ko" || window.INTA.settings.language == "korean") {
    intastellarCookieLanguageSettings = "쿠키 설정";
} else if (intastellarCookieLanguage == "tr" || intastellarCookieLanguage == "tr-TR" || window.INTA.settings.language == "tr" || window.INTA.settings.language == "turkish") {
    intastellarCookieLanguageSettings = "Çerez Ayarları";
} else if (intastellarCookieLanguage == "cs" || intastellarCookieLanguage == "cs-CZ" || window.INTA.settings.language == "cs" || window.INTA.settings.language == "czech") {
    intastellarCookieLanguageSettings = "Nastavení cookies";
} else if (intastellarCookieLanguage == "hu" || intastellarCookieLanguage == "hu-HU" || window.INTA.settings.language == "hu" || window.INTA.settings.language == "hungarian") {
    intastellarCookieLanguageSettings = "Cookie beállítások";
} else if (intastellarCookieLanguage == "el" || intastellarCookieLanguage == "el" || window.INTA.settings.language == "el" || window.INTA.settings.language == "greek") {
    intastellarCookieLanguageSettings = "Ρυθμίσεις Cookies";
} else if (intastellarCookieLanguage == "ar" || intastellarCookieLanguage == "ar" || window.INTA.settings.language == "ar" || window.INTA.settings.language == "arabic") {
    intastellarCookieLanguageSettings = "إعدادات ملفات تعريف الارتباط";
} else if (intastellarCookieLanguage == "hi" || intastellarCookieLanguage == "hi" || window.INTA.settings.language == "hi" || window.INTA.settings.language == "hindi") {
    intastellarCookieLanguageSettings = "कुकी सेटिंग्स";
} else if (intastellarCookieLanguage == "th" || intastellarCookieLanguage == "th-TH" || window.INTA.settings.language == "th" || window.INTA.settings.language == "thai") {
    intastellarCookieLanguageSettings = "การตั้งค่า Cookie";
} else if (intastellarCookieLanguage == "af" || intastellarCookieLanguage == "af-ZA" || window.INTA.settings.language == "af" || window.INTA.settings.language == "afrikaans") {
    intastellarCookieLanguageSettings = "Koekie Instellings";
} else if (intastellarCookieLanguage == "bg" || intastellarCookieLanguage == "bg-BG" || window.INTA.settings.language == "bg" || window.INTA.settings.language == "bulgarian") {
    intastellarCookieLanguageSettings = "Настройки на бисквитките";
} else if (intastellarCookieLanguage == "ro" || intastellarCookieLanguage == "ro-RO" || window.INTA.settings.language == "ro" || window.INTA.settings.language == "romanian") {
    intastellarCookieLanguageSettings = "Setări cookie";
} else if (intastellarCookieLanguage == "he" || intastellarCookieLanguage == "he-IL" || window.INTA.settings.language == "he" || window.INTA.settings.language == "hebrew") {
    intastellarCookieLanguageSettings = "הגדרות עוגיות";
} else if (intastellarCookieLanguage == "uk" || intastellarCookieLanguage == "uk-UA" || window.INTA.settings.language == "uk" || window.INTA.settings.language == "ukrainian") {
    intastellarCookieLanguageSettings = "Налаштування куків";
}

// nova's categories-panel heading (nova.css's content-footer::before) was a
// hardcoded English "Categories" — CSS `content` has no way to be
// locale-aware on its own, so every other language in the panel was
// correctly translated except that one heading. Reusing the
// already-fully-translated intastellarCookieLanguageSettings string above
// (the same "Cookie Settings"/"Cookie Einstellungen"/… computed for every
// supported language right above this) avoids needing a second translation
// table just for this heading.
if (window.INTA.settings.design === "nova" || window.INTA.settings.design === "premium") {
    // premium's details panel (premium.css) uses the same heading.
    document.documentElement.style.setProperty("--inta-nova-panel-heading", JSON.stringify(intastellarCookieLanguageSettings));
}

moreSettings.setAttribute("class", "intastellarCookieConstents");
moreSettingsContent.setAttribute("class", "intastellarCookieConstents__content");
moreintHeader.setAttribute("class", "intastellarCookieConstents__content-intHeader");
moreFooter.setAttribute("class", "intastellarCookieConstents__content-footer");
moreFooter.addEventListener("click", (e) => {
    const btn = e.target.closest(".intaExpandCookieList");
    if (!btn || !moreFooter.contains(btn)) return;
    btn.querySelector(".intastellar__arrow")?.classList.toggle("open");
    btn.parentElement.querySelector(".intaCookieListOverview")?.classList.toggle("view");
});

moreContentText.setAttribute("class", "intastellarCookieConstents__content-main");;

const intastellarCookieConstents__Container = document.createElement("div");
const intastellarCookieButtons = document.createElement("section");


const testSection = document.createElement("section");
testSection.setAttribute("class", "intastellarCookieConstents__contentC");
testSection.appendChild(moreintHeader);
testSection.appendChild(moreContentText);

let vendorListContainer = document.createElement('div');
vendorListContainer.id = 'vendor-list';
vendorListContainer.classList.add("vendor-container");
vendorListContainer.innerHTML = '<h3>Vendors</h3>';

function getTcStringFromCookie() {
    try {
        let c = typeof getCookie === 'function' ? getCookie(int_hideCookieBannerName) : null;
        if (c && c.indexOf && c.indexOf('__inta') > -1) {
            let parts = c.split('.');
            let decoded = parts[2] ? JSON.parse(decodeIntaConsentsObject(parts[2]) || '{}') : {};
            return decoded.tcString || null;
        }
    } catch (e) {}
    return null;
}

    if (!vendorListContainer._intaDeviceStorageListener) {
        vendorListContainer._intaDeviceStorageListener = true;
        vendorListContainer.addEventListener("click", intaDeviceStorageToggleClick);
    }

/**
 * Per-vendor choices by GVL vendor ID: the source of truth for vendor consent / legitimate
 * interest. Rendered checkboxes only mirror it, so the list can render in pages and the
 * bulk buttons still cover vendors that were never scrolled into view.
 */
let intaVendorChoices = { ready: false, consents: {}, legitimateInterests: {} };

/** Seed choices from the stored TC string; new visitors start with consent off and legitimate interest on (not objected). */
function intaVendorChoicesInit(vendors) {
    if (intaVendorChoices.ready) {
        return;
    }
    let previous = intaTcfDecodeStored();
    // The vendor list only exists on TCF sites, and TCF forbids pre-ticked consent.
    let defaultConsent = false;
    vendors.forEach(function (vendor) {
        let id = parseInt(vendor.id, 10);
        let known = previous && id <= previous.maxVendorId;
        intaVendorChoices.consents[id] = known ? !!previous.vendors[id - 1] : defaultConsent;
        if (intaGvlVendorHasLegit(vendor)) {
            intaVendorChoices.legitimateInterests[id] = (previous && id <= previous.maxVendorIdLI) ? !!previous.vendorsLI[id - 1] : true;
        }
    });
    intaVendorChoices.ready = true;
}

/** Mirror one vendor's stored choice onto its checkboxes, if that row is rendered. */
function intaVendorSyncCheckboxes(id) {
    let cb = document.getElementById('vendor' + id);
    let legitCb = document.getElementById('vendor' + id + '-legit');
    if (cb) cb.checked = !!intaVendorChoices.consents[id];
    if (legitCb) legitCb.checked = !!intaVendorChoices.legitimateInterests[id];
}

const INTA_VENDOR_PAGE_SIZE = 50;
let __intaVendorListLoaded = false;
let __intaVendorList = [];
let __intaVendorFiltered = [];
let __intaVendorRendered = 0;
let __intaVendorSearchTimer = null;

function intaVendorText(key, fallback) {
    return intaEscapeHtmlAttr(intaGetTextOverride(key, fallback));
}

/** Privacy / LI-claim URLs in the banner language, else English, else whatever comes first. */
function intaVendorUrlsForLanguage(vendor) {
    let urls = Array.isArray(vendor.urls) ? vendor.urls : [];
    let lang = intaTcfConsentLanguage().toLowerCase();
    return urls.filter(function (u) { return u && String(u.langId).toLowerCase() === lang; })[0]
        || urls.filter(function (u) { return u && String(u.langId).toLowerCase() === 'en'; })[0]
        || urls[0]
        || {};
}

function intaVendorFormatDuration(seconds) {
    if (seconds <= 0) {
        return intaGetTextOverride('vendorCookieSession', 'Session');
    }
    let days = Math.round(seconds / 86400);
    if (days >= 1) {
        return days + ' ' + intaGetTextOverride(days === 1 ? 'vendorDay' : 'vendorDays', days === 1 ? 'day' : 'days');
    }
    let hours = Math.max(1, Math.round(seconds / 3600));
    return hours + ' ' + intaGetTextOverride(hours === 1 ? 'vendorHour' : 'vendorHours', hours === 1 ? 'hour' : 'hours');
}

/**
 * Standard TCF names (GVL v3, English), used when the loaded GVL payload carries no
 * names (e.g. a cached vendors-only response). They are fixed by TCF policy, so this
 * only needs touching when IAB adds or renames a purpose/feature.
 */
const INTA_TCF_DEFAULT_NAMES = {
    purposes: {
        1: "Store and/or access information on a device",
        2: "Use limited data to select advertising",
        3: "Create profiles for personalised advertising",
        4: "Use profiles to select personalised advertising",
        5: "Create profiles to personalise content",
        6: "Use profiles to select personalised content",
        7: "Measure advertising performance",
        8: "Measure content performance",
        9: "Understand audiences through statistics or combinations of data from different sources",
        10: "Develop and improve services",
        11: "Use limited data to select content"
    },
    specialPurposes: {
        1: "Ensure security, prevent and detect fraud, and fix errors",
        2: "Deliver and present advertising and content",
        3: "Save and communicate privacy choices"
    },
    features: {
        1: "Match and combine data from other data sources",
        2: "Link different devices",
        3: "Identify devices based on information transmitted automatically"
    },
    specialFeatures: {
        1: "Use precise geolocation data",
        2: "Identify devices based on information actively requested"
    },
    dataCategories: {
        1: "IP addresses",
        2: "Device characteristics",
        3: "Device identifiers",
        4: "Probabilistic identifiers",
        5: "Authentication-derived identifiers",
        6: "Browsing and interaction data",
        7: "User-provided data",
        8: "Non-precise location data",
        9: "Precise location data",
        10: "Users’ profiles",
        11: "Privacy choices"
    },
    stacks: {
        1: "Precise geolocation data, and identification through device scanning",
        42: "Personalised advertising and content, advertising and content measurement, audience research and services development"
    }
};

/** The two standard stacks (GVL v3), for grouping the first layer when the GVL has no stacks. */
const INTA_TCF_DEFAULT_STACKS = {
    1: { id: 1, purposes: [], specialFeatures: [1, 2] },
    42: { id: 42, purposes: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], specialFeatures: [] }
};

/** textOverrides key prefix per GVL section, e.g. `tcfPurpose3` — lets a site translate the names. */
const INTA_TCF_NAME_OVERRIDE_PREFIX = {
    purposes: "tcfPurpose",
    specialPurposes: "tcfSpecialPurpose",
    features: "tcfFeature",
    specialFeatures: "tcfSpecialFeature",
    dataCategories: "tcfDataCategory",
    stacks: "tcfStack"
};

/** Human-readable name for a GVL purpose/feature/data category: site override → loaded GVL → built-in table. */
function intaTcfName(kind, id) {
    let override = intaGetRawTextOverride(INTA_TCF_NAME_OVERRIDE_PREFIX[kind] + id);
    if (override !== null) {
        return override;
    }
    let entry = gvlCache && gvlCache[kind] && gvlCache[kind][id];
    if (entry && entry.name) {
        return entry.name;
    }
    return (INTA_TCF_DEFAULT_NAMES[kind] && INTA_TCF_DEFAULT_NAMES[kind][id]) || String(id);
}

/** Full TCF vendor disclosure — built only when a row is expanded, since ~1000 of these up front is a lot of DOM. */
function intaVendorDetailsHtml(vendor) {
    let retention = vendor.dataRetention || {};
    function nameOf(kind, id) {
        return intaEscapeHtmlAttr(intaTcfName(kind, id));
    }
    function retentionFor(perId, id) {
        let days = perId && perId[id] != null ? perId[id] : retention.stdRetention;
        return days != null ? ' <span class="inta-vendor-retention">(' + intaVendorText('vendorRetention', 'retention') + ': ' + intaEscapeHtmlAttr(days) + ' ' + intaVendorText('vendorDays', 'days') + ')</span>' : '';
    }
    function section(title, items) {
        if (!items.length) {
            return '';
        }
        return '<div class="inta-vendor-section"><strong>' + title + '</strong><ul>'
            + items.map(function (item) { return '<li>' + item + '</li>'; }).join('')
            + '</ul></div>';
    }
    let urls = intaVendorUrlsForLanguage(vendor);
    let parts = [];
    let links = [];
    if (urls.privacy) {
        links.push('<a class="intSettingsTitleLink" href="' + intaEscapeHtmlAttr(urls.privacy) + '" target="_blank" rel="noopener noreferrer">' + intaVendorText('vendorPrivacyPolicy', 'Privacy policy') + '</a>');
    }
    if (urls.legIntClaim && intaGvlVendorHasLegit(vendor)) {
        links.push('<a class="intSettingsTitleLink" href="' + intaEscapeHtmlAttr(urls.legIntClaim) + '" target="_blank" rel="noopener noreferrer">' + intaVendorText('vendorLegIntClaim', 'Legitimate interest at stake') + '</a>');
    }
    if (links.length) {
        parts.push('<div class="inta-vendor-links">' + links.join('') + '</div>');
    }
    parts.push(section(intaVendorText('vendorPurposesConsent', 'Purposes (consent)'),
        (vendor.purposes || []).map(function (id) { return nameOf('purposes', id) + retentionFor(retention.purposes, id); })));
    parts.push(section(intaVendorText('vendorPurposesLegInt', 'Purposes (legitimate interest)'),
        (vendor.legIntPurposes || []).map(function (id) { return nameOf('purposes', id) + retentionFor(retention.purposes, id); })));
    parts.push(section(intaVendorText('vendorSpecialPurposes', 'Special purposes'),
        (vendor.specialPurposes || []).map(function (id) { return nameOf('specialPurposes', id) + retentionFor(retention.specialPurposes, id); })));
    parts.push(section(intaVendorText('vendorFeatures', 'Features'),
        (vendor.features || []).map(function (id) { return nameOf('features', id); })));
    parts.push(section(intaVendorText('vendorSpecialFeatures', 'Special features'),
        (vendor.specialFeatures || []).map(function (id) { return nameOf('specialFeatures', id); })));
    parts.push(section(intaVendorText('vendorDataCategories', 'Data categories'),
        (vendor.dataDeclaration || []).map(function (id) { return nameOf('dataCategories', id); })));

    let storage = [];
    let yes = intaVendorText('vendorYes', 'Yes');
    let no = intaVendorText('vendorNo', 'No');
    storage.push(intaVendorText('vendorUsesCookies', 'Uses cookies') + ': ' + (vendor.usesCookies ? yes : no));
    if (vendor.usesCookies && typeof vendor.cookieMaxAgeSeconds === 'number') {
        storage.push(intaVendorText('vendorCookieMaxAge', 'Maximum cookie lifetime') + ': ' + intaEscapeHtmlAttr(intaVendorFormatDuration(vendor.cookieMaxAgeSeconds)));
    }
    if (vendor.usesCookies) {
        storage.push(intaVendorText('vendorCookieRefresh', 'Cookie lifetime can be refreshed') + ': ' + (vendor.cookieRefresh ? yes : no));
    }
    storage.push(intaVendorText('vendorNonCookieAccess', 'Uses other storage (e.g. localStorage)') + ': ' + (vendor.usesNonCookieAccess ? yes : no));
    parts.push(section(intaVendorText('vendorDeviceStorage', 'Device storage'), storage));
    parts.push(intaDeviceStorageDisclosureBlock(vendor));
    return parts.join('');
}

function intaVendorRowHtml(vendor) {
    let id = parseInt(vendor.id, 10);
    let name = intaEscapeHtmlAttr(String(vendor.name || '').trim());
    let hasLegit = intaGvlVendorHasLegit(vendor);
    // `for` matters: without it a <label> controls its first labelable descendant, which
    // here is the "Show details" <button>, so clicking the switch would open the details.
    return '<label class="checkMarkContainer" for="vendor' + id + '">'
        + '<span class="intSettingsTitle">'
        + '<span class="inta-vendor-name">' + name + '</span>'
        + '<button type="button" class="inta-vendor-details-toggle" aria-expanded="false" aria-controls="inta-vendor-details-' + id + '">' + intaVendorText('vendorShowDetails', 'Show details') + '</button>'
        + '</span>'
        + '<span class="intCheckmarkSliderContainer">'
        + '<input id="vendor' + id + '" value="' + id + '" data-inta-vendor-id="' + id + '" class="intCookieSetting__checkbox inta-vendor-consent" type="checkbox" aria-label="' + intaVendorText('vendorConsentFor', 'Consent for') + ' ' + name + '"' + (intaVendorChoices.consents[id] ? ' checked' : '') + '>'
        + '<span class="checkmark round"></span>'
        + '</span>'
        + '</label>'
        + (hasLegit
            ? '<label class="checkMarkContainer" for="vendor' + id + '-legit">'
            + '<span class="intSettingsTitle">' + intaVendorText('vendorLegitimateInterest', 'Legitimate interest')
            + '<span class="inta-vendor-hint">' + intaVendorText('vendorLegitimateInterestHint', 'Switch off to object') + '</span></span>'
            + '<span class="intCheckmarkSliderContainer">'
            + '<input id="vendor' + id + '-legit" value="' + id + '" data-inta-vendor-id="' + id + '" class="intCookieSetting__checkbox intCookieSetting__checkbox-legit inta-vendor-legit" type="checkbox" aria-label="' + intaVendorText('vendorLegitimateInterest', 'Legitimate interest') + ': ' + name + '"' + (intaVendorChoices.legitimateInterests[id] ? ' checked' : '') + '>'
            + '<span class="checkmark round"></span>'
            + '</span>'
            + '</label>'
            : '')
        + '<div class="inta-vendor-details" id="inta-vendor-details-' + id + '" hidden></div>';
}

function intaRenderMoreVendors() {
    let rows = vendorListContainer.querySelector('.inta-vendor-rows');
    let more = vendorListContainer.querySelector('.inta-vendor-more');
    if (!rows) {
        return;
    }
    let html = [];
    let end = Math.min(__intaVendorRendered + INTA_VENDOR_PAGE_SIZE, __intaVendorFiltered.length);
    for (let i = __intaVendorRendered; i < end; i++) {
        let vendor = __intaVendorFiltered[i];
        html.push('<div class="vendor-item" data-inta-vendor-id="' + parseInt(vendor.id, 10) + '">' + intaVendorRowHtml(vendor) + '</div>');
    }
    rows.insertAdjacentHTML('beforeend', html.join(''));
    __intaVendorRendered = end;
    let remaining = __intaVendorFiltered.length - __intaVendorRendered;
    if (more) {
        more.hidden = remaining <= 0;
        more.textContent = intaGetTextOverride('vendorShowMore', 'Show more') + ' (' + remaining + ')';
    }
}

function intaFilterVendorList(query) {
    let q = String(query || '').trim().toLowerCase();
    __intaVendorFiltered = q
        ? __intaVendorList.filter(function (v) { return String(v.name).toLowerCase().indexOf(q) !== -1; })
        : __intaVendorList.slice(0);
    __intaVendorRendered = 0;
    let rows = vendorListContainer.querySelector('.inta-vendor-rows');
    if (rows) rows.innerHTML = '';
    let status = vendorListContainer.querySelector('.inta-vendor-status');
    if (status) {
        status.textContent = q
            ? __intaVendorFiltered.length + ' ' + intaGetTextOverride('vendorSearchResults', 'matching vendors')
            : '';
    }
    intaRenderMoreVendors();
}

function intaVendorListShellHtml(count) {
    return '<h3>' + intaVendorText('vendorListHeading', 'Vendors') + ' <span class="inta-vendor-count">(' + count + ')</span></h3>'
        + '<p class="inta-vendor-intro">' + intaVendorText('vendorListIntro', 'These partners of ours take part in the IAB Europe Transparency & Consent Framework. You can give or refuse consent per vendor, and object to processing based on legitimate interest by switching it off.') + '</p>'
        + '<div class="inta-vendor-toolbar">'
        + '<input type="search" class="inta-vendor-search" placeholder="' + intaVendorText('vendorSearchPlaceholder', 'Search vendors') + '" aria-label="' + intaVendorText('vendorSearchPlaceholder', 'Search vendors') + '">'
        + '<div class="inta-vendor-bulk">'
        + '<button type="button" data-inta-vendor-bulk="accept">' + intaVendorText('vendorAllowAll', 'Allow all vendors') + '</button>'
        + '<button type="button" data-inta-vendor-bulk="reject">' + intaVendorText('vendorRejectAll', 'Reject all vendors') + '</button>'
        + '</div>'
        + '</div>'
        + '<p class="inta-vendor-status" aria-live="polite"></p>'
        + '<div class="inta-vendor-rows"></div>'
        + '<button type="button" class="inta-vendor-more" hidden></button>';
}

function intaVendorBulkSet(granted) {
    __intaVendorList.forEach(function (vendor) {
        let id = parseInt(vendor.id, 10);
        intaVendorChoices.consents[id] = granted;
        if (intaGvlVendorHasLegit(vendor)) intaVendorChoices.legitimateInterests[id] = granted;
        intaVendorSyncCheckboxes(id);
    });
    updateSaveButtonText();
}

function intaVendorListClick(ev) {
    let target = ev.target;
    if (!target || !target.closest) {
        return;
    }
    let toggle = target.closest('.inta-vendor-details-toggle');
    if (toggle) {
        // The toggle sits inside the row's <label>; don't let the click flip the consent checkbox.
        ev.preventDefault();
        let item = toggle.closest('.vendor-item');
        let panel = item && item.querySelector('.inta-vendor-details');
        if (!panel) return;
        let open = panel.hidden;
        if (open && !panel.innerHTML) {
            let id = parseInt(item.getAttribute('data-inta-vendor-id'), 10);
            let vendor = __intaVendorList.filter(function (v) { return parseInt(v.id, 10) === id; })[0];
            panel.innerHTML = vendor ? intaVendorDetailsHtml(vendor) : '';
        }
        panel.hidden = !open;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.textContent = open
            ? intaGetTextOverride('vendorHideDetails', 'Hide details')
            : intaGetTextOverride('vendorShowDetails', 'Show details');
        return;
    }
    let bulk = target.closest('[data-inta-vendor-bulk]');
    if (bulk) {
        intaVendorBulkSet(bulk.getAttribute('data-inta-vendor-bulk') === 'accept');
        return;
    }
    if (target.closest('.inta-vendor-more')) {
        intaRenderMoreVendors();
    }
}

function intaVendorListChange(ev) {
    let input = ev.target;
    if (!input || !input.getAttribute) {
        return;
    }
    let id = parseInt(input.getAttribute('data-inta-vendor-id'), 10);
    if (!(id > 0)) {
        return;
    }
    if (input.classList.contains('inta-vendor-consent')) {
        intaVendorChoices.consents[id] = input.checked;
    } else if (input.classList.contains('inta-vendor-legit')) {
        intaVendorChoices.legitimateInterests[id] = input.checked;
    }
    updateSaveButtonText();
}

function intaVendorListInput(ev) {
    if (!ev.target || !ev.target.classList || !ev.target.classList.contains('inta-vendor-search')) {
        return;
    }
    let value = ev.target.value;
    clearTimeout(__intaVendorSearchTimer);
    __intaVendorSearchTimer = setTimeout(function () { intaFilterVendorList(value); }, 150);
}

/*
 * uc.js declares `let intaCookieConsents` at the top level. That is a different variable
 * from window.intaCookieConsents, and uc.js reads the plain name (processExistingScripts,
 * the iframe restore checks), so setting only window.intaCookieConsents left uc.js on the
 * page-load value: nothing that was accepted got released until the next page load.
 */
function intaSetCookieConsents(consents) {
    window.intaCookieConsents = consents;
    try {
        intaCookieConsents = consents;
    } catch (e) { /* uc.js not on the page */ }
}

/**
 * Vendor list styles shared by every design. The vendor rows reuse the category
 * toggle markup (.checkMarkContainer) so each design's own switch styling applies,
 * but the designs lay those rows out very differently (overlay: column-reverse at a
 * fixed 34px, banner: column at 64px, nova: padded width:100% without border-box), so
 * row layout is pinned here with #vendor-list specificity. Colours, radius and type
 * are `:where()`-wrapped (zero specificity) and read CSS variables, so a design
 * stylesheet can restyle them by setting:
 *   --inta-vendor-border, --inta-vendor-card-bg, --inta-vendor-radius,
 *   --inta-vendor-muted, --inta-vendor-muted-opacity, --inta-vendor-fg
 */
function intaInjectVendorListStyles() {
    if (document.getElementById('inta-vendor-list-styles')) {
        return;
    }
    let style = document.createElement('style');
    style.id = 'inta-vendor-list-styles';
    style.textContent = [
        // Layout (must beat each design's .checkMarkContainer rules)
        ':is(#vendor-list,#inta-tcf-purposes) [hidden]{display:none!important;}',
        ':is(#vendor-list,#inta-tcf-purposes),:is(#vendor-list,#inta-tcf-purposes) p,:is(#vendor-list,#inta-tcf-purposes) .inta-vendor-intro{text-align:left!important;}',
        // overlay/banner/bannerV2 force `inta-consents-banner button{border-style:none!important;font-weight:normal!important}`
        ':is(#vendor-list,#inta-tcf-purposes) .inta-vendor-bulk button,:is(#vendor-list,#inta-tcf-purposes) .inta-vendor-more{border-style:solid!important;font-weight:600!important;}',
        ':is(#vendor-list,#inta-tcf-purposes) .inta-vendor-name{font-weight:600!important;}',
        // overlay/banner/bannerV2 give the open list height:100% + its own scrollbar; inside an
        // already-scrolling panel that's a ~200px nested scroll box — let the panel scroll instead.
        ':is(#vendor-list,#inta-tcf-purposes).vendor-container.--open{box-sizing:border-box;height:auto!important;max-height:none!important;overflow:visible!important;padding:4px 16px 16px;}',
        ':is(#vendor-list,#inta-tcf-purposes) .vendor-item{box-sizing:border-box;margin:0 0 8px;padding:0;overflow:hidden;text-align:left;}',
        ':is(#vendor-list,#inta-tcf-purposes) .vendor-item .checkMarkContainer{box-sizing:border-box!important;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:space-between!important;gap:12px;width:100%!important;height:auto!important;min-height:0!important;margin:0!important;padding:12px 14px!important;border:0!important;text-align:left!important;cursor:pointer;}',
        // bannerV2 sets `.intSettingsTitle{order:1}`, which puts the switch left of the name.
        ':is(#vendor-list,#inta-tcf-purposes) .vendor-item .intSettingsTitle{order:0!important;flex:1 1 auto;min-width:0;margin:0!important;padding:0!important;text-align:left!important;white-space:normal!important;overflow-wrap:anywhere;}',
        ':is(#vendor-list,#inta-tcf-purposes) .vendor-item .intCheckmarkSliderContainer{order:1!important;flex:0 0 auto;margin:0!important;}',
        ':is(#vendor-list,#inta-tcf-purposes) .inta-vendor-toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:stretch;margin:0 0 10px;}',
        ':is(#vendor-list,#inta-tcf-purposes) .inta-vendor-search{box-sizing:border-box;flex:1 1 200px;min-width:0;margin:0;}',
        ':is(#vendor-list,#inta-tcf-purposes) .inta-vendor-bulk{display:flex;flex:1 1 auto;gap:8px;}',
        ':is(#vendor-list,#inta-tcf-purposes) .inta-vendor-bulk button{flex:1 1 0;white-space:nowrap;}',
        ':is(#vendor-list,#inta-tcf-purposes) .inta-vendor-more{display:block;box-sizing:border-box;width:100%;margin:4px 0 0;}',
        ':is(#vendor-list,#inta-tcf-purposes) .inta-vendor-details{box-sizing:border-box;padding:10px 14px 14px;}',
        ':is(#vendor-list,#inta-tcf-purposes) .inta-vendor-links{display:flex;flex-wrap:wrap;gap:4px 16px;}',
        ':is(#vendor-list,#inta-tcf-purposes) .inta-vendor-links .intSettingsTitleLink{display:inline!important;padding:0!important;}',
        ':is(#vendor-list,#inta-tcf-purposes) .inta-vendor-section ul{margin:4px 0 0;padding:0 0 0 18px;list-style:disc;}',
        // Look (zero specificity: any design rule wins)
        ':where(#vendor-list,#inta-tcf-purposes){--inta-vendor-border-default:rgba(128,128,128,.32);color:var(--inta-vendor-fg,inherit);}',
        ':where(#vendor-list,#inta-tcf-purposes) > h3{margin:16px 0 6px;font-size:15px;font-weight:700;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-count{font-weight:400;color:var(--inta-vendor-muted,inherit);opacity:var(--inta-vendor-muted-opacity,.75);}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-intro{margin:0 0 12px;font-size:13px;line-height:1.5;color:var(--inta-vendor-muted,inherit);opacity:var(--inta-vendor-muted-opacity,.8);}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-search{padding:9px 12px;font:inherit;font-size:14px;color:inherit;background:var(--inta-vendor-card-bg,transparent);border:1px solid var(--inta-vendor-border,var(--inta-vendor-border-default));border-radius:var(--inta-vendor-radius,10px);outline-offset:1px;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-bulk button,:where(#vendor-list,#inta-tcf-purposes) .inta-vendor-more{padding:8px 12px;font:inherit;font-size:13px;font-weight:600;line-height:1.2;color:inherit;background:var(--inta-vendor-card-bg,transparent);border:1px solid var(--inta-vendor-border,var(--inta-vendor-border-default));border-radius:var(--inta-vendor-radius,10px);cursor:pointer;text-transform:none;letter-spacing:normal;box-shadow:none;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-bulk button:hover,:where(#vendor-list,#inta-tcf-purposes) .inta-vendor-more:hover{border-color:currentColor;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-status{margin:0 0 8px;font-size:12px;color:var(--inta-vendor-muted,inherit);opacity:var(--inta-vendor-muted-opacity,.75);}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-status:empty{display:none;}',
        ':where(#vendor-list,#inta-tcf-purposes) .vendor-item{background:var(--inta-vendor-card-bg,transparent);border:1px solid var(--inta-vendor-border,var(--inta-vendor-border-default));border-radius:var(--inta-vendor-radius,10px);}',
        ':where(#vendor-list,#inta-tcf-purposes) .vendor-item .checkMarkContainer + .checkMarkContainer,:where(#vendor-list,#inta-tcf-purposes) .inta-vendor-details{border-top:1px solid var(--inta-vendor-border,var(--inta-vendor-border-default));}',
        ':where(#vendor-list,#inta-tcf-purposes) .vendor-item .intSettingsTitle{font-size:14px;font-weight:400;line-height:1.4;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-name{display:block;font-weight:600;word-break:break-word;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-details-toggle{display:inline-block;margin:2px 0 0;padding:0;background:none;border:0;font:inherit;font-size:12px;font-weight:600;color:var(--inta-vendor-muted,inherit);opacity:var(--inta-vendor-muted-opacity,.8);text-decoration:underline;text-underline-offset:2px;cursor:pointer;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-details-toggle:hover{opacity:1;color:inherit;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-hint{display:block;font-size:12px;font-weight:400;color:var(--inta-vendor-muted,inherit);opacity:var(--inta-vendor-muted-opacity,.75);}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-details{font-size:12px;line-height:1.5;word-break:break-word;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-links .intSettingsTitleLink{font-size:12px;color:inherit;text-decoration:underline;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-section{margin-top:10px;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-section strong{display:block;font-size:12px;font-weight:700;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-section li{margin:0 0 2px;}',
        ':where(#vendor-list,#inta-tcf-purposes) .inta-vendor-retention{color:var(--inta-vendor-muted,inherit);opacity:var(--inta-vendor-muted-opacity,.7);}',
        // Purposes screen (second layer)
        '#inta-tcf-purposes{box-sizing:border-box;padding:4px 16px 0;}',
        '#inta-tcf-purposes .inta-vendor-rows{margin:0 0 6px;}',
        ':where(#inta-tcf-purposes) .inta-tcf-description{margin:0 0 6px;}',
        ':where(#inta-tcf-purposes) .inta-tcf-vendor-count{margin:8px 0 0;color:var(--inta-vendor-muted,inherit);opacity:var(--inta-vendor-muted-opacity,.75);}',
        // Details panel tabs (Cookies | Ads settings)
        '.inta-tcf-tab-hidden,.inta-tcf-tabs[hidden]{display:none!important;}',
        '.inta-tcf-tabs{display:flex;gap:4px;box-sizing:border-box;margin:12px 16px;padding:4px;border:1px solid var(--inta-vendor-border,rgba(128,128,128,.32));border-radius:var(--inta-vendor-radius,10px);}',
        '.inta-tcf-tabs .inta-tcf-tab{flex:1 1 0;margin:0;padding:8px 10px;border:0!important;border-radius:calc(var(--inta-vendor-radius,10px) - 3px);background:transparent;color:inherit;font:inherit;font-size:13px;font-weight:600!important;line-height:1.2;text-transform:none;letter-spacing:normal;box-shadow:none;cursor:pointer;opacity:.75;}',
        '.inta-tcf-tabs .inta-tcf-tab[aria-selected="true"]{background:var(--inta-vendor-tab-active,rgba(128,128,128,.18));opacity:1;}',
        '.inta-tcf-tabs .inta-tcf-tab:focus-visible{outline:2px solid currentColor;outline-offset:1px;}',
        // First-layer TCF notice (inside each design's first-layer text)
        '.inta-tcf-notice{margin-top:8px;}',
        '.inta-tcf-notice p{margin:0 0 8px!important;}',
        '.inta-tcf-notice .inta-tcf-notice-list{text-align:left!important;}',
        '.inta-tcf-notice .inta-tcf-notice-item{display:block;position:relative;padding-left:16px;margin:0 0 3px;}',
        '.inta-tcf-notice .inta-tcf-notice-item::before{content:"\\2022";position:absolute;left:3px;}',
        '.inta-tcf-notice .inta-tcf-notice-vendors{display:inline!important;width:auto!important;margin:0!important;padding:0!important;background:none!important;border:0!important;font:inherit!important;color:inherit!important;text-decoration:underline!important;cursor:pointer;}'
    ].join('');
    (document.head || document.documentElement).appendChild(style);
}

function intaEnsureVendorListLoaded() {
    if (__intaVendorListLoaded) {
        return;
    }
    __intaVendorListLoaded = true;
    intaInjectVendorListStyles();
    vendorListContainer.innerHTML = '<h3>' + intaVendorText('vendorListHeading', 'Vendors') + '</h3>'
        + '<p class="inta-vendor-status">' + intaVendorText('vendorListLoading', 'Loading vendors…') + '</p>';
    if (!vendorListContainer._intaVendorListeners) {
        vendorListContainer._intaVendorListeners = true;
        vendorListContainer.addEventListener('click', intaVendorListClick);
        vendorListContainer.addEventListener('change', intaVendorListChange);
        vendorListContainer.addEventListener('input', intaVendorListInput);
    }
    getVendorsForUI().then(function (vendors) {
        if (!vendors.length) {
            throw new Error('GVL unavailable');
        }
        intaCollectVendorPassThroughUrls(vendors);
        // Sort on the name without leading spaces/punctuation (some GVL names have them).
        function sortKey(vendor) {
            return String(vendor.name || '').replace(/^[^0-9A-Za-z\u00C0-\uFFFF]+/, '');
        }
        __intaVendorList = intaGvlActiveVendors(vendors).sort(function (a, b) {
            return sortKey(a).localeCompare(sortKey(b), undefined, { sensitivity: 'base' });
        });
        intaVendorChoicesInit(__intaVendorList);
        vendorListContainer.innerHTML = intaVendorListShellHtml(__intaVendorList.length);
        intaFilterVendorList('');
    }).catch(function (err) {
        console.error('[VendorList] getVendorsForUI failed:', err);
        __intaVendorListLoaded = false;
        vendorListContainer.innerHTML = '<h3>' + intaVendorText('vendorListHeading', 'Vendors') + '</h3>'
            + '<p class="inta-vendor-status">' + intaVendorText('vendorListError', 'The vendor list could not be loaded.') + '</p>';
        try {
            intaCollectVendorPassThroughUrls([]);
        } catch (eClear) { }
    });
}

/* ── IAB TCF purposes: choice state, first-layer notice and per-purpose screen ── */

const INTA_TCF_PURPOSE_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
// TCF 2.2+: only these purposes may rely on legitimate interest (1 and 3-6 are consent-only).
const INTA_TCF_LI_PURPOSE_IDS = [2, 7, 8, 9, 10, 11];
const INTA_TCF_SPECIAL_FEATURE_IDS = [1, 2];
const INTA_TCF_CATEGORY_CHECKBOX_IDS = {
    functional: "functionalCookies",
    statics: "staticsticCookies",
    marketing: "advertisementCookies"
};

/**
 * Per-purpose choices: the source of truth for TC-string purposes, purpose legitimate
 * interest and special-feature opt-ins. Seeded from the stored TC string, or for a visitor
 * without one from the category toggles; legitimate interest starts "not objected".
 */
let intaPurposeChoices = { ready: false, consents: {}, legitimateInterests: {}, specialFeatures: {} };

/** Current category choices: the rendered toggles when present, else the saved consent object. */
function intaTcfCurrentCategoryConsents() {
    let consents = {};
    let saved = (intaConsentsObjectVariable && intaConsentsObjectVariable.consents) || {};
    Object.keys(INTA_TCF_CATEGORY_CHECKBOX_IDS).forEach(function (checkboxId) {
        let key = INTA_TCF_CATEGORY_CHECKBOX_IDS[checkboxId];
        let cb = document.getElementById(checkboxId);
        consents[key] = cb ? cb.checked : (saved[key] === "checked" || saved[key] === true);
    });
    return consents;
}

function intaPurposeChoicesInit() {
    if (intaPurposeChoices.ready) {
        return;
    }
    let previous = intaTcfDecodeStored();
    let fromCategories = previous ? null : intaTcfPurposesFromCategories(intaTcfCurrentCategoryConsents());
    INTA_TCF_PURPOSE_IDS.forEach(function (id) {
        intaPurposeChoices.consents[id] = previous ? !!previous.purposes[id - 1] : !!fromCategories[id - 1];
        if (INTA_TCF_LI_PURPOSE_IDS.indexOf(id) !== -1) {
            intaPurposeChoices.legitimateInterests[id] = previous ? !!previous.purposeLegitInterests[id - 1] : true;
        }
    });
    INTA_TCF_SPECIAL_FEATURE_IDS.forEach(function (id) {
        intaPurposeChoices.specialFeatures[id] = !!(previous && previous.specialFeatureOptIns.charAt(id - 1) === "1");
    });
    intaPurposeChoices.ready = true;
}

/** Accept all / reject all: every purpose, legitimate interest and special feature on or off. */
function intaPurposeSetAll(granted) {
    intaPurposeChoicesInit();
    INTA_TCF_PURPOSE_IDS.forEach(function (id) {
        intaPurposeChoices.consents[id] = granted;
        if (INTA_TCF_LI_PURPOSE_IDS.indexOf(id) !== -1) intaPurposeChoices.legitimateInterests[id] = granted;
    });
    INTA_TCF_SPECIAL_FEATURE_IDS.forEach(function (id) { intaPurposeChoices.specialFeatures[id] = granted; });
    intaPurposeSyncCheckboxes();
}

/** Mirror the purpose state onto whatever purpose toggles are rendered. */
function intaPurposeSyncCheckboxes() {
    INTA_TCF_PURPOSE_IDS.forEach(function (id) {
        let cb = document.getElementById("inta-purpose-" + id);
        let legitCb = document.getElementById("inta-purpose-" + id + "-legit");
        if (cb) cb.checked = !!intaPurposeChoices.consents[id];
        if (legitCb) legitCb.checked = !!intaPurposeChoices.legitimateInterests[id];
    });
    INTA_TCF_SPECIAL_FEATURE_IDS.forEach(function (id) {
        let cb = document.getElementById("inta-special-feature-" + id);
        if (cb) cb.checked = !!intaPurposeChoices.specialFeatures[id];
    });
}

/**
 * Category toggle → its mapped purposes (INTA_TCF_CATEGORY_PURPOSES), and purpose 1 follows
 * "any category on". Purposes can still be changed on their own afterwards on the purposes screen.
 */
function intaPurposeLinkCategories(ev) {
    let target = ev.target;
    if (!target || !INTA_TCF_CATEGORY_CHECKBOX_IDS[target.id] || !intaTcfRequested()) {
        return;
    }
    intaPurposeChoicesInit();
    let category = INTA_TCF_CATEGORY_CHECKBOX_IDS[target.id];
    (INTA_TCF_CATEGORY_PURPOSES[category] || []).forEach(function (id) {
        intaPurposeChoices.consents[id] = target.checked;
    });
    let current = intaTcfCurrentCategoryConsents();
    intaPurposeChoices.consents[1] = Object.keys(current).some(function (key) { return current[key]; });
    intaPurposeSyncCheckboxes();
}
document.addEventListener("change", intaPurposeLinkCategories);

/** TCF UI string: the site's textOverrides, then the banner locale's `tcf` strings, then English. */
function intaTcfString(key, fallback) {
    let override = intaGetRawTextOverride(key);
    if (override !== null) return override;
    let P = window.__intaCmpLocalePayload;
    let localized = P && P.tcf && P.tcf[key];
    return (typeof localized === "string" && localized) ? localized : fallback;
}

function intaTcfText(key, fallback) {
    return intaEscapeHtmlAttr(intaTcfString(key, fallback));
}

/** IDs present in the loaded GVL section, or the standard ones when it isn't loaded. */
function intaTcfSectionIds(kind) {
    let section = gvlCache && gvlCache[kind];
    let ids = section ? Object.keys(section).map(Number).filter(function (id) { return id > 0; }) : Object.keys(INTA_TCF_DEFAULT_NAMES[kind] || {}).map(Number);
    return ids.sort(function (a, b) { return a - b; });
}

/** How many active vendors use a purpose/feature, per legal basis — {consent, legInt, total}. */
function intaTcfVendorCounts(kind, id) {
    let counts = { consent: 0, legInt: 0, total: 0 };
    intaGvlActiveVendors(Object.values(intaGvlVendorsMap())).forEach(function (vendor) {
        let byConsent = kind === "purposes" && (vendor.purposes || []).indexOf(id) !== -1;
        let byLegInt = kind === "purposes" && (vendor.legIntPurposes || []).indexOf(id) !== -1;
        let uses = kind === "purposes" ? (byConsent || byLegInt) : (vendor[kind] || []).indexOf(id) !== -1;
        if (byConsent) counts.consent++;
        if (byLegInt) counts.legInt++;
        if (uses) counts.total++;
    });
    return counts;
}

/* ── First layer ─────────────────────────────────────────────────────────── */

/**
 * First-layer items: purpose 1 on its own, then IAB stacks covering the rest. Picks the
 * largest stacks whose purposes/special features are all used by the vendors and not yet
 * covered (a stack may only stand in for items that are actually used); whatever no
 * stack fits is listed individually. Returns [{kind, id}].
 */
function intaTcfFirstLayerItems() {
    let vendors = gvlCache ? intaGvlActiveVendors(Object.values(intaGvlVendorsMap())) : [];
    function used(kind, id) {
        if (!vendors.length) return true;
        return vendors.some(function (v) {
            return kind === "purposes"
                ? (v.purposes || []).indexOf(id) !== -1 || (v.legIntPurposes || []).indexOf(id) !== -1
                : (v.specialFeatures || []).indexOf(id) !== -1;
        });
    }
    let remaining = {
        purposes: intaTcfSectionIds("purposes").filter(function (id) { return id !== 1 && used("purposes", id); }),
        specialFeatures: intaTcfSectionIds("specialFeatures").filter(function (id) { return used("specialFeatures", id); })
    };
    function size(stack) {
        return (stack.purposes || []).length + (stack.specialFeatures || []).length;
    }
    let stacks = Object.values((gvlCache && gvlCache.stacks) || INTA_TCF_DEFAULT_STACKS).slice().sort(function (a, b) {
        return size(b) - size(a);
    });
    let items = intaTcfSectionIds("purposes").indexOf(1) !== -1 ? [{ kind: "purposes", id: 1 }] : [];
    stacks.forEach(function (stack) {
        let p = stack.purposes || [];
        let sf = stack.specialFeatures || [];
        let fits = size(stack) > 0
            && p.every(function (id) { return remaining.purposes.indexOf(id) !== -1; })
            && sf.every(function (id) { return remaining.specialFeatures.indexOf(id) !== -1; });
        if (!fits) return;
        items.push({ kind: "stacks", id: stack.id });
        remaining.purposes = remaining.purposes.filter(function (id) { return p.indexOf(id) === -1; });
        remaining.specialFeatures = remaining.specialFeatures.filter(function (id) { return sf.indexOf(id) === -1; });
    });
    remaining.purposes.forEach(function (id) { items.push({ kind: "purposes", id: id }); });
    remaining.specialFeatures.forEach(function (id) { items.push({ kind: "specialFeatures", id: id }); });
    return items;
}

/**
 * TCF first-layer disclosure, appended to every design's first-layer text
 * (.intastellarCookieConstents__content-main): the number of vendors with a link to the
 * vendor list, the purposes and special features (grouped into IAB stacks), legitimate
 * interest + the right to object, how to withdraw, and that choices apply to this site
 * only. All text is overridable via textOverrides (tcfNotice*, tcfStack<id>, ...).
 */
function intaTcfFirstLayerNoticeHtml() {
    let vendorCount = gvlCache ? intaGvlActiveVendors(Object.values(intaGvlVendorsMap())).length : 0;
    let partners = vendorCount
        ? intaTcfString("tcfNoticePartnersCount", "we and our {count} partners").replace("{count}", vendorCount)
        : intaTcfString("tcfNoticePartners", "we and our partners");
    let intro = intaTcfString("tcfNoticeIntro", "With your consent, {partners} store and/or access information on a device, such as cookies, and process personal data, such as unique identifiers and standard information sent by a device, for:")
        .replace("{partners}", partners);
    intro = intro.charAt(0).toUpperCase() + intro.slice(1);
    // Items sit in a <p> (ARIA list roles keep the list semantics) so they pick up each
    // design's own paragraph type — nova's first-layer text is weight 100, for example.
    let items = intaTcfFirstLayerItems().map(function (item) {
        return '<span class="inta-tcf-notice-item" role="listitem">' + intaEscapeHtmlAttr(intaTcfName(item.kind, item.id)) + '</span>';
    }).join("");
    let vendorsLabel = vendorCount
        ? intaTcfString("tcfNoticeVendorListCount", "See our {count} partners").replace("{count}", vendorCount)
        : intaTcfString("tcfNoticeVendorList", "See our partners");
    return '<p>' + intaEscapeHtmlAttr(intro) + '</p>'
        + '<p class="inta-tcf-notice-list" role="list">' + items + '</p>'
        // {details}/{ads} take the real button and tab labels, so the sentence names what the visitor sees.
        + '<p>' + intaEscapeHtmlAttr(intaTcfString("tcfNoticeChoices", "Some partners rely on legitimate interest instead of consent — you can object to that, and choose per purpose and per partner, under “{details}” › “{ads}”. You can change or withdraw your choices at any time via the privacy settings icon; they apply to this website only.")
            .replace("{details}", (typeof intastellarShowHideDetailsText === "string" && intastellarShowHideDetailsText) || "Show details")
            .replace("{ads}", intaTcfString("tcfTabAds", "Ads settings")))
        + ' <button type="button" class="inta-tcf-notice-vendors">' + intaEscapeHtmlAttr(vendorsLabel) + '</button></p>';
}

function intaTcfRenderFirstLayerNotice() {
    if (!intaTcfRequested() || typeof moreContentText === "undefined" || !moreContentText) {
        return;
    }
    intaInjectVendorListStyles();
    let notice = moreContentText.querySelector(".inta-tcf-notice");
    if (!notice) {
        notice = document.createElement("div");
        notice.className = "inta-tcf-notice";
        notice.addEventListener("click", function (ev) {
            if (ev.target && ev.target.closest && ev.target.closest(".inta-tcf-notice-vendors")) {
                intaTcfShowVendorList();
            }
        });
        // Part of the banner text, so it goes before the privacy-policy link (and the "powered by"
        // badge after it) rather than below them; appended at the end when there is no policy link.
        let after = null;
        for (let i = 0; i < moreContentText.children.length && !after; i++) {
            let child = moreContentText.children[i];
            if (child.matches("a.intastellarCookie-settings__privacyLink")) after = child;
        }
        moreContentText.insertBefore(notice, after);
    }
    notice.innerHTML = intaTcfFirstLayerNoticeHtml();
    // The vendor count, and translated names, need the GVL.
    if (!gvlCache) {
        fetchGVL().then(function (gvl) {
            if (gvl) intaTcfRenderFirstLayerNotice();
        });
    }
}

/**
 * Scroll `el` to the top of its panel and keep it there for a moment: the details panel
 * keeps growing above it right after opening (cookie lists, purposes), which makes a
 * single smooth scroll stop short. Gives up as soon as the visitor scrolls themselves.
 */
function intaScrollIntoViewSettled(el) {
    let until = Date.now() + 1500;
    let stopped = false;
    function stop() { stopped = true; }
    window.addEventListener("wheel", stop, { once: true, passive: true });
    window.addEventListener("touchstart", stop, { once: true, passive: true });
    window.addEventListener("keydown", stop, { once: true });
    (function tick() {
        if (stopped || Date.now() > until) return;
        el.scrollIntoView({ block: "start" });
        intaUncoverScrollTarget(el);
        requestAnimationFrame(tick);
    })();
}

/**
 * overlay/banner/bannerV2 pin their buttons or category toggles to the top of the
 * scrolling panel, so scrollIntoView() parks `el` underneath them. If something else
 * covers el's top edge, scroll its panel back by the height of whatever covers it.
 */
function intaUncoverScrollTarget(el) {
    let panel = null;
    for (let node = el.parentElement; node && !panel; node = node.parentElement) {
        let overflowY = getComputedStyle(node).overflowY;
        if ((overflowY === "auto" || overflowY === "scroll") && node.scrollHeight > node.clientHeight) {
            panel = node;
        }
    }
    if (!panel) {
        return;
    }
    // Several pinned elements can be stacked (e.g. buttons, then "Show details").
    for (let i = 0; i < 5; i++) {
        let rect = el.getBoundingClientRect();
        let hit = document.elementFromPoint(rect.left + Math.min(20, rect.width / 2), Math.max(0, rect.top) + 2);
        if (!hit || el.contains(hit)) {
            return;
        }
        let before = panel.scrollTop;
        panel.scrollTop -= Math.max(0, hit.getBoundingClientRect().bottom - rect.top) + 8;
        if (panel.scrollTop === before) {
            return;
        }
    }
}

/** Open the second layer at the vendor list (from the first layer's "See our partners"). */
function intaTcfShowVendorList() {
    let readMore = document.querySelector(".intReadMore");
    if (readMore && !readMore.classList.contains("view")) {
        learnMore(document.querySelector(".intLearnMoreBtn"));
    }
    intaTcfSelectTab("ads");
    intaScrollIntoViewSettled(vendorListContainer);
}

/* ── Second layer: purposes, special features, special purposes, features ── */

let purposeListContainer = document.createElement("div");
purposeListContainer.id = "inta-tcf-purposes";
purposeListContainer.hidden = true;
let __intaPurposeListRendered = false;

function intaTcfSwitchHtml(inputId, inputClass, checked, ariaLabel, dataAttr) {
    return '<span class="intCheckmarkSliderContainer">'
        + '<input id="' + inputId + '" ' + dataAttr + ' class="intCookieSetting__checkbox ' + inputClass + '" type="checkbox" aria-label="' + intaEscapeHtmlAttr(ariaLabel) + '"' + (checked ? " checked" : "") + '>'
        + '<span class="checkmark round"></span>'
        + '</span>';
}

/** Description, illustrations and vendor counts — the "Show details" panel of a purpose/feature row. */
function intaTcfItemDetailsHtml(kind, id) {
    let entry = gvlCache && gvlCache[kind] && gvlCache[kind][id];
    let parts = [];
    if (entry && entry.description) {
        parts.push('<p class="inta-tcf-description">' + intaEscapeHtmlAttr(entry.description) + '</p>');
    }
    let illustrations = entry && Array.isArray(entry.illustrations) ? entry.illustrations : [];
    if (illustrations.length) {
        parts.push('<div class="inta-vendor-section"><strong>' + intaTcfText("tcfIllustrations", "Examples") + '</strong><ul>'
            + illustrations.map(function (text) { return '<li>' + intaEscapeHtmlAttr(text) + '</li>'; }).join("")
            + '</ul></div>');
    }
    if (gvlCache) {
        let counts = intaTcfVendorCounts(kind, id);
        let line = kind === "purposes"
            ? intaGetTextOverride("tcfVendorCountPurpose", "{consent} partners ask for your consent, {legInt} rely on legitimate interest.")
                .replace("{consent}", counts.consent).replace("{legInt}", counts.legInt)
            : intaGetTextOverride("tcfVendorCount", "Used by {count} partners.").replace("{count}", counts.total);
        parts.push('<p class="inta-tcf-vendor-count">' + intaEscapeHtmlAttr(line) + '</p>');
    }
    return parts.join("");
}

function intaTcfItemRowHtml(kind, id, control) {
    let name = intaEscapeHtmlAttr(intaTcfName(kind, id));
    let detailsId = "inta-tcf-details-" + kind + "-" + id;
    return '<div class="vendor-item inta-tcf-item" data-inta-tcf-kind="' + kind + '" data-inta-tcf-id="' + id + '">'
        // `for` targets the switch (see intaVendorRowHtml); rows without one fall back to the
        // "Show details" button, so clicking an info-only row opens its details.
        + '<label class="checkMarkContainer"' + (control.inputId ? ' for="' + control.inputId + '"' : '') + '>'
        + '<span class="intSettingsTitle">'
        + '<span class="inta-vendor-name">' + name + '</span>'
        + '<button type="button" class="inta-vendor-details-toggle" aria-expanded="false" aria-controls="' + detailsId + '">' + intaTcfText("vendorShowDetails", "Show details") + '</button>'
        + (control.note ? '<span class="inta-vendor-hint">' + control.note + '</span>' : '')
        + '</span>'
        + (control.switchHtml || '')
        + '</label>'
        + (control.extraRow || '')
        + '<div class="inta-vendor-details" id="' + detailsId + '" hidden>' + intaTcfItemDetailsHtml(kind, id) + '</div>'
        + '</div>';
}

function intaTcfPurposeListHtml() {
    let html = [];
    html.push('<h3>' + intaTcfText("tcfPurposesHeading", "Purposes") + '</h3>');
    html.push('<p class="inta-vendor-intro">' + intaTcfText("tcfPurposesIntro", "Choose per purpose whether our partners may process your data with your consent. Where partners rely on legitimate interest instead, you can object by switching it off.") + '</p>');
    html.push('<div class="inta-vendor-rows">');
    intaTcfSectionIds("purposes").forEach(function (id) {
        let name = intaTcfName("purposes", id);
        let hasLegInt = INTA_TCF_LI_PURPOSE_IDS.indexOf(id) !== -1 && (!gvlCache || intaTcfVendorCounts("purposes", id).legInt > 0);
        html.push(intaTcfItemRowHtml("purposes", id, {
            inputId: "inta-purpose-" + id,
            switchHtml: intaTcfSwitchHtml("inta-purpose-" + id, "inta-purpose-consent", intaPurposeChoices.consents[id],
                intaGetTextOverride("vendorConsentFor", "Consent for") + " " + name, 'data-inta-purpose-id="' + id + '"'),
            extraRow: hasLegInt
                ? '<label class="checkMarkContainer" for="inta-purpose-' + id + '-legit"><span class="intSettingsTitle">' + intaTcfText("vendorLegitimateInterest", "Legitimate interest")
                + '<span class="inta-vendor-hint">' + intaTcfText("vendorLegitimateInterestHint", "Switch off to object") + '</span></span>'
                + intaTcfSwitchHtml("inta-purpose-" + id + "-legit", "intCookieSetting__checkbox-legit inta-purpose-legit", intaPurposeChoices.legitimateInterests[id],
                    intaGetTextOverride("vendorLegitimateInterest", "Legitimate interest") + ": " + name, 'data-inta-purpose-id="' + id + '"')
                + '</label>'
                : ''
        }));
    });
    html.push('</div>');

    let specialFeatures = intaTcfSectionIds("specialFeatures");
    if (specialFeatures.length) {
        html.push('<h3>' + intaTcfText("tcfSpecialFeaturesHeading", "Special features") + '</h3>');
        html.push('<p class="inta-vendor-intro">' + intaTcfText("tcfSpecialFeaturesIntro", "These need your explicit opt-in.") + '</p>');
        html.push('<div class="inta-vendor-rows">');
        specialFeatures.forEach(function (id) {
            html.push(intaTcfItemRowHtml("specialFeatures", id, {
                inputId: "inta-special-feature-" + id,
                switchHtml: intaTcfSwitchHtml("inta-special-feature-" + id, "inta-special-feature", intaPurposeChoices.specialFeatures[id],
                    intaGetTextOverride("tcfOptInFor", "Opt in to") + " " + intaTcfName("specialFeatures", id), 'data-inta-special-feature-id="' + id + '"')
            }));
        });
        html.push('</div>');
    }

    [["specialPurposes", "tcfSpecialPurposesHeading", "Special purposes", "tcfSpecialPurposesIntro", "Our partners may process your data for these purposes without asking, as they are needed to keep the service secure and working. You can't switch them off."],
     ["features", "tcfFeaturesHeading", "Features", "tcfFeaturesIntro", "Our partners may combine or link data in these ways to carry out the purposes above. They don't need a separate choice."]
    ].forEach(function (section) {
        let ids = intaTcfSectionIds(section[0]);
        if (!ids.length) return;
        html.push('<h3>' + intaTcfText(section[1], section[2]) + '</h3>');
        html.push('<p class="inta-vendor-intro">' + intaTcfText(section[3], section[4]) + '</p>');
        html.push('<div class="inta-vendor-rows">');
        ids.forEach(function (id) {
            html.push(intaTcfItemRowHtml(section[0], id, { note: section[0] === "specialPurposes" ? intaTcfText("tcfAlwaysActive", "Always active") : "" }));
        });
        html.push('</div>');
    });
    return html.join("");
}

function intaPurposeListClick(ev) {
    let toggle = ev.target && ev.target.closest && ev.target.closest(".inta-vendor-details-toggle");
    if (!toggle) {
        return;
    }
    // The toggle sits inside the row's <label>; don't let the click flip its switch.
    ev.preventDefault();
    let item = toggle.closest(".inta-tcf-item");
    let panel = item && item.querySelector(".inta-vendor-details");
    if (!panel) return;
    let open = panel.hidden;
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open
        ? intaGetTextOverride("vendorHideDetails", "Hide details")
        : intaGetTextOverride("vendorShowDetails", "Show details");
}

function intaPurposeListChange(ev) {
    let input = ev.target;
    if (!input || !input.getAttribute) {
        return;
    }
    let purposeId = parseInt(input.getAttribute("data-inta-purpose-id"), 10);
    let featureId = parseInt(input.getAttribute("data-inta-special-feature-id"), 10);
    if (purposeId > 0 && input.classList.contains("inta-purpose-consent")) {
        intaPurposeChoices.consents[purposeId] = input.checked;
    } else if (purposeId > 0 && input.classList.contains("inta-purpose-legit")) {
        intaPurposeChoices.legitimateInterests[purposeId] = input.checked;
    } else if (featureId > 0) {
        intaPurposeChoices.specialFeatures[featureId] = input.checked;
    } else {
        return;
    }
    updateSaveButtonText();
}

/** Render the purposes screen into the details panel (TCF sites only); re-renders once the GVL arrives. */
function intaEnsurePurposeListRendered() {
    if (!intaTcfRequested()) {
        return;
    }
    intaInjectVendorListStyles();
    intaPurposeChoicesInit();
    if (!purposeListContainer._intaListeners) {
        purposeListContainer._intaListeners = true;
        purposeListContainer.addEventListener("click", intaPurposeListClick);
        purposeListContainer.addEventListener("change", intaPurposeListChange);
    }
    if (__intaPurposeListRendered && gvlCache) {
        return;
    }
    purposeListContainer.innerHTML = intaTcfPurposeListHtml();
    purposeListContainer.hidden = false;
    __intaPurposeListRendered = true;
    if (!gvlCache) {
        fetchGVL().then(function (gvl) {
            if (gvl) {
                purposeListContainer.innerHTML = intaTcfPurposeListHtml();
            }
        });
    }
}

/* ── Details panel tabs: "Cookies" (category cookie lists) | "Ads settings" (TCF) ── */

let __intaTcfTab = "cookies";
let intaTcfTabs = document.createElement("div");
intaTcfTabs.className = "inta-tcf-tabs";
intaTcfTabs.setAttribute("role", "tablist");
intaTcfTabs.hidden = true;

function intaTcfTabsHtml() {
    return ["cookies", "ads"].map(function (tab) {
        let label = tab === "ads"
            ? intaTcfText("tcfTabAds", "Ads settings")
            : intaTcfText("tcfTabCookies", "Cookies");
        let selected = tab === __intaTcfTab;
        return '<button type="button" role="tab" class="inta-tcf-tab" data-inta-tcf-tab="' + tab + '" aria-selected="' + selected + '" tabindex="' + (selected ? "0" : "-1") + '">' + label + '</button>';
    }).join("");
}

intaTcfTabs.addEventListener("click", function (ev) {
    let btn = ev.target && ev.target.closest && ev.target.closest("[data-inta-tcf-tab]");
    if (btn) intaTcfSelectTab(btn.getAttribute("data-inta-tcf-tab"));
});
// Arrow keys move between tabs (WAI-ARIA tabs pattern).
intaTcfTabs.addEventListener("keydown", function (ev) {
    if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
    ev.preventDefault();
    intaTcfSelectTab(__intaTcfTab === "ads" ? "cookies" : "ads");
    let active = intaTcfTabs.querySelector('[aria-selected="true"]');
    if (active) active.focus();
});

/**
 * Show one tab's content: "cookies" keeps .intReadMore, "ads" shows the purposes screen
 * and the vendor list. .intReadMore keeps its "view" class either way, since the designs
 * key the open panel off it; the hidden tab is only display:none'd.
 */
function intaTcfSelectTab(tab) {
    __intaTcfTab = tab === "ads" ? "ads" : "cookies";
    let readMore = document.querySelector(".intReadMore");
    if (readMore) readMore.classList.toggle("inta-tcf-tab-hidden", __intaTcfTab === "ads");
    purposeListContainer.classList.toggle("inta-tcf-tab-hidden", __intaTcfTab !== "ads");
    vendorListContainer.classList.toggle("inta-tcf-tab-hidden", __intaTcfTab !== "ads");
    if (__intaTcfTab === "ads") {
        intaEnsurePurposeListRendered();
        intaEnsureVendorListLoaded();
        vendorListContainer.classList.add("--open");
    }
    intaTcfTabs.querySelectorAll("[data-inta-tcf-tab]").forEach(function (btn) {
        let selected = btn.getAttribute("data-inta-tcf-tab") === __intaTcfTab;
        btn.setAttribute("aria-selected", selected ? "true" : "false");
        btn.setAttribute("tabindex", selected ? "0" : "-1");
    });
}

/** Show the tab bar (above .intReadMore) while the details panel is open on a TCF site. */
function intaTcfSyncTabs() {
    let readMore = document.querySelector(".intReadMore");
    if (!intaTcfRequested() || !readMore) {
        intaTcfTabs.hidden = true;
        return;
    }
    intaInjectVendorListStyles();
    // The locale loader can rebuild .intReadMore, so (re)attach the bar right in front of it.
    if (intaTcfTabs.nextElementSibling !== readMore) {
        intaTcfTabs.innerHTML = intaTcfTabsHtml();
        readMore.parentNode.insertBefore(intaTcfTabs, readMore);
    }
    let open = readMore.classList.contains("view");
    intaTcfTabs.hidden = !open;
    if (open) intaTcfSelectTab(__intaTcfTab);
}

/** "Vendor list" button: opens the details panel on the Ads settings tab at the vendor list. */
function openVendorList() {
    if (!intaTcfRequested()) {
        return;
    }
    intaTcfShowVendorList();
}



moreSettingsContent.appendChild(intastellarCookieConstents__Container);
intastellarCookieConstents__Container.appendChild(testSection);
intastellarCookieConstents__Container.appendChild(intastellarCookieButtons);
intastellarCookieConstents__Container.appendChild(moreFooter);

const cookieSettings = document.createElement("div");
const cookieSettingsContent = document.createElement("section");

bannerContent.setAttribute("class", "intastellarCookie-settingsContainer");
intastellarCookieButtons.setAttribute("class", "intastellarCookie-settings__buttons");
bannerContent.setAttribute("title", intastellarCookieLanguageSettings);
cookieSettings.setAttribute("class", "intastellarCookie-settings__container");
banner.setAttribute("onclick", "javascript:IntastellarCookieConsent.renew();");
const arrange = window?.INTA?.settings === undefined || window?.INTA?.settings.arrange === undefined ? "" : window?.INTA?.settings.arrange;
// The "Powered by" logo normally sits against the brand/accept color
// (cookieColor), so contrasting it against window.INTA.settings.color makes
// sense generically — except for "nova", where the powered-by row sits on
// nova's own card surface (--inta-nova-card-bg, i.e. novaBackgroundColor or
// nova's fixed navy default) instead — same mismatch class as the reopen
// bubble's icon further below in this file. Without this, a light
// novaBackgroundColor still loads the white logo variant and it disappears
// into the card.
const intastellarLogoContrastColor = (window.INTA.settings.design === "nova")
    ? (window.INTA.settings.novaBackgroundColor || "#2b2a42")
    : window.INTA.settings.color;
const intastellarLogo = (window.INTA.settings.design === "premium" || darkLightCheck(intastellarLogoContrastColor) === "light") ? intastellarLogoDark : intastellarLogoLight;

function intaGetDocumentHead() {
    return (typeof intHead !== "undefined" && intHead)
        || document.head
        || document.getElementsByTagName("head")[0];
}

/**
 * Injects the banner stylesheet into document head.
 * Remix / ES modules / bundles: `document.currentScript` is usually null, and `previousSibling` is invalid — use fallbacks.
 */
function intaInsertStylesheetLinkInHead(stylesheetLink) {
    const head = intaGetDocumentHead();
    if (!head || !stylesheetLink) {
        console.error('[intaInsertStylesheetLinkInHead] early return: missing head or stylesheetLink');
        return;
    }
    try {
        const cs = document.currentScript;
        if (cs && cs.parentNode === head) {
            const prev = cs.previousSibling;
            if (prev && prev.parentNode === head) {
                head.insertBefore(stylesheetLink, prev);
                console.error('[intaInsertStylesheetLinkInHead] inserted before previous sibling');
                return;
            }
            head.insertBefore(stylesheetLink, cs);
            console.error('[intaInsertStylesheetLinkInHead] inserted before current script');
            return;
        }
    } catch (e) {
        /* ignore */
        console.error('[intaInsertStylesheetLinkInHead] error:', e);
    }
    try {
        if (head.firstChild) {
            head.insertBefore(stylesheetLink, head.firstChild);
            console.error('[intaInsertStylesheetLinkInHead] inserted before first child');
        } else {
            head.appendChild(stylesheetLink);
            console.error('[intaInsertStylesheetLinkInHead] appended to head');
        }
    } catch (e2) {
        /* ignore */
        console.error('[intaInsertStylesheetLinkInHead] error:', e2);
    }
}

if (window.location.host.indexOf("intastellar") == -1) {
    poweredBy = "<span class='intastellarCookie-settings__poweredBy' alt='This cookie banner is powered by Intastellar Consents Solutions'>Powered by <a class='intastellarCookie-settings__poweredByLink' href='https://www.intastellar.eu' target='_blank' rel='noopener'><img class='intastellarCookie-settings__poweredByImg' width='100px' height='100px' src='" + intastellarLogo + "' alt='Intastellar Solutions, International'></a></span>";
}
if (arrange == "ltr") {
    bannerContent.classList.add("intastellarCookie-settingsContainer--otherSide");
    cookieSettings.classList.add("intastellarCookie-settings__container--otherSide");
    // The main card itself (moreSettings/.intastellarCookieConstents) was
    // never given this class anywhere — only the reopen bubble and the
    // settings container were — so nova's corner-anchored card, badge, and
    // open/close animation never actually responded to arrange: "ltr" despite
    // all having --otherSide CSS written for them.
    moreSettings.classList.add("intastellarCookieConstents--otherSide");
}

function setIntastellarPartnerDomain() {
    if (window?.INTA?.settings.partnerDomain === null) return

    if (window?.INTA?.settings?.partnerDomain?.length > 0) {
        const intastellarSharingIframe = document.createElement("iframe");
        // intastellarSharingIframe.src = "https://cdn.intastellar.eu/cookieSharingIframe.html";
        intastellarSharingIframe.src = "/cookieSharingIframe.html";
        intastellarSharingIframe.id = "intastellarCrossSiteCheck";
        intastellarSharingIframe.style.display = "none";
        intastellarSharingIframe.style.position = "absolute";
        intastellarSharingIframe.style.top = "-100%";
        intastellarSharingIframe.style.left = "-100%";
        //document.body.appendChild(intastellarSharingIframe);

    }
}

function generatePoweredBy() {
    if (window.location.host.indexOf("intastellar") == -1) {
        // "nova always shows attribution" (see the call site in
        // cb-locale-loader.dev.js) means this runs for nova on every locale
        // re-render, re-overwriting the correctly nova-aware `poweredBy` set
        // at module load (line ~2480) with this function's own, separate
        // logic — which only ever checked "bannerV2" vs the brand color, so
        // nova always got the light/white logo regardless of
        // novaBackgroundColor. Same fix as the module-load computation: for
        // nova, contrast against the card surface, not the brand color.
        let intastellarLogo = intastellarLogoLight;
        if (window.INTA.settings.design == "bannerV2" || window.INTA.settings.design == "premium") {
            intastellarLogo = intastellarLogoDark;
        } else if (window.INTA.settings.design == "nova") {
            let contrastColor = window.INTA.settings.novaBackgroundColor || "#2b2a42";
            intastellarLogo = darkLightCheck(contrastColor) === "light" ? intastellarLogoDark : intastellarLogoLight;
        }
        poweredBy = "<span class='intastellarCookie-settings__poweredBy' alt='This cookie banner is powered by Intastellar Consents Solutions'>Powered by <a class='intastellarCookie-settings__poweredByLink' href='https://www.intastellar.eu' target='_blank' rel='noopener'><img class='intastellarCookie-settings__poweredByImg' width='100px' height='100px' src='" + intastellarLogo + "' alt='Intastellar Solutions, International'></a></span>";
    }
    return `<section class="intSettingsPoweredBy" > ${poweredBy}</section>`;
}

/* Locale UI from external dev/languages/{slug}.dev.js (preloaded in uc.js) or English fallback */
if (typeof intaEnsureCmpLocaleApplied === "function") {
    intaEnsureCmpLocaleApplied();
} else if (typeof intaTryApplyPreloadedCmpLocale === "function") {
    intaTryApplyPreloadedCmpLocale();
}
if (window.intaCmpUiState) {
    message = window.intaCmpUiState.message || message;
    cookieBtn = window.intaCmpUiState.cookieBtn || cookieBtn;
    settingsMessage = window.intaCmpUiState.settingsMessage || settingsMessage;
}

moreContentText.innerHTML = settingsMessage;
moreFooter.appendChild(purposeListContainer);
moreFooter.appendChild(vendorListContainer);

let ccpa = window?.INTA?.settings === undefined || window?.INTA?.settings.ccpa === undefined ? false : window?.INTA?.settings.ccpa;
let ccpaUrl = window?.INTA?.settings === undefined || window?.INTA?.settings.ccpa === undefined ? false : window?.INTA?.settings.ccpa.url;
let usPrivacy = window?.INTA?.settings?.usPrivacy;
let showUsPrivacyOptOut = ccpa || (usPrivacy && usPrivacy.on);

const _US_PRIVACY_LAW_NAMES = { VA: "Virginia Consumer Data Protection Act (CDPA)", CO: "Colorado Privacy Act (CPA)", UT: "Utah Consumer Privacy Act (UCPA)", CT: "Connecticut Data Privacy Act (CTDPA)" };
let usPrivacyLawFullName = (usPrivacy && usPrivacy.state && _US_PRIVACY_LAW_NAMES[usPrivacy.state]) || "California Consumer Privacy Act (CCPA/CPRA)";
let cookieColor = window?.INTA?.settings === undefined || window?.INTA?.settings.color === undefined || window?.INTA?.settings.color === false || window?.INTA?.settings.color.indexOf("[") > -1 || window?.INTA?.settings.color === "" ? "rgba(0, 51, 153, 1)" : window?.INTA?.settings.color;
// nova's Save Settings footer button uses the site's actual brand/accept
// color (same as Accept All) rather than nova's own fixed card color — the
// shared inline override further below only targets
// .intastellarCookieSettings--acceptAll, not this button, so it needs its
// own way to reach cookieColor. Works for gradient values too (cookieColor
// can be a radial-gradient(...) string, a valid background-image value).
// Every design: the regional rights modals (intaInjectRightsModalStyles) use the brand
// colour as a fill (--inta-brand-color, may be a gradient) and for text and tints, which
// need a plain colour (--inta-brand-solid: a gradient's first colour stop).
document.documentElement.style.setProperty("--inta-brand-color", cookieColor);
document.documentElement.style.setProperty("--inta-brand-solid", /gradient\(/i.test(cookieColor) ? ((cookieColor.match(/#[0-9a-f]{3,8}\b|(?:rgb|hsl)a?\([^)]*\)/i) || ["rgba(0, 51, 153, 1)"])[0]) : cookieColor);
if (window.INTA.settings.design === "nova") {
    document.documentElement.style.setProperty("--inta-nova-brand-color", cookieColor);
} else if (window.INTA.settings.design === "premium") {
    // Save bar of premium's details panel (premium.css).
    document.documentElement.style.setProperty("--inta-premium-brand-color", cookieColor);
}
let cookieLogo = window?.INTA?.settings === undefined || window?.INTA?.settings.logo === undefined || window?.INTA?.settings.logo === "" || window?.INTA?.settings.logo.indexOf("[") > -1 ? null : window?.INTA?.settings.logo;
let backgroundColor = window?.INTA?.settings === undefined || window?.INTA?.settings.background_color === undefined ? "#fff" : window?.INTA?.settings.background_color;
let cookieTextColor = invertColor(backgroundColor);
const checkMarkColor = cookieColor;
let brightColor = "";
if (cookieColor.indexOf("var") != -1) {
    /* document.documentElement.style
        .setProperty(cookieColor.split("(")[1].split(")")[0] + "--bright", pSBC(-0.60, getComputedStyle(document.documentElement)
            .getPropertyValue(cookieColor.split("(")[1].split(")")[0]))); */
    /* document.documentElement.style.setProperty(cookieColor.split("(")[1].split(")")[0] + "--bright", pSBC(-0.60, getComputedStyle(document.documentElement)
        .getPropertyValue(cookieColor.split("(")[1].split(")")[0]))); */
    const root = document.querySelector(':root');
    root.style.setProperty(cookieColor.split("(")[1].split(")")[0] + "--bright", pSBC(-0.60, getComputedStyle(document.documentElement)
        .getPropertyValue(cookieColor.split("(")[1].split(")")[0])));

    brightColor = "var(" + cookieColor.split("(")[1].split(")")[0] + "--bright)";
} else {
    brightColor = pSBC(-0.60, cookieColor);
}

const intaCookieBannerStyle = document.createElement("style");

let textSettings = window?.INTA?.settings === undefined || window?.INTA?.settings.text === undefined ? false : window?.INTA?.settings.text;
let withText = `
.intastellarCookie-settingsContainer{
    border-radius: 50%;
}

${window.INTA.settings.design === "premium" ? "" : `
.intastellarCookieConstents__content-main p,
.intastellarCookieConstents__content-main h3,
.intastellarCookieConstents__content-main ol li,
.intastellarCookieConstents__content-main .intastellarCookie-settings__privacyLink{
    color: ${(darkLightCheck(window.INTA.settings.color) === "light") ? "#000" : "#fff"} !important;
}`}

.intaGDPR-content p{
    color: #000 !important;
    text-align: left !important;
    font-size: 16px;
    line-height: 17px;
}

.intaGDPR-content ol {
    list-style: none;
    counter-reset: item;
    padding: 0 !important;
}

.intaGDPR-content .paragraph__list:before {
    content: "§ " counters(item, ".") ". ";
    counter-increment: item;
}

.intaGDPR-content ol li {
    color: #000 !important;
    font-size: 16px;
    line-height: 17px;
}

.intaGDPR-content a{
    display: inline-block;
    padding: 5px 0px;
    color: #00a0a0;
}

.intaGDPR-content h2{
    text-align: left;
}

.intaGDPR-content h3{
    font-weight: lighter;
    font-size: 17px;
}

.intCookieIcon-openSettings{
    width: 55px;
    height: 55px;
}
`;
let position = "--right";
let text = "";
let cookieSize = "100%";
if (arrange == "ltr") {
    position = "--left";
}

let IntastellarToolTip = '<div class="intastellarToolTip ' + position + '">' + intastellarCookieLanguageSettings + '</div>';
if (textSettings) {
    IntastellarToolTip = "";
    withText = `
    .intastellarCookie-settingsContainer{
        border-radius: 20px;
    }
    .intCookieIcon-openSettings{
        width: 40px;
        height: 40px;
    }
    .intaGDPR-content p{
        color: #000 !important;
        text-align: left !important;
        font-size: 16px;
        line-height: 17px;
    }

    .intaGDPR-content ol {
        list-style: none;
        counter-reset: item;
        padding: 0 !important;
    }

    .intaGDPR-content .paragraph__list:before {
        content: "§ " counters(item, ".") ". ";
        counter-increment: item;
    }

    .intaGDPR-content ol li {
        color: #000 !important;
        font-size: 16px;
        line-height: 17px;
    }

    .intaGDPR-content a{
        display: inline-block;
        padding: 5px 0px;
        color: #00a0a0;
    }

    .intaGDPR-content h2{
        text-align: left;
    }

    .intaGDPR-content h3{
        font-weight: lighter;
        font-size: 17px;
    }
    `;
    text = "";
    cookieSize = "25%";
}
if (window.INTA.settings.design === "premium") {
    /* Premium: gentle tinted/outlined accents (thin border + soft-tint buttons) instead of the
     * solid, full-strength color blocks the other designs use. Background/text colors are
     * intentionally left to premium.css so it can follow prefers-color-scheme (light/dark mode). */
    let cookieColorSoftBg = pSBC(0.88, cookieColor);
    let cookieColorSoftBorder = pSBC(0.55, cookieColor);
    intaCookieBannerStyle.innerHTML = "" +
        ".intastellarCookieConstents,.intastellarCookie-settings__container,.intastellarCookieConstents__content-footer.view{border-top: 3px solid " + cookieColor + " !important;}" +
        ".intastellarCookieConstents__content-footer,.intastellarCookieConstents__content{border-color: " + cookieColorSoftBorder + ";}" +
        ".intastellarCookie-settings__btn.--bg{background-color:" + cookieColorSoftBg + " !important;color: " + cookieColor + " !important;border: 1px solid " + cookieColorSoftBorder + " !important;}" +
        ".intastellarCookie-settings__btn.--bg:hover{background-color: " + cookieColor + " !important;color: #fff !important;}" +
        ".intCookieSetting__checkbox:checked ~ .checkmark{background: " + checkMarkColor + ";}" +
        ".intastellarCCPA__popupClose{background:" + cookieColorSoftBg + "; color: " + cookieColor + ";}" +
        ".intastellarCookie-settings__close:hover{background: " + cookieColorSoftBg + " !important;}" +
        ".intastellarCookie-settings__privacyLink{text-decoration: underline !important;}" +
        ".intastellarCookie-settings__content .intastellarCookie-settings__privacyLink{color: " + cookieColor + ";}" +
        ".intastellarCookie-settingsMoreContainer{display:none;position: fixed; top: 50%; left: 50%; background: #fff; padding: 15px;z-index: 1000; transform: translate(-50%,-50%);}" +
        withText;
} else {
    intaCookieBannerStyle.innerHTML = ".intastellarCookie-settingsContainer,.intastellarCookieConstents__contentC, .intastellarCCPAContainer, .intastellarCookie-settings__btn.intastellarCookieSettings--acceptAll{background: " + cookieColor + " !important;color: #fff !important;} .intCookieSetting__checkbox:checked ~ .checkmark{background: " + checkMarkColor + ";}.intastellarCCPA__popupClose{background:" + cookieColor + "; color: #fff;} .intastellarCookie-settings__close:hover{background: " + brightColor + " !important;} .intastellarCookieConstents__content-main .intastellarCookie-settings__privacyLink{color: #fff !important;} .intastellarCookie-settings__privacyLink{text-decoration: underline !important;}.intastellarCookie-settings__content .intastellarCookie-settings__privacyLink{color: " + cookieTextColor + ";}.intastellarCookie-settings__content p{color: " + cookieTextColor + " !important;}.intastellarCookie-settings__intHeader{color:" + cookieTextColor + " !important;}.intastellarCookie-settings__container{background-color: " + backgroundColor + " !important;} .intastellarCookie-settingsMoreContainer{display:none;position: fixed; top: 50%; left: 50%; background: #fff; padding: 15px;z-index: 1000; transform: translate(-50%,-50%);}" + withText;
}
intaGetDocumentHead().appendChild(intaCookieBannerStyle);

/* US opt-out laws: CCPA/CPRA (CA), CDPA (VA), CPA (CO), UCPA (UT), CTDPA (CT) — "Do not sell" opt-out widget */
if (showUsPrivacyOptOut) {
    const intastellarCCPAContainer = document.createElement("inta-consents-ccpa");
    const intastellarCCPAContainer__content = document.createElement("section");

    intastellarCCPAContainer.setAttribute("class", "intastellarCCPAContainer");
    if (arrange == "ltr") {
        intastellarCCPAContainer.classList.add("intastellarCCPAContainer--otherSide");
    }
    intastellarCCPAContainer.setAttribute("title", usPrivacyLawFullName + ": Do not sell or share my personal data");
    intastellarCCPAContainer__content.setAttribute("class", "intastellarCCPAContainer__content")
    intastellarCCPAContainer__content.innerHTML = `
    <svg class="intastellarCCPA__icon" height="14" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
	 viewBox="0 0 30 14" style="enable-background:new 0 0 30 14;" xml:space="preserve">
        <style type="text/css">
            .st0{fill-rule:evenodd;clip-rule:evenodd;fill:#FFFFFF;}
            .st1{fill-rule:evenodd;clip-rule:evenodd;fill:#0066FF;}
            .st2{fill:#FFFFFF;}
            .st3{fill:#0066FF;}
        </style>
        <g>
            <g id="final---dec.11-2020_1_">
                <g id="_x30_208-our-toggle_2_" transform="translate(-1275.000000, -200.000000)">
                    <g id="Final-Copy-2_2_" transform="translate(1275.000000, 200.000000)">
                        <path class="st0" d="M7.4,12.8h6.8l3.1-11.6H7.4C4.2,1.2,1.6,3.8,1.6,7S4.2,12.8,7.4,12.8z"/>
                    </g>
                </g>
            </g>
            <g id="final---dec.11-2020">
                <g id="_x30_208-our-toggle" transform="translate(-1275.000000, -200.000000)">
                    <g id="Final-Copy-2" transform="translate(1275.000000, 200.000000)">
                        <path class="st1" d="M22.6,0H7.4c-3.9,0-7,3.1-7,7s3.1,7,7,7h15.2c3.9,0,7-3.1,7-7S26.4,0,22.6,0z M1.6,7c0-3.2,2.6-5.8,5.8-5.8
                            h9.9l-3.1,11.6H7.4C4.2,12.8,1.6,10.2,1.6,7z"/>
                        <path id="x" class="st2" d="M24.6,4c0.2,0.2,0.2,0.6,0,0.8l0,0L22.5,7l2.2,2.2c0.2,0.2,0.2,0.6,0,0.8c-0.2,0.2-0.6,0.2-0.8,0
                            l0,0l-2.2-2.2L19.5,10c-0.2,0.2-0.6,0.2-0.8,0c-0.2-0.2-0.2-0.6,0-0.8l0,0L20.8,7l-2.2-2.2c-0.2-0.2-0.2-0.6,0-0.8
                            c0.2-0.2,0.6-0.2,0.8,0l0,0l2.2,2.2L23.8,4C24,3.8,24.4,3.8,24.6,4z"/>
                        <path id="y" class="st3" d="M12.7,4.1c0.2,0.2,0.3,0.6,0.1,0.8l0,0L8.6,9.8C8.5,9.9,8.4,10,8.3,10c-0.2,0.1-0.5,0.1-0.7-0.1l0,0
                            L5.4,7.7c-0.2-0.2-0.2-0.6,0-0.8c0.2-0.2,0.6-0.2,0.8,0l0,0L8,8.6l3.8-4.5C12,3.9,12.4,3.9,12.7,4.1z"/>
                    </g>
                </g>
            </g>
        </g>
        </svg> Do not sell or share my personal data
    `;

    intastellarCCPAContainer.appendChild(intastellarCCPAContainer__content);
    intaconsents.appendChild(intastellarCCPAContainer);

    intastellarCCPAContainer.addEventListener("click", optOutCCPA)

    const intastellarCCPApopup = document.createElement("inta-consents-ccpa-popup");
    intastellarCCPApopup.setAttribute("class", "intastellarCCPApopup");

    const instastellarCCPApopupContent = document.createElement("section");
    instastellarCCPApopupContent.setAttribute("class", "intastellarCCPApopup__content");

    if (window?.INTA?.settings?.ccpa?.collection != undefined) {
        instastellarCCPApopupContent.innerHTML = `
        <h2><svg class="intastellarCCPA__icon" width="18px" height="19px" viewBox=".2 0 19.4 20" width="13" xmlns="http://www.w3.org/2000/svg"><path d="m2.2 20c1 0 1.7-.5 2.4-.9.6-.3 1.2-.7 1.9-1 3.2-1.7 6.4-3.5 9.6-5.3 1-.5 2.3-1 3-1.9.2-.3.5-.7.4-1.2-.3-1.1-1.7-1.5-2.6-2-2.2-1.2-4.5-2.5-6.7-3.7-.8-.5-2-1.4-3-.7-.4.2-.6.4-.7.7-.1.4 0 .9 0 1.3v3.2c0 .9-.1 1.6.5 2 .2.1.6.2.9.1 1-.4.7-2.2.7-3.6v-1.1c1.7.9 3.4 1.8 5.1 2.6.6.3 1.6.6 1.8 1.4.2.9-1.7 1.6-2.3 1.9l-6.9 3.9c-.5.3-1.8 1.3-2.6 1-.3-.1-.5-.4-.5-.6-.1-.4-.1-1-.1-1.5v-3.2-5.4c0-.8-.1-1.8.2-2.3.7-1 2.3.8 2.8-.8.1-.4-.1-.8-.3-1-.4-.6-2.2-1.5-2.9-1.7-.2-.1-.7-.2-1-.2-1.7.3-1.3 3-1.3 5v9.9c0 1.5-.2 3.5.4 4.4.3.5.6.5 1.2.7zm5.2-6.5c1.5 0 1.6-1.9.2-2.2-.8-.1-1.4.7-1.2 1.4.2.5.5.6 1 .8z" fill="#000"/></svg> Do not sell or share my personal data</h2><button class="intastellarCCPA__popupClose">X</button>
        <p>This section is about our ${usPrivacyLawFullName}.</p>
        ${createCCPAPolicyLink(ccpaUrl)}
        <h3>Personal data we collect:</h3>
        <ul>
            <li>IP-Address</li>
            ${window?.INTA?.settings.ccpa.collection.map(name => '<li>' + name.charAt(0).toUpperCase() + '' + name.slice(1) + '</li>').join('')}
        </ul>
        `;
    } else {
        instastellarCCPApopupContent.innerHTML = `
        <h2><svg class="intastellarCCPA__icon" width="18px" height="19px" viewBox=".2 0 19.4 20" width="13" xmlns="http://www.w3.org/2000/svg"><path d="m2.2 20c1 0 1.7-.5 2.4-.9.6-.3 1.2-.7 1.9-1 3.2-1.7 6.4-3.5 9.6-5.3 1-.5 2.3-1 3-1.9.2-.3.5-.7.4-1.2-.3-1.1-1.7-1.5-2.6-2-2.2-1.2-4.5-2.5-6.7-3.7-.8-.5-2-1.4-3-.7-.4.2-.6.4-.7.7-.1.4 0 .9 0 1.3v3.2c0 .9-.1 1.6.5 2 .2.1.6.2.9.1 1-.4.7-2.2.7-3.6v-1.1c1.7.9 3.4 1.8 5.1 2.6.6.3 1.6.6 1.8 1.4.2.9-1.7 1.6-2.3 1.9l-6.9 3.9c-.5.3-1.8 1.3-2.6 1-.3-.1-.5-.4-.5-.6-.1-.4-.1-1-.1-1.5v-3.2-5.4c0-.8-.1-1.8.2-2.3.7-1 2.3.8 2.8-.8.1-.4-.1-.8-.3-1-.4-.6-2.2-1.5-2.9-1.7-.2-.1-.7-.2-1-.2-1.7.3-1.3 3-1.3 5v9.9c0 1.5-.2 3.5.4 4.4.3.5.6.5 1.2.7zm5.2-6.5c1.5 0 1.6-1.9.2-2.2-.8-.1-1.4.7-1.2 1.4.2.5.5.6 1 .8z" fill="#000"/></svg> Do not sell or share my personal data</h2><button class="intastellarCCPA__popupClose">X</button>
        <h3>Personal data we collect:</h3>
        <p>This section is about our ${usPrivacyLawFullName}.</p>
        <ul>
            <li>IP-Address</li>
        </ul>
        `;
    }
    intastellarCCPApopup.appendChild(instastellarCCPApopupContent);
    intaconsents.appendChild(intastellarCCPApopup);
} /* else if (!isValidCCPALink() && "ccpa" in window?.INTA?.settings && window?.INTA?.settings.ccpa.on === "true") {
    throw new IntastellarSolutionsSDK("Please add your valid 'California Consumer Privacy Act' url to the banner. Read more at https://www.intastellarsolutions.com/solutions/cookie-consents");
} */

cookieSettingsContent.setAttribute("class", "intastellarCookie-settings__content");
const intaCbBannerMessageBaseHtml = message;
/** Snapshot before async preset: `moreContentText` was filled earlier and would otherwise stay stale. */
const intaCbSettingsMessageBaseHtml = settingsMessage;

function intaCbApplyMainBannerDomAndInitialize() {
    message = intaGetTextOverride("bannerMessageHtml", intaCbBannerMessageBaseHtml);
    // "nova" is a compact corner card — it shows the short, per-locale
    // bannerMessage (same text as the reopenable settings card) instead of
    // the long settingsMessage (categories intro + numbered list), which is
    // sized for a detailed view, not a small card. Every other design keeps
    // its existing behavior.
    moreContentText.innerHTML = (window.INTA.settings.design === "nova")
        ? message
        : intaGetTextOverride("bannerMessageHtml", intaCbSettingsMessageBaseHtml);
    intaTcfRenderFirstLayerNotice();

    let intCookieIconSmallClass = cookieLogo == intCookieIcon ? " intastellarIcon" : "";
    let CompanyLogoName = cookieLogo == intCookieIcon ? "Cookie Icon" : `${document.domain} logo`;

    // One "Powered by" badge per banner. nova and premium render it in the button row, and
    // banner/bannerV2 do so above 768px (cb-locale-loader.dev.js: in the text for banner, in
    // the button row for bannerV2) — so the header gets it only at or below that same 768px.
    // This used to say < 900, which showed two badges between 769px and 899px.
    let intaBadgeInHeader = window.INTA.settings.design == "overlay" || window.INTA.settings.design == undefined
        || ((window.INTA.settings.design == "banner" || window.INTA.settings.design == "bannerV2") && window.innerWidth <= 768);
    moreintHeader.innerHTML = `
    ${(window.INTA.settings.design != "premium" && typeof window?.INTA?.settings.logo != "undefined") ? '<img onerror="this.onerror=null; this.style.display:none;" class="intSettingsCompanyLogo" src="' + window?.INTA?.settings.logo + '" alt="' + CompanyLogoName + '" title="' + CompanyLogoName + '">' : ``}
    ${intaBadgeInHeader ? `<section class="intSettingsPoweredBy">${poweredBy}</section>` : ""}
    `;

    cookieSettingsContent.innerHTML = '<intHeader class="intastellarCookie-settings__intHeader"><img onerror="this.onerror=null; this.style.display:none;" src="' + window?.INTA?.settings.logo + '" alt="' + CompanyLogoName + '" title="' + CompanyLogoName + '" style="width: 100%;float: left; max-width: 50px;max-height: 50px;object-fit:contain;"><h2>Cookie</h2><button class="intastellarCookie-settings__close" style="background: ' + cookieColor + ';" aria-label="Close cookie banner"></button></intHeader>'
        + message + cookieBtn
        // Once: `message` already carries the badge for banner on desktop (locale loader).
        // (Was `design !== "overlay" || design != undefined` — always true — with a `null`
        // fallback that would have printed the word "null".)
        + (message.indexOf("intastellarCookie-settings__poweredBy") === -1 ? poweredBy : "");

    intaCbSyncTextOverrideLabelsInScope(cookieSettingsContent);
    intaCbSyncTextOverrideLabelsInScope(moreSettingsContent);

    cookieSettings.appendChild(cookieSettingsContent);

    var bannerDesign = window.INTA.settings.design;
    if (bannerDesign === "banner" || bannerDesign === "bannerV2") {
        if (!moreSettings.contains(cookieSettings)) {
            moreSettings.appendChild(cookieSettings);
        }
    } else if (!intaconsents.contains(cookieSettings)) {
        intaconsents.appendChild(cookieSettings);
    }

    banner.setAttribute("class", "intastellarCookie-settings");

    // This icon's own background is normally the site's brand/accept color
    // (cookieColor), so contrasting against window.INTA.settings.color makes
    // sense generically — except for "nova", where nova.css's own override
    // (see the file header comment there) forces this container's background
    // to --inta-nova-card-bg instead, i.e. novaBackgroundColor (or nova's
    // fixed navy default) rather than the brand color. Contrasting against
    // the wrong color is exactly how a white novaBackgroundColor ends up with
    // a white icon on a white bubble.
    let intCookieIconContrastColor = (window.INTA.settings.design === "nova")
        ? (window.INTA.settings.novaBackgroundColor || "#2b2a42")
        : window.INTA.settings.color;
    bannerContent.innerHTML = '<img class="intCookieIcon-openSettings" style="filter: brightness(' + (darkLightCheck(intCookieIconContrastColor) === "light" ? "0" : "100") + ') !important" src="' + intCookieIcon + '" alt="Cookie Icon">' + IntastellarToolTip + ' ' + text;

    banner.appendChild(bannerContent);
    moreSettings.appendChild(moreSettingsContent);
    intaconsents.classList.add('inta-cmp-not-ready');
    intaconsents.appendChild(banner);
    intaconsents.appendChild(moreSettings);
    window._intaCookieConstents = intaconsents;
    IntastellarCookieConsent.initialize(intaconsents);

    // nova's cookie badge (nova.css's .intastellarCookieConstents::before) is
    // a pseudo-element, not a real node — it can't carry its own click
    // listener, and a generic listener on the card would also fire for every
    // button/link/toggle inside it. Since .intastellarCookieConstents__content
    // fills the rest of the card edge-to-edge, the badge's overflow area
    // (rendered outside that child, directly on the card itself via
    // overflow: visible) is the only region where a click's event.target is
    // the card element itself rather than some descendant — that's the
    // signal used here to mean "the badge, specifically, was clicked".
    // Same returning-visitor-only gating as the reopen icon (see renew()).
    moreSettings.addEventListener("click", function (e) {
        if (e.target !== moreSettings) {
            return;
        }
        if (!(window.INTA && window.INTA.settings && window.INTA.settings.design === "nova")) {
            return;
        }
        if (!document.documentElement.classList.contains("inta-cmp-has-consent")) {
            return;
        }
        IntastellarCookieConsent.renew();
    });

    if (document.querySelector(".intastellarCCPAContainer") != null) {
        document.querySelector(".intastellarCCPAContainer").addEventListener("click", function () {
            document.querySelector(".intastellarCCPApopup").classList.toggle("--active");
        });
    }
}

if (intaCbResolveTextOverridePresetSlug()) {
    intaCbFetchTextOverridePresetFromApiIfNeeded().then(function () {
        intaCbApplyMainBannerDomAndInitialize();
    });
} else {
    intaCbApplyMainBannerDomAndInitialize();
}

function onWindowLoad(callback) {
    if (document.readyState === 'complete' && document.body
        && document.querySelector("intastellarconsents") != null
    ) {
        callback();
    } else {
        window.addEventListener('load', callback);
    }
}

/** Shopify: one setTrackingConsent with analytics + marketing + preferences (`sale_of_data` is CCPA-only; see gdpr.dev.js). */
function intaCbShopifySyncFromBannerCheckboxes() {
    const fn = document.querySelector("#functional");
    const st = document.querySelector("#statics");
    const mk = document.querySelector("#marketing");
    const payload = {
        analytics: !!(st && st.checked),
        marketing: !!(mk && mk.checked),
        preferences: !!(fn && fn.checked),
    };
    intaShopifySetTrackingConsentSafe(payload, function () {
        if (typeof window !== "undefined" && window.INTA_DEBUG) {
            console.log("Shopify Customer Privacy synced from banner", payload);
        }
    });
}

function IntaSaveSettings() {
    recordTimeToDecision('save_settings');
    const FunctionalCheckbox = document.querySelector("#functional");
    const StaticsCheckBox = document.querySelector("#statics");
    const MarketingCheckBox = document.querySelector("#marketing");
    const accepted = [];
    if (FunctionalCheckbox?.checked) {
        gtag('consent', 'update', {
            'functionality_storage': 'granted',
        })
        accepted.push("functionalCookies");

    } else if (!FunctionalCheckbox?.checked) {
        gtag('consent', 'update', {
            'functionality_storage': 'denied',
        });

        const index = accepted.indexOf("functionalCookies");
        if (index > -1) { // only splice array when item is found
            accepted.splice(index, 1); // 2nd parameter means remove one item only
        }
    }

    if (StaticsCheckBox?.checked) {
        gtag('consent', 'update', {
            'analytics_storage': 'granted',
        })
        window.clarity && window.clarity('consentv2', {
            analytics_Storage: "granted"
        });
        accepted.push("staticsticCookies");
        _paq.push(['setConsentGiven']);
    } else if (!StaticsCheckBox?.checked) {
        gtag('consent', 'update', {
            'analytics_storage': 'denied',
        })

        _paq.push(['forgetConsentGiven']);

        window.clarity && window.clarity('consentv2', {
            analytics_Storage: "denied"
        });

        const index = accepted.indexOf("staticsticCookies");
        if (index > -1) { // only splice array when item is found
            accepted.splice(index, 1); // 2nd parameter means remove one item only
        }
    }

    if (MarketingCheckBox?.checked) {
        gtag('consent', 'update', {
            'ad_storage': 'granted',
            'personalization_storage': 'granted',
            'ads_data_redaction': 'granted',
            'ad_user_data': 'granted',
            'ad_personalization': 'granted',
        });
        window.uetq.push('consent', 'update', {
            'ad_storage': 'granted'
        });
        window.clarity && window.clarity('consentv2', {
            ad_Storage: "granted",
            analytics_Storage: "denied"
        });
        accepted.push("advertisementCookies");
        // Pintrk
        if (typeof pintrk === 'function') {
            try {
                pintrk('setconsent', true);
            } catch (e) { /* ignore */ }
        }
        // OpenAI Ads measurement consent mode
        if (typeof oaiq === 'function') {
            try {
                oaiq('consent', true);
            } catch (e) { /* ignore */ }
        }
        updateVwoConsent(intaConsentsObjectVariable.consents);

    } else if (!MarketingCheckBox?.checked || intastellar) {
        window.uetq.push('consent', 'update', {
            'ad_storage': 'denied'
        });
        gtag('consent', 'update', {
            'ad_storage': 'denied',
            'personalization_storage': 'denied',
            'ads_data_redaction': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied',
        });

        updateVwoConsent(intaConsentsObjectVariable.consents);
        // Pintrk
        if (typeof pintrk === 'function') {
            try {
                pintrk('setconsent', false);
            } catch (e) { /* ignore */ }
        }
        // OpenAI Ads measurement consent mode
        if (typeof oaiq === 'function') {
            try {
                oaiq('consent', false);
            } catch (e) { /* ignore */ }
        }

        window.clarity && window.clarity('consent', false);

        const index = accepted.indexOf("advertisementCookies");
        if (index > -1) { // only splice array when item is found
            accepted.splice(index, 1); // 2nd parameter means remove one item only
        }
    }
    if (typeof intaWpApplyConsentFromIntastellarChoices === "function") {
        intaWpApplyConsentFromIntastellarChoices(
            !!FunctionalCheckbox?.checked,
            !!StaticsCheckBox?.checked,
            !!MarketingCheckBox?.checked,
        );
    }
    saveINTCookieSettings("changePermission", accepted);
    // Dispatch TCF event after user action
    dispatchTCFConsentChangedIfAvailable();
};

/** The cross-site sharing iframe is only created inside onWindowLoad() further
 *  down this file — it doesn't exist yet if a visitor clicks Accept/Decline/
 *  Save before the window "load" event has fired (plausible on a page with
 *  many third-party scripts), so every caller needs this guard rather than
 *  assuming the querySelector always finds it.
 */
function intaPostMessageToSharingIframe(payload) {
    var iframe = document.querySelector("[name=intastellar-solutions-sharinglibrary-iframe]");
    if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage(payload, "*");
    }
}

function IntaAcceptAll() {
    recordTimeToDecision('accept_all');
    intaConsentsObjectVariable.consents = {
        staticsticCookies: "checked",
        functionalCookies: "checked",
        advertisementCookies: "checked",
    };
    intaSetCookieConsents(intaConsentsObjectVariable.consents);
    intaConsentsObjectVariable.time = new Date().getTime()
    let cV = 1;
    intaTcfUpdateConsent('accept_all');
    document.cookie =
        int_hideCookieBannerName + "=__inta1." + encodeIntaConsentsObject(JSON.stringify(intaConsentsObjectVariable), randomIntFromInterval(20, 34)) + "; expires=" + cookieLifeTime +
        "; path=/; " +
        intCookieDomain +
        "";
    document.cookie =
        "_vis_opt=" +
        cV +
        "; expires=" + cookieLifeTime +
        "; path=/; " +
        intCookieDomain +
        "";

    let addedNodes = document.getElementsByTagName("script");
    for (let i = 0; i < addedNodes.length; i++) {
        addedNodes.type = "";
    }



    document.querySelector("html").classList.toggle("noScroll");
    window._IntastellarConsentsBanner.classList.remove("--active");
    intaApplyCmpVisibilityFromCookie();
    dataLayer.push({ 'event': 'intastellar_consents_widget_visible' });

    intaPostMessageToSharingIframe(JSON.stringify(intaConsentsObjectVariable));

    gtag('consent', 'update', {
        'ad_storage': 'granted',
        'personalization_storage': 'granted',
        'analytics_storage': 'granted',
        'functionality_storage': 'granted',
        'ads_data_redaction': 'granted',
        'ad_user_data': 'granted',
        'ad_personalization': 'granted',
        'url_passthrough': true,
    });
    if (typeof intaWpApplyConsentFromIntastellarChoices === "function") {
        intaWpApplyConsentFromIntastellarChoices(true, true, true);
    }
    window.uetq.push('consent', 'update', {
        'ad_storage': 'granted'
    });
    window.clarity && window.clarity('consentv2', {
        ad_Storage: "granted",
        analytics_Storage: "granted"
    });
    intaShopifySetTrackingConsentSafe(
        {
            'analytics': true,
            'marketing': true,
            'preferences': true,
        },
        () => console.log("Consent captured")
    );
    dataLayer.push({
        'event': 'cookie_consent_update',
        'cookie_consent': intaConsentsObjectVariable.consents,
        'time_to_decision_ms': intaConsentsObjectVariable.time_to_decision
    });
    updateConsents("all");
    // Pintrk
    if (typeof pintrk === 'function') {
        try {
            pintrk('setconsent', true);
        } catch (e) { /* ignore */ }
    }
    // OpenAI Ads measurement consent mode
    if (typeof oaiq === 'function') {
        try {
            oaiq('consent', true);
        } catch (e) { /* ignore */ }
    }

    window._hsp.push(['doNotTrack', false]);
    window._hsp.push(['setHubSpotCookieConsent', {
        analytics: true,
        advertisement: true,
        functionality: true,
    }]);

    document.querySelector("#marketing").checked = true;
    document.querySelector("#statics").checked = true;
    document.querySelector("#functional").checked = true;
    // Dispatch TCF event after user action
    dispatchTCFConsentChangedIfAvailable();
}

function IntaSaveNeccessary() {
    recordTimeToDecision('decline_all');
    intaConsentsObjectVariable.consents = {
        staticsticCookies: false,
        functionalCookies: false,
        advertisementCookies: false,
    };
    intaSetCookieConsents(intaConsentsObjectVariable.consents);
    intaConsentsObjectVariable.time = new Date().getTime()
    let cV = 1;
    intaTcfUpdateConsent('decline_all');
    document.cookie =
        int_hideCookieBannerName + "=__inta1." + encodeIntaConsentsObject(JSON.stringify(intaConsentsObjectVariable), randomIntFromInterval(20, 34)) + "; expires=" + cookieLifeTime +
        "; path=/; " +
        intCookieDomain +
        "";
    document.cookie =
        "_vis_opt=" +
        cV +
        "; expires=" + cookieLifeTime +
        "; path=/; " +
        intCookieDomain +
        "";
    document.querySelector("html").classList.toggle("noScroll");
    window._intaCookieConstents.classList.toggle("--active");
    dataLayer.push({ 'event': 'intastellar_consents_widget_visible' });

    intaPostMessageToSharingIframe(JSON.stringify(intaConsentsObjectVariable));

    gtag('consent', 'update', {
        'ad_storage': 'denied',
        'personalization_storage': 'denied',
        'analytics_storage': 'denied',
        'functionality_storage': 'denied',
        'ads_data_redaction': 'denied',
        'ad_user_data': 'denied',
        'ad_personalization': 'denied',
        'url_passthrough': true,
    });
    if (typeof intaWpApplyConsentFromIntastellarChoices === "function") {
        intaWpApplyConsentFromIntastellarChoices(false, false, false);
    }
    window.uetq.push('consent', 'update', {
        'ad_storage': 'denied'
    });
    // Pintrk
    if (typeof pintrk === 'function') {
        try {
            pintrk('setconsent', false);
        } catch (e) { /* ignore */ }
    }
    // OpenAI Ads measurement consent mode
    if (typeof oaiq === 'function') {
        try {
            oaiq('consent', false);
        } catch (e) { /* ignore */ }
    }
    dataLayer.push({
        'event': 'cookie_consent_update',
        'cookie_consent': intaConsentsObjectVariable.consents,
        'time_to_decision_ms': intaConsentsObjectVariable.time_to_decision
    });
    updateConsents("denied");

    window._hsp.push(['doNotTrack']);
    window._hsp.push(['revokeCookieConsent']);
    window._hsp.push(['setHubSpotCookieConsent', {
        analytics: false,
        advertisement: false,
        functionality: false,
    }]);
    intaShopifySetTrackingConsentSafe(
        {
            'analytics': false,
            'marketing': false,
            'preferences': false,
        },
        () => console.log("Consent captured")
    );
    window.clarity && window.clarity('consent', false);
    document.querySelector("#marketing").checked = false;
    document.querySelector("#statics").checked = false;
    document.querySelector("#functional").checked = false;
    // Dispatch TCF event after user action
    dispatchTCFConsentChangedIfAvailable();
    /*window.location.reload();*/
}

const settingsSaveLang = {};

if (intastellarCookieLanguage != null && intastellarCookieLanguage === "en" || intastellarCookieLanguage === "en-GB" || intastellarCookieLanguage === "en-US") {
    settingsSaveLang.necessaryCookiesText = "Decline All";
    settingsSaveLang.saveSettingsText = "Save settings";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "de-DE" || intastellarCookieLanguage === "de") {
    settingsSaveLang.necessaryCookiesText = "Ablehnen";
    settingsSaveLang.saveSettingsText = "Speichern";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "da" || intastellarCookieLanguage === "da-DK") {
    settingsSaveLang.necessaryCookiesText = "Afvis";
    settingsSaveLang.saveSettingsText = "Gem";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "es" || intastellarCookieLanguage === "es-ES") {
    settingsSaveLang.necessaryCookiesText = "Rechazar";
    settingsSaveLang.saveSettingsText = "Guardar";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "fr" || intastellarCookieLanguage === "fr-FR") {
    settingsSaveLang.necessaryCookiesText = "Refuser";
    settingsSaveLang.saveSettingsText = "Enregistrer";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "it" || intastellarCookieLanguage === "it-IT") {
    settingsSaveLang.necessaryCookiesText = "Rifiuta";
    settingsSaveLang.saveSettingsText = "Salva";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "nl" || intastellarCookieLanguage === "nl-NL") {
    settingsSaveLang.necessaryCookiesText = "Weigeren";
    settingsSaveLang.saveSettingsText = "Opslaan";

} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "pl" || intastellarCookieLanguage === "pl-PL") {
    settingsSaveLang.necessaryCookiesText = "Odrzuć";
    settingsSaveLang.saveSettingsText = "Zapisz";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "sv" || intastellarCookieLanguage === "sv-SE") {
    settingsSaveLang.necessaryCookiesText = "Avvisa";
    settingsSaveLang.saveSettingsText = "Spara";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "pt" || intastellarCookieLanguage === "pt-PT") {
    settingsSaveLang.necessaryCookiesText = "Recusar";
    settingsSaveLang.saveSettingsText = "Salvar";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ru" || intastellarCookieLanguage === "ru-RU") {
    settingsSaveLang.necessaryCookiesText = "Отклонить";
    settingsSaveLang.saveSettingsText = "Сохранить";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "no" || intastellarCookieLanguage === "no-NO") {
    settingsSaveLang.necessaryCookiesText = "Avvis";
    settingsSaveLang.saveSettingsText = "Lagre";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "fi" || intastellarCookieLanguage === "fi-FI") {
    settingsSaveLang.necessaryCookiesText = "Hylkää";
    settingsSaveLang.saveSettingsText = "Tallenna";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "cs" || intastellarCookieLanguage === "cs-CZ") {
    settingsSaveLang.necessaryCookiesText = "Odmítnout";
    settingsSaveLang.saveSettingsText = "Uložit";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "hu" || intastellarCookieLanguage === "hu-HU") {
    settingsSaveLang.necessaryCookiesText = "Elutasít";
    settingsSaveLang.saveSettingsText = "Mentés";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "tr" || intastellarCookieLanguage === "tr-TR") {
    settingsSaveLang.necessaryCookiesText = "Reddet";
    settingsSaveLang.saveSettingsText = "Ayarları Kaydet";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ch" || intastellarCookieLanguage === "zh-CN") {
    settingsSaveLang.necessaryCookiesText = "拒绝";
    settingsSaveLang.saveSettingsText = "保存设置";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "jp" || intastellarCookieLanguage === "ja-JP") {
    settingsSaveLang.necessaryCookiesText = "拒否";
    settingsSaveLang.saveSettingsText = "設定を保存";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "pl" || intastellarCookieLanguage === "pl-PL") {
    settingsSaveLang.necessaryCookiesText = "Odrzuć";
    settingsSaveLang.saveSettingsText = "Zapisz";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ar" || intastellarCookieLanguage === "ar-SA") {
    settingsSaveLang.necessaryCookiesText = "رفض";
    settingsSaveLang.saveSettingsText = "حفظ الإعدادات";

} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "af" || intastellarCookieLanguage === "af-ZA") {
    settingsSaveLang.necessaryCookiesText = "Afwys";
    settingsSaveLang.saveSettingsText = "Stoor instellings";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ko" || intastellarCookieLanguage === "ko-KR") {
    settingsSaveLang.necessaryCookiesText = "거부";
    settingsSaveLang.saveSettingsText = "저장";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "th" || intastellarCookieLanguage === "th-TH") {
    settingsSaveLang.necessaryCookiesText = "ปฏิเสธทั้งหมด";
    settingsSaveLang.saveSettingsText = "บันทึกการตั้งค่า";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "et" || intastellarCookieLanguage === "et-EE") {
    settingsSaveLang.necessaryCookiesText = "Keeldu";
    settingsSaveLang.saveSettingsText = "Salvesta seaded";
} else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ja" || intastellarCookieLanguage === "ja-JP") {
    settingsSaveLang.necessaryCookiesText = "拒否";
    settingsSaveLang.saveSettingsText = "保存";
} else {
    settingsSaveLang.necessaryCookiesText = "Afvis";
    settingsSaveLang.saveSettingsText = "Gem";
}
settingsSaveLang.necessaryCookiesText = intaGetNecessaryButtonText(settingsSaveLang.necessaryCookiesText);

function updateSaveButtonText() {
    const FunctionalCheckbox = document.querySelector("#functional");
    const StaticsCheckBox = document.querySelector("#statics");
    const MarketingCheckBox = document.querySelector("#marketing");
    const saveBtn = document.querySelector(".intastellarCookie-settings__btn.--save");

    const vendorChecks = document.querySelectorAll('.intCookieSetting__checkbox');
    const vendorLegitChecks = document.querySelectorAll('.intCookieSetting__checkbox-legit');
    const vendorChecksChecked = vendorChecks.length > 0 && Array.from(vendorChecks).every(function (check) { return check.checked; });
    const vendorLegitChecksChecked = vendorLegitChecks.length > 0 && Array.from(vendorLegitChecks).every(function (check) { return check.checked; });

    if (!saveBtn) return;
    // Labels from the visitor's locale file (all 47 languages); the table above only covers
    // some exact language codes and falls back to Danish for everything else
    const P = window.__intaCmpLocalePayload || {};
    const saveText = P.saveSelectionLabel || settingsSaveLang.saveSettingsText;
    const declineText = P.declineLabel || settingsSaveLang.necessaryCookiesText;
    if (
        (FunctionalCheckbox && FunctionalCheckbox.checked) ||
        (StaticsCheckBox && StaticsCheckBox.checked) ||
        (MarketingCheckBox && MarketingCheckBox.checked) ||
        vendorChecksChecked || vendorLegitChecksChecked
    ) {
        saveBtn.innerText = intaGetTextOverride("saveSettingsButton", saveText);
    } else {
        saveBtn.innerText = intaGetNecessaryButtonText(declineText);
    }
}

onWindowLoad(function () {

    // TCF API locator frame (required for cross-frame communication).
    // Normally already created by the boot stub; only when intaTcfEnabled().
    if (intaTcfEnabled() && !window.frames['__tcfapiLocator']) {
        let tcfApiLocator = document.createElement('iframe');
        tcfApiLocator.style.display = 'none';
        tcfApiLocator.name = '__tcfapiLocator';
        document.body.appendChild(tcfApiLocator);
    }

    (adsbygoogle = window.adsbygoogle || []).pauseAdRequests = 0;
    const temp = location.host.split('.').reverse();
    const domain = encodeURI(temp[1] + '.' + temp[0]);
    const trImage = document.createElement("iframe");
    trImage.name = "intastellar-solutions-sharinglibrary-iframe";
    trImage.style.display = "none";
    trImage.title = "Intastellar Solutions cookie sharing library";
    trImage.src = intastellarCookieBannerRootDomain + "/cookieSharingIframe.html";

    if (intastellarDevMode) {
        trImage.src = "/cookieSharingIframe.html";
    }

    document.body.appendChild(trImage);

    if (document.querySelector("[name=intastellar-solutions-sharinglibrary-iframe]") != null) {
        const intastellariframe = document.querySelector("[name=intastellar-solutions-sharinglibrary-iframe]");
        if (window?.INTA?.settings?.partnerDomain) {
            function sendCookieInformation(event) {
                if (event.origin !== "https://cdn.intastellar.eu") return;
                if (event.data === "ready" && intaConsentsObjectVariable.sharingDomains.length > 0 && intaConsentsObjectVariable.sharingDomains.includes(window.location.host)) {
                    intastellariframe.contentWindow.postMessage(intaConsentsObjectVariable, "https://cdn.intastellar.eu");
                    intastellariframe.contentWindow.postMessage("getConsents", "https://cdn.intastellar.eu");
                }
            }

            window.addEventListener("message", sendCookieInformation);
        }
    }

    gtag('set', {
        'user_id': (getCookie(int_hideCookieBannerName)) ? JSON.parse(decodeIntaConsentsObject(getCookie(int_hideCookieBannerName)?.split(".")[2])).uid : intaConsentsObjectVariable.uid
    });
    /* Setting Google consent default values to denied & granted based on user selection. Via that Google Ads can be shown on Webpage if user gives consents to Advertisment / Marketing cookies */
    /* (intaCookieConsents?.advertisementCookies == "false") ? '"denied"': '"granted"' */

    if (isValidPolicyLink()) {
        document.querySelectorAll(".intaCookieListOverview-vendor").forEach((vendor, i) => {
            if (window?.INTA?.settings.company != "" && window?.INTA?.settings.company != undefined && vendor.innerText == window.location.host) {
                vendor.innerText = window?.INTA?.settings.company;
                /* let msg = document.querySelectorAll(".intastellarCookie-settings__privacyLink")[i].innerText.replace(window.location.host, ""); */
                /* document.querySelectorAll(".intastellarCookie-settings__privacyLink")[i].innerText = window?.INTA?.settings.company; */
            }
        });
        document.querySelectorAll(".intCookie_ConsentLogo").forEach((logo) => {
            logo.src = window?.INTA?.settings.logo;
        });

        window?.INTA?.settings?.partnerDomain?.forEach((domain) => {
            intaConsentsObjectVariable.sharingDomains.push(domain);
        })

        if (window?.INTA?.settings?.partnerDomain) {
            dataLayer.push({
                "linker": {
                    "domains": window?.INTA?.settings?.partnerDomain
                }
            });
        }

        intaApplyCmpVisibilityFromCookie();


        // --- Banner and settings direct references ---
        /* if (!window._intaCookieBanner) {
            // If you create the banner dynamically, do it here and keep the reference
            window._intaCookieBanner = document.createElement('div');
            window._intaCookieBanner.className = 'intastellarCookieBanner';
            document.body.appendChild(window._intaCookieBanner);
        } */
        if (!window._intaCookieSettingsContainer) {
            window._intaCookieSettingsContainer = document.createElement('div');
            window._intaCookieSettingsContainer.className = 'intastellarCookie-settings__container';
            document.body.appendChild(window._intaCookieSettingsContainer);
        }
        const settings = window._intaCookieSettingsContainer;

        if (!window._intaCookieBannerSettings) {
            window._intaCookieBannerSettings = document.createElement('button');
            window._intaCookieBannerSettings.className = 'intastellarCookieBanner__settings';
            //banner.appendChild(window._intaCookieBannerSettings);
        }


        const bannerSettings = window._intaCookieBannerSettings;
        bannerSettings.addEventListener("click", () => {
            const consentBanner = window.IntastellarCookieConsent && window.IntastellarCookieConsent._banner;
            if (consentBanner && !consentBanner.classList.contains("--active")) {
                consentBanner.classList.add("--active");
                if (typeof window._intaBannerShownAt === 'undefined') {
                    window._intaBannerShownAt = Date.now();
                }
                dataLayer.push({ 'event': 'intastellar_consents_widget_visible' });
                settings.classList.remove("intastellarCookie-settings__container--expand");
            }
        });



        // Patch: re-attach listeners after banner/settings are shown
        if (window._intaCookieBannerSettings) {
            window._intaCookieBannerSettings.addEventListener("click", function () {
                setTimeout(attachConsentCheckboxListeners, 100); // Wait for DOM update
            });
        }
        if (window.IntastellarCookieConsent && window.IntastellarCookieConsent._banner) {
            window.IntastellarCookieConsent._banner.addEventListener("transitionend", function () {
                setTimeout(attachConsentCheckboxListeners, 100);
            });
        }


        if (showUsPrivacyOptOut) {
            /* const closeCCPAButton = document.querySelector(".intastellarCCPA__popupClose");

            closeCCPAButton.addEventListener("click", () => {
                document.querySelector(".intastellarCCPApopup").classList.remove("--active");
            }); */
        }

        if (button__acceptAll != null || button__acceptAll != undefined) {
            button__acceptAll.addEventListener("click", function () {

                let cV = 0;
                intaConsentsObjectVariable.consents = {
                    staticsticCookies: "checked",
                    functionalCookies: "checked",
                    advertisementCookies: "checked",
                };
                intaSetCookieConsents(intaConsentsObjectVariable.consents);
                intaConsentsObjectVariable.time = new Date().getTime();
                intaConsentsObjectVariable.time_to_decision = new Date().getTime() - window._intaBannerShownAt;
                intaTcfUpdateConsent('accept_all');
                document.cookie =
                    int_hideCookieBannerName + "=__inta1." + encodeIntaConsentsObject(JSON.stringify(intaConsentsObjectVariable), randomIntFromInterval(20, 34)) + "; expires=" + cookieLifeTime +
                    "; path=/; " +
                    intCookieDomain +
                    "";

                document.cookie =
                    "_vis_opt=" +
                    cV +
                    "; expires=" +
                    new Date(
                        new Date().getTime() + 60 * 60 * 1000 * 24 * 100
                    ).toGMTString() +
                    "; path=/; " +
                    intCookieDomain +
                    "";

                intaPostMessageToSharingIframe(JSON.stringify(intaConsentsObjectVariable));

                document.querySelector("html").classList.toggle("noScroll");
                window._intaCookieConstents.classList.toggle("--active");
                dataLayer.push({ 'event': 'intastellar_consents_widget_visible' });

                gtag('consent', 'update', {
                    'ad_storage': 'granted',
                    'personalization_storage': 'granted',
                    'analytics_storage': 'granted',
                    'functionality_storage': 'granted',
                    'ads_data_redaction': 'granted',
                    'ad_user_data': 'granted',
                    'ad_personalization': 'granted',
                    'url_passthrough': true,
                });
                window.uetq.push('consent', 'update', {
                    'ad_storage': 'granted'
                });
                window.clarity && window.clarity('consentv2', {
                    ad_Storage: "granted",
                    analytics_Storage: "granted"
                });
                dataLayer.push({
                    'event': 'cookie_consent_update',
                    'cookie_consent': intaConsentsObjectVariable.consents,
                    'time_to_decision_ms': intaConsentsObjectVariable.time_to_decision
                });

                window._hsp.push(['setHubSpotCookieConsent', {
                    analytics: true,
                    advertisement: true,
                    functionality: true,
                }]);

                intaShopifySetTrackingConsentSafe(
                    {
                        'analytics': true,
                        'marketing': true,
                        'preferences': true,
                    },
                    () => console.log("Consent captured")
                );

                window["optimizely"].push({
                    "type": "optOut",
                    "isOptOut": false
                });


                updateConsents("all");
                intaCookieConsents.advertisementCookies = true;
                intaCookieConsents.staticsticCookies = true;
                intaCookieConsents.functionalCookies = true;

                // Dispatch TCF event after user action
                dispatchTCFConsentChangedIfAvailable();
                /*window.location.reload();*/
            });
        }

        if (button__acceptAll != null || button__acceptAll != undefined) {
            button__acceptAll.addEventListener("click", function () {

                let cV = 1;
                intaConsentsObjectVariable.consents = {
                    staticsticCookies: "checked",
                    functionalCookies: "checked",
                    advertisementCookies: "checked",
                };
                intaSetCookieConsents(intaConsentsObjectVariable.consents);

                intaCookieConsents.advertisementCookies = true;
                intaCookieConsents.staticsticCookies = true;
                intaCookieConsents.functionalCookies = true;

                intaConsentsObjectVariable.time = new Date().getTime()
                intaConsentsObjectVariable.time_to_decision = new Date().getTime() - window._intaBannerShownAt;
                intaTcfUpdateConsent('accept_all');
                document.cookie =
                    int_hideCookieBannerName + "=__inta1." + encodeIntaConsentsObject(JSON.stringify(intaConsentsObjectVariable), randomIntFromInterval(20, 34)) + "; expires=" + cookieLifeTime +
                    "; path=/; " +
                    intCookieDomain +
                    "";
                document.cookie =
                    "_vis_opt=" +
                    cV +
                    "; expires=" +
                    new Date(
                        new Date().getTime() + 60 * 60 * 1000 * 24 * 100
                    ).toGMTString() +
                    "; path=/; " +
                    intCookieDomain +
                    "";
                let addedNodes = document.getElementsByTagName("script");
                for (let i = 0; i < addedNodes.length; i++) {
                    addedNodes.type = "";
                }
                document.querySelector("html").classList.toggle("noScroll");
                window._intaCookieConstents.classList.toggle("--active");
                dataLayer.push({ 'event': 'intastellar_consents_widget_visible' });
                const intastellarShared = {
                    intaConsentsObjectVariable: intaConsentsObjectVariable,
                    partnerDomain: window?.INTA?.settings.partnerDomain,
                }
                window.addEventListener("message", function (e) {
                    if (e.data != "ready" && e.origin != intastellarCookieBannerRootDomain) return
                    intaPostMessageToSharingIframe(JSON.stringify(intastellarShared));

                })

                gtag('consent', 'update', {
                    'ad_storage': 'granted',
                    'personalization_storage': 'granted',
                    'analytics_storage': 'granted',
                    'functionality_storage': 'granted',
                    'ads_data_redaction': 'granted',
                    'ad_user_data': 'granted',
                    'ad_personalization': 'granted',
                    'url_passthrough': true,
                });
                window.uetq.push('consent', 'update', {
                    'ad_storage': 'granted'
                });
                window._hsp.push(['setHubSpotCookieConsent', {
                    analytics: true,
                    advertisement: true,
                    functionality: true,
                }]);
                window.clarity && window.clarity('consentv2', {
                    ad_Storage: "granted",
                    analytics_Storage: "granted"
                });
                window["optimizely"].push({
                    "type": "optOut",
                    "isOptOut": false
                });

                intaShopifySetTrackingConsentSafe(
                    {
                        'analytics': true,
                        'marketing': true,
                        'preferences': true,
                    },
                    () => console.log("Consent captured")
                );

                dataLayer.push({
                    'event': 'cookie_consent_update',
                    'cookie_consent': intaConsentsObjectVariable.consents,
                    'time_to_decision_ms': intaConsentsObjectVariable.time_to_decision
                });
                updateConsents("all");
                /*window.location.reload();*/
            });
        }

        if (button__acceptAll != null || button__acceptAll != undefined) {
            button__acceptAllNecessary.addEventListener("click", function () {
                intaConsentsObjectVariable.consents = {
                    staticsticCookies: false,
                    functionalCookies: false,
                    advertisementCookies: false,
                };
                intaSetCookieConsents(intaConsentsObjectVariable.consents);
                intaCookieConsents.advertisementCookies = false;
                intaCookieConsents.staticsticCookies = false;
                intaCookieConsents.functionalCookies = false;

                intaConsentsObjectVariable.time = new Date().getTime()
                let cV = 1;
                intaConsentsObjectVariable.time_to_decision = new Date().getTime() - window._intaBannerShownAt;
                intaTcfUpdateConsent('decline_all');
                document.cookie =
                    int_hideCookieBannerName + "=__inta1." + encodeIntaConsentsObject(JSON.stringify(intaConsentsObjectVariable), randomIntFromInterval(20, 34)) + "; expires=" + cookieLifeTime +
                    "; path=/; " +
                    intCookieDomain +
                    "";
                document.cookie =
                    "_vis_opt=" +
                    cV +
                    "; expires=" + cookieLifeTime +
                    "; path=/; " +
                    intCookieDomain +
                    "";

                document.querySelector("html").classList.toggle("noScroll");
                window._intaCookieConstents.classList.toggle("--active");
                dataLayer.push({ 'event': 'intastellar_consents_widget_visible' });
                const intastellarShared = {
                    intaConsentsObjectVariable: intaConsentsObjectVariable,
                    partnerDomain: window?.INTA?.settings.partnerDomain,
                }
                window.addEventListener("message", function (e) {
                    if (e.data != "ready" && e.origin != intastellarCookieBannerRootDomain) return
                    intaPostMessageToSharingIframe(JSON.stringify(intastellarShared));
                })
                gtag('consent', 'update', {
                    'ad_storage': 'denied',
                    'personalization_storage': 'denied',
                    'analytics_storage': 'denied',
                    'functionality_storage': 'denied',
                    'ads_data_redaction': 'denied',
                    'ad_user_data': 'denied',
                    'ad_personalization': 'denied',
                    'url_passthrough': true,
                });
                window.uetq.push('consent', 'update', {
                    'ad_storage': 'denied'
                });
                window._hsp.push(['setHubSpotCookieConsent', {
                    analytics: false,
                    advertisement: false,
                    functionality: false,
                }]);
                window.clarity && window.clarity('consentv2', {
                    ad_Storage: "granted",
                    analytics_Storage: "granted"
                });
                intaShopifySetTrackingConsentSafe(
                    {
                        'analytics': false,
                        'marketing': false,
                        'preferences': false,
                    },
                    () => console.log("Consent captured")
                );
                window["optimizely"].push({
                    "type": "optOut",
                    "isOptOut": true
                });
                intaCookieConsents.advertisementCookies = "false" ;
                intaCookieConsents.functionalCookies = "false" ;
                intaCookieConsents.staticsticCookies = "false" ;
                updateConsents("denied");
                dataLayer.push({
                    'event': 'cookie_consent_update',
                    'cookie_consent': intaConsentsObjectVariable.consents,
                    'time_to_decision_ms': intaConsentsObjectVariable.time_to_decision
                });
                // Dispatch TCF event after user action
                dispatchTCFConsentChangedIfAvailable();
                /*window.location.reload();*/

            });
        }

        if (button__acceptAll != null || button__acceptAll != undefined) {
            const configBtn = document.querySelectorAll(".intastellarCookie-settingsContainer");

            const ness = document.querySelectorAll(".intastellarCookieBanner__accpetNecssery");
            const all = document.querySelectorAll(".intastellarCookieSettings--acceptAll");

            const analyticsBTN = document.querySelector(".analytics");
            const closeSettings = document.querySelector(".intastellarCookie-settings__close");

            configBtn.forEach((configs) => {
                configs.addEventListener("click", function () {
                    let settings = document.querySelector(".intastellarCookie-settings__container");
                    document.querySelector("html").classList.toggle("noScroll");
                    settings.classList.toggle("intastellarCookie-settings__container--expand");
                });
            });
            if (closeSettings) {
                closeSettings.addEventListener("click", function () {
                    let settings = document.querySelector(".intastellarCookie-settings__container");
                    settings.classList.toggle("intastellarCookie-settings__container--expand");
                });
            }
        } else {
            const configBtn = document.querySelectorAll(".intastellarCookie-settingsContainer");
            const config = document.querySelectorAll(".config");

            const ness = document.querySelectorAll(".intastellarCookieBanner__accpetNecssery");
            const all = document.querySelectorAll(".intastellarCookieSettings--acceptAll");
            const changePermission = document.querySelectorAll(".intastellarCookie-settings__btn.--changePermission");
            const closeCCPAButton = document.querySelector(".intastellarCCPA__popupClose");

            const analyticsBTN = document.querySelector(".analytics");
            const closeSettings = document.querySelector(".intastellarCookie-settings__close");
            let settings = document.querySelector(".intastellarCookie-settings__container");
            configBtn.forEach((configs) => {
                configs.addEventListener("click", function () {
                    let settings = window._intaCookieConstents;
                    document.querySelector("html").classList.toggle("noScroll");
                    settings.classList.add("--active");
                    dataLayer.push({ 'event': 'intastellar_consents_widget_visible' });
                });
            });


        }


        window.addEventListener("message", (e) => {
            if (e.data == "ready") {
                intaPostMessageToSharingIframe(JSON.stringify(intaConsentsObjectVariable));
            }
            if (e.data) {
                const sharedCookies = e.data;
                /* console.log(sharedCookies); */
            }
        })

    } else {
        /* checkCookieStatus(); */
        /* Displaying a error message if no valid privacy url is giving */
        const errorMessage = document.createElement("div");
        const errorMessageContent = document.createElement("div");

        errorMessage.className = "intastellarErrorMessage";
        errorMessageContent.className = "intastellarErrorMessage-content";

        errorMessageContent.innerHTML = "Intastellar Solutions SDK: Please add a valid privacy & cookie policy to the banner. Read more at <a href='https://developers.intastellarsolutions.com/cookie-solutions/docs/add-privacy-policy' target='_blank' rel='noopener'>https://developers.intastellarsolutions.com/cookie-solutions/docs/add-privacy-policy</a>";

        errorMessage.appendChild(errorMessageContent);
        /* document.body.appendChild(errorMessage); */

        throw new IntastellarSolutionsSDK("Please add a valid privacy & cookie policy to the banner. Read more at https://developers.intastellarsolutions.com/cookie-solutions/docs/add-privacy-policy")
    }
});

/* --- Helper function to get Meta tags --- */
function getMeta(name) {
    let mtag = document.getElementsByTagName("meta");
    for (let i = 0; i < mtag.length; i++) {
        if (mtag[i].getAttribute('name') === name) {
            return mtag[i].getAttribute("content")
        }
    }
    return ''
}

function invertColor(color) {
    let r, g, b, hsp;

    // Check the format of the color, HEX or RGB?
    if (color.match(/^rgb/)) {

        // If RGB --> store the red, green, blue values in separate variables
        color = color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/);

        r = color[1];
        g = color[2];
        b = color[3];
    }
    else {

        // If hex --> Convert it to RGB: http://gist.github.com/983661
        color = +("0x" + color.slice(1).replace(
            color.length < 5 && /./g, '$&$&'));

        r = color >> 16;
        g = color >> 8 & 255;
        b = color & 255;
    }

    // HSP (Highly Sensitive Poo) equation from http://alienryderflex.com/hsp.html
    hsp = Math.sqrt(
        0.299 * (r * r) +
        0.587 * (g * g) +
        0.114 * (b * b)
    );
    // Using the HSP value, determine whether the color is light or dark
    if (hsp >= 0 && 165 > hsp) {
        return '#fff';
    } else {
        return '#000';
    }
}

function listCookies() {
    let theCookies = document.cookie.split(";");
    let aString = "";
    for (let i = 1; i <= theCookies.length; i++) {
        aString += i + " " + theCookies[i - 1] + "\n";
    }
    return aString;
}

function allStorage() {

    let values = [],
        keys = Object.keys(localStorage),
        i = keys.length;

    while (i--) {
        values.push(getCookie(keys[i]));
    }

    return values;
}

/* Total individual cookies across all vendors in a category's cookie list */
function intaCountCookiesInList(list) {
    if (!Array.isArray(list)) return 0;
    return list.reduce(function (sum, vendor) {
        return sum + (vendor && Array.isArray(vendor.cookies) ? vendor.cookies.length : 0);
    }, 0);
}

/* Updates the "(N)" cookie count badge next to a category heading */
function intaSetCookieCountBadge(cat, count) {
    var badge = document.getElementById('inta-cookie-count-' + cat);
    if (badge) badge.textContent = '(' + count + ')';
}

/* Helper function to list all cookies */
function listAllCookies(cookieList) {
    return cookieList.map((cookie) => {
        const vendor = cookie.vendor;
        if (intastellarCookieLanguage != null && intastellarCookieLanguage === "da" || intastellarCookieLanguage === "da-DK") {
            return `
                <section class="intaCookieListOverview-grid">
                    <section class="intaCookieList-left">
                        <h3 class="intaCookieListOverview-heading">Udbyder</h3>
                        <p class="intaCookieListOverview-vendor">${vendor}</p>
                        <p class="intaCookieListOverview-heading">Privat Politik</p>
                        <p>${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`Privatslivs politik`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Privatslivs politik</a>`}</p>
                        <h4 class="intaCookieList-CookieName">Domæne</h4>
                        ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                                <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                            `
                } else {
                    return `
                                                <p>${cookie}</p>
                                            `;
                }
            }).join(" ")}
                    </section>
                    <section>
                        <h3 class="intaCookieListOverview-heading">Cookies</h3>
                        <section>
                            ${cookie.cookies.map((cookie) => {
                if (cookie.cookie == undefined) return;
                return `
                                    <div class="intaCookieList-cookie">
                                        <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                        <p>${cookie.purpose}</p>
                                    </div>
                                `
            }).join(" ")}
                        </section>
                    </section>
                </section>
                `
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "de-DE" || intastellarCookieLanguage === "de") {
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">Anbieter</h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">Datenschutzerklährung</p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`Datenschutzerklährung`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Datenschutzerklährung</a>`}
                    <h4 class="intaCookieList-CookieName">Domain</h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">Cookies</h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                if (cookie.cookie == undefined) return;
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `
            }).join(" ")}
                    </section>
                </section>
            </section>
            `
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "en" || intastellarCookieLanguage === "en-GB" || intastellarCookieLanguage === "en-US") {
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">Vendor</h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">Privacy policy</p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`Privacy policy`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Privacy policy</a>`}
                    <h4 class="intaCookieList-CookieName">Domains</h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">Cookies</h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                if (cookie.cookie == undefined) return;
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `
            }).join(" ")}
                    </section>
                </section>
            </section>
            `
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "es" || intastellarCookieLanguage === "es-ES") {
            // Spanish
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">Proveedor</h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">Política de privacidad</p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`Política de privacidad`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Política de privacidad</a>`}
                    <h4 class="intaCookieList-CookieName">Dominios</h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">Cookies</h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                if (cookie.cookie == undefined) return;
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `
            }).join(" ")}
                    </section>
                </section>
            </section>
            `
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "sv" || intastellarCookieLanguage === "sv-SE") {
            // Swedish
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">Leverantör</h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">
                        Integritetspolicy
                    </p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`Integritetspolicy`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Integritetspolicy</a>`}
                    <h4 class="intaCookieList-CookieName">Domäner</h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">Cookies</h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                if (cookie.cookie == undefined) return;
                return `
                                        <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>`
            }).join(" ")}
                    </section>
                </section>
            </section>
            `;
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "fr" || intastellarCookieLanguage === "fr-FR") {
            // French
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">
                        Fournisseur
                    </h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">
                        Politique de confidentialité
                    </p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`Politique de confidentialité`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Politique de confidentialité</a>`}
                    <h4 class="intaCookieList-CookieName">
                        Domaines
                    </h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">Cookies</h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                if (cookie.cookie == undefined) return;
                return `
                                        <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>`
            }).join(" ")}
                    </section>
                </section>
            </section>
            `;
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "pr" || intastellarCookieLanguage === "pr-PT") {
            // Portugese
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">
                        Fornecedor
                    </h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">
                        Política de privacidade
                    </p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`Política de privacidade`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Política de privacidade</a>`}
                    <h4 class="intaCookieList-CookieName">
                        Domaines
                    </h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">Cookies</h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                if (cookie.cookie == undefined) return;
                return `
                                        <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>`
            }).join(" ")}
                    </section>
                </section>
            </section>
            `;
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "it" || intastellarCookieLanguage === "it-IT") {
            // Italian
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">
                        Fornitore
                    </h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">
                        Informativa sulla privacy
                    </p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`Informativa sulla privacy`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">
                        Informativa sulla privacy
                        </a>`}
                    <h4 class="intaCookieList-CookieName">
                        Domaines
                    </h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">Cookies</h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                if (cookie.cookie == undefined) return;
                return `
                                        <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>`
            }).join(" ")}
                    </section>
                </section>
            </section>
            `;
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ru" || intastellarCookieLanguage === "ru-RU") {
            // Russian
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">
                        Поставщик
                    </h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">
                        Политика конфиденциальности
                    </p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`Политика конфиденциальности`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Политика конфиденциальности</a>`}
                    <h4 class="intaCookieList-CookieName">
                        Домены
                    </h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">
                        Cookies
                    </h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `
            }).join(" ")}
                    </section>
                </section>
            </section>
            `
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "fi" || intastellarCookieLanguage === "fi-FI") {
            // Finnish
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">
                        Toimittaja
                    </h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">
                        Tietosuojakäytäntö
                    </p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`
                        Tietosuojakäytäntö`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Tietosuojakäytäntö</a>`}
                    <h4 class="intaCookieList-CookieName">
                        Verkkotunnukset
                    </h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">
                        Cookies
                    </h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `
            }).join(" ")}
                    </section>
                </section>
            </section>
            `
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "no" || intastellarCookieLanguage === "no-NO") {
            // Norwegian
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">
                        Leverandør
                    </h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">
                        Personvernerklæring
                    </p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`
                        Personvernerklæring`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Personvernerklæring</a>`}
                    <h4 class="intaCookieList-CookieName">
                        Domener
                    </h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">
                        Cookies
                    </h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `
            }).join(" ")}
                    </section>
                </section>
            </section>
            `
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "nl" || intastellarCookieLanguage === "nl-NL") {
            // dutch
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">
                        Leverancier
                    </h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">
                        Privacybeleid
                    </p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`
                        Privacybeleid`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Privacybeleid</a>`}
                    <h4 class="intaCookieList-CookieName">
                        Domeinen
                    </h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">
                        Cookies
                    </h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `
            }).join(" ")}
                    </section>
                </section>
            </section>
            `
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "pl" || intastellarCookieLanguage === "pl-PL") {
            // polish
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">
                        Dostawca
                    </h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">
                        Polityka prywatności
                    </p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`
                        Polityka prywatności`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Polityka prywatności</a>`}
                    <h4 class="intaCookieList-CookieName">
                        Domeny
                    </h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">
                        Cookies
                    </h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `
            }).join(" ")}
                    </section>
                </section>
            </section>
            `
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "af" || intastellarCookieLanguage === "af-ZA") {
            // Afrikaans
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">
                        Verskaffer
                    </h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">
                        Privaatheidsbeleid
                    </p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`
                        Privaatheidsbeleid`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Privaatheidsbeleid</a>`}
                    <h4 class="intaCookieList-CookieName">
                        Domeine
                    </h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">
                        Cookies
                    </h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `
            }).join(" ")}
                    </section>
                </section>
            </section>
            `;

        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ko" || intastellarCookieLanguage === "ko-KR") {
            // Korean
            return `
            <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">
                        공급자
                    </h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">
                        개인정보 처리방침
                    </p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`
                        개인정보 처리방침`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">개인정보 처리방침</a>`}
                    <h4 class="intaCookieList-CookieName">
                        도메인
                    </h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `;
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">
                        쿠키
                    </h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `;
            }).join(" ")}
                    </section>
                </section>
            </section>
            `;

        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ja" || intastellarCookieLanguage === "ja-JP") {
            // Japanese
            return `
                <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">提供者</h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">プライバシーポリシー</p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`プライバシーポリシー`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">プライバシーポリシー</a>`}
                    <h4 class="intaCookieList-CookieName">ドメイン</h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">クッキー</h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `
            }).join(" ")}
                    </section>
                </section>
            </section>
                `
        } else {
            return `
                <section class="intaCookieListOverview-grid">
                <section class="intaCookieList-left">
                    <h3 class="intaCookieListOverview-heading">Udbyder</h3>
                    <p class="intaCookieListOverview-vendor">${vendor}</p>
                    <p class="intaCookieListOverview-heading">Privat Politik</p>
                    ${(cookie.vendor_privacy === null || cookie.vendor_privacy == undefined) ? generatePolicyUrl(`Privatslivs politik`) : `<a href="${cookie.vendor_privacy}" target="_blank" rel="noopener noreferrer">Privatslivs politik</a>`}
                    <h4 class="intaCookieList-CookieName">Domæne</h4>
                    ${cookie.domains.map((cookie) => {
                if (cookie == undefined) return;
                if (cookie.indexOf("intastellar") > -1 || cookie.indexOf("intastellarconsents") > -1) {
                    return `
                                            <a href="https://${cookie}" target="_blank" rel="noopener">${cookie}</a>
                                        `
                } else {
                    return `
                                            <p>${cookie}</p>
                                        `;
                }
            }).join(" ")}
                </section>
                <section>
                    <h3 class="intaCookieListOverview-heading">Cookies</h3>
                    <section>
                        ${cookie.cookies.map((cookie) => {
                return `
                                <div class="intaCookieList-cookie">
                                    <h4 class="intaCookieList-CookieName">${cookie.cookie}</h4>
                                    <p>${cookie.purpose}</p>
                                </div>
                            `
            }).join(" ")}
                    </section>
                </section>
            </section>
                `
        }
    }).join(" ")
}

function isURL(str) {
    const pattern = new RegExp('^(https?:\\/\\/)?' + // protocol
        '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
        '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
        '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
        '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
        '(\\#[-a-z\\d_]*)?$', 'i'); // fragment locator

    const tmp = document.createElement('a');
    tmp.href = str;

    if (tmp.host !== window.location.host || tmp.host == window.location.host) {
        if (pattern.test(str) && str.indexOf("policy") != -1 ||
            pattern.test(str) && str.indexOf("cookie") != -1 ||
            pattern.test(str) && str.indexOf("privat") != -1 ||
            pattern.test(str) && str.indexOf("privacy") != -1 ||
            pattern.test(str) && str.indexOf("conditions") != -1 ||
            pattern.test(str) && str.indexOf("datenschutz") != -1 ||
            pattern.test(str) && str.indexOf("politica") != -1 ||
            pattern.test(str) && str.indexOf("handelsbetingelser") != -1) {
            return true;
        } else {
            return false;
        }
    } else {
        return false;
    }
}

function isCCPAURL(str) {
    const pattern = new RegExp('^(https?:\\/\\/)?' + // protocol
        '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
        '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
        '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
        '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
        '(\\#[-a-z\\d_]*)?$', 'i'); // fragment locator

    const tmp = document.createElement('a');
    tmp.href = str;

    if (tmp.host !== window.location.host || tmp.host == window.location.host) {
        if (pattern.test(str) && str.indexOf("policy") != -1 ||
            pattern.test(str) && str.indexOf("ccpa") != -1 ||
            pattern.test(str) && str.indexOf("california-consumer-privacy-act") != -1 ||
            pattern.test(str) && str.indexOf("california") != -1 ||
            pattern.test(str) && str.indexOf("privacy-act") != -1 ||
            pattern.test(str) && str.indexOf("california-consumer") != -1) {
            return true;
        } else {
            return false;
        }
    } else {
        return false;
    }
}

/* Helper function to get list of cookies */

function getCookies() {
    let cookies = document.cookie.split(';');
    let ret = '';
    for (let i = 1; i <= cookies.length; i++) {
        ret += i + ' - ' + cookies[i - 1] + "<br>";
    }
    return ret;
}

/* Adding Privacy Policy of Intastellar Solutions, International */

let intastellarSolutionsPrivacyPolicy = "https://www.intastellarsolutions.com/about/legal/privacy/gdpr-cookiebanner/embedded/privacy-policy";
const xhr = new XMLHttpRequest();
xhr.onload = function () {
    intastellarSolutionsPrivacyPolicy = "loading...";
    if (this.status === 200) {
        intastellarSolutionsPrivacyPolicy = this.responseText;
    }
}

xhr.open("GET", "https://www.intastellarsolutions.com/about/legal/privacy/gdpr-cookiebanner/embedded/privacy-policy?lang=" + (window?.INTA?.settings === undefined || window?.INTA?.settings.lang === "auto" || window?.INTA?.settings.lang === "" ? document.querySelector("html").getAttribute("lang") : window?.INTA?.settings.language == "german" ? "de" : window?.INTA?.settings.language == "danish" ? "da" : window?.INTA?.settings.language == "english" ? "en" : document.querySelector("html").getAttribute("lang")) + "&v=" + new Date().getTime());
xhr.send();
setIntastellarPartnerDomain();

function showPrivacy() {

    let paddingTop = "100px";
    if (window.INTA.settings.design === "banner") {
        paddingTop = "56px";
    } else if (window.INTA.settings.design === "bannerV2") {
        paddingTop = "26px";
    }

    document.querySelector(".intLearnMoreBtn").style.display = "none";
    document.querySelector(".intastellarCookieConstents__content").style.scrollPaddingTop = paddingTop;
    const moreContentText = document.querySelector(".intastellar_privacyPolicy");
    moreContentText.style.height = "100%";
    moreContentText.style.background = "#ffff";
    moreContentText.style.color = "#000";
    moreContentText.style.borderBottom = "1px solid #c4c4c4"
    moreContentText.style.textAlign = "left";
    moreContentText.innerHTML = `
                <div style = "padding: 25px;">
                    <button onClick="hidePrivacy()" class="intastellarCookieBannerPrivacy-BackButton">Back</button>
            ${intastellarSolutionsPrivacyPolicy}
        </div>
                `;

    moreContentText.scrollIntoView({
        behavior: "smooth",
        block: "start",
    })
}

function hidePrivacy() {
    document.querySelector(".intLearnMoreBtn").style.display = "block";
    const moreContentText = document.querySelector(".intastellar_privacyPolicy");
    moreContentText.style.height = "0";
}

function checkIfIncluded(file) {
    let links = document.getElementsByTagName("link");
    for (let i = 0; i < links.length; i++) {
        if (links[i].href.substr(-file.length) == file)
            return true;
    }

    let scripts = document.getElementsByTagName("script");
    for (let i = 0; i < scripts.length; i++) {
        if (scripts[i].src.substr(-file.length) == file)
            return true;
    }

    return false;
}

/* - - - Helper functions for Validate policy link - - - */
function isValidCCPALink() {
    if (typeof window?.INTA?.settings.ccpa === "object" && isCCPAURL(window?.INTA?.settings.ccpa.url)) {
        if (window?.INTA?.settings.ccpa.url.length > 0 && typeof window?.INTA?.settings.ccpa.url != "undefined") {
            return true;
        }
    }

    return false;
}

/* - - - Helper functions for Messages */
function generatePolicyUrl(policy_link_text) {
    let url = "";
    /* if (typeof window.INTA.policy_link === 'undefined') {
        throw new IntastellarSolutionsSDK("Policy URL has not been defined.")
        return;
    } */
    if (typeof window.INTA.policy_link === "object") {
        url = "<a href='" + window.INTA.policy_link.url + "' target='" + window.INTA.policy_link.target + "' class='intastellarCookie-settings__privacyLink'>" + policy_link_text + "</a>"
    } else if (typeof window.INTA.policy_link === "string") {
        url = "<a href='" + window.INTA.policy_link + "' class='intastellarCookie-settings__privacyLink'>" + policy_link_text + "</a>";
    }
    return url;
}
function generateCookieButtons(allCookiesText, necessaryCookiesText, cookieSettingsText) {
    let acceptAllText = intaGetTextOverride("acceptAllButton", allCookiesText);
    let necessaryOnlyText = intaGetNecessaryButtonText(necessaryCookiesText);
    let settingsText = intaGetTextOverride("settingsButton", cookieSettingsText);
    return '<button class="intastellarCookie-settings__btn --bg intastellarCookieSettings--acceptAll" onclick="javascript:IntaAcceptAll();">' + acceptAllText + '</button>'
        + '<button class="intastellarCookie-settings__btn intastellarCookieBanner__accpetNecssery" onclick="javascript:IntaSaveNeccessary();">' + necessaryOnlyText + '</button>'
        + '<button class="intastellarCookie-settings__btn intastellarCookieBanner__settings" onclick="javascript:IntaSaveSettings();">' + settingsText + '</button>';
}

function generateCookieSettingsButton(settingsText, allCookiesText) {
    let saveSettingsText = intaGetTextOverride("saveSettingsButton", settingsText);
    let acceptAllText = intaGetTextOverride("acceptAllButton", allCookiesText);
    return '<section class="intSettingsButton"><button class="intastellarCookie-settings__btn intastellarCookieBanner__settings --save" onclick="javascript:IntaSaveSettings();">' + saveSettingsText + '</button>'
        + '<button class="intastellarCookie-settings__btn --noBorderRadius --bg intastellarCookieSettings--acceptAll" onclick="javascript:IntaAcceptAll();">' + acceptAllText + '</button></section>'
        ;
}
/* - - - Helper function for ccpa URL generator */
function createCCPAPolicyLink(link) {
    let url = "";
    url = "<a href='" + link + "' class='intastellarCookie-settings__privacyLink'>Read more about our ccpa</a>";
    return url;
}
/* - - - Helper functions for Validate policy link - - - */
function isValidPolicyLink() {
    if (typeof window.INTA.policy_link === 'string' && isURL(window.INTA.policy_link)) {
        if (window.INTA.policy_link.length > 0) {
            return true;
        }
    }

    if (typeof window.INTA.policy_link === "object" && isURL(window.INTA.policy_link.url)) {
        if (window.INTA.policy_link.url.length > 0 && typeof window.INTA.policy_link.url != "undefined") {
            return true;
        }
    }

    return false;
}

/* - - - Cookie Banner API: lazy-load vendor/cookie data when details panel opens - - - */
var _intaCookieBannerApiLoaded = false;

function intaFetchCookieBannerData() {
    if (_intaCookieBannerApiLoaded) return;
    _intaCookieBannerApiLoaded = true;

    if (window.intaFoundCookieList?.categories) return;

    var domain = location.hostname;
    var apiUrl = 'https://www.intastellarconsents.com/api/cookie-banner.js?domain=' + encodeURIComponent(domain);

    fetch(apiUrl)
        .then(function (res) {


            console.log(res.status);
            if (!res.ok) throw new Error('API returned ' + res.status);
            return res.json();
        })
        .then(function (data) {
            var isEmpty = !data
                || (Array.isArray(data) && data.length === 0)
                || (typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length === 0);
            if (isEmpty) {
                intaTriggerCookieBannerScan(domain);
            } else {
                intaApplyCookieBannerApiData(data);
            }
        })
        .catch(function () {
            intaRenderFallbackCookieLists();
        });
}

function intaTriggerCookieBannerScan(domain) {
    ['functional', 'statistics', 'marketing'].forEach(function (cat) {
        var el = document.getElementById('inta-cookie-list-' + cat);
        if (el) el.innerHTML = '<p style="padding:8px;font-size:13px;color:#555;">Scanning website for cookies…</p>';
    });

    fetch('https://www.intastellarconsents.com/api/cookie-banner-scan?domain=' + encodeURIComponent(domain))
        .then(function (res) {
            if (!res.ok) throw new Error('Scan API returned ' + res.status);
            return res.json();
        })
        .then(function (data) {
            if (data && ((Array.isArray(data) && data.length) || (!Array.isArray(data) && Object.keys(data).length))) {
                intaApplyCookieBannerApiData(data);
            } else {
                intaRenderFallbackCookieLists();
            }
        })
        .catch(function () {
            intaRenderFallbackCookieLists();
        });
}

/* Maps the live cookie-banner-scan API's category keys onto our internal category
   keys ("analytics" -> "statistics"). */
var INTA_API_CATEGORY_TO_INTERNAL = { necessary: 'necessary', functional: 'functional', analytics: 'statistics', statistics: 'statistics', marketing: 'marketing', security: 'security', unclassified: 'unclassified' };

/* Categories with no consent toggle that only appear in the details view when the
   API actually found cookies for them; hidden by default (see cb-locale-loader.dev.js). */
var INTA_OPTIONAL_DETAIL_CATEGORIES = ['security', 'unclassified'];

function intaToggleCookieCategorySection(cat, hasItems) {
    if (INTA_OPTIONAL_DETAIL_CATEGORIES.indexOf(cat) === -1) return;
    var section = document.getElementById('inta-cookie-section-' + cat);
    if (section) section.style.display = hasItems ? '' : 'none';
}

function intaApplyCookieBannerApiData(data) {
    var categories = { necessary: [], functional: [], statistics: [], marketing: [], security: [], unclassified: [] };
    var counts = { necessary: null, functional: null, statistics: null, marketing: null, security: null, unclassified: null };

    var apiCategories = data && typeof data === 'object' && !Array.isArray(data) ? data.categories : null;
    if (apiCategories && typeof apiCategories === 'object') {
        /* Real API shape: { categories: { necessary|functional|analytics|marketing|security: { count, cookies, vendors } } }
           `count` is server-computed — use it directly instead of re-deriving it from the vendor list. */
        Object.keys(apiCategories).forEach(function (apiCat) {
            var internalCat = INTA_API_CATEGORY_TO_INTERNAL[apiCat];
            if (!internalCat) return;
            var entry = apiCategories[apiCat] || {};
            var vendors = Array.isArray(entry.vendors) ? entry.vendors : [];
            categories[internalCat] = vendors;
            counts[internalCat] = (typeof entry.count === 'number') ? entry.count : intaCountCookiesInList(vendors);
        });
    } else if (Array.isArray(data)) {
        data.forEach(function (vendor) {
            var cat = String(vendor.type || vendor.category || 'marketing').toLowerCase();
            if (categories[cat]) categories[cat].push(vendor);
            else categories.marketing.push(vendor);
        });
    } else if (data) {
        if (Array.isArray(data.functional))  categories.functional  = data.functional;
        if (Array.isArray(data.statistics))  categories.statistics  = data.statistics;
        if (Array.isArray(data.marketing))   categories.marketing   = data.marketing;
        // tolerate alternate key names from the API
        if (Array.isArray(data.statistic))   categories.statistics  = data.statistic;
        if (Array.isArray(data.analytics))   categories.statistics  = data.analytics;
        if (Array.isArray(data.advertising)) categories.marketing   = data.advertising;
    }

    Object.keys(categories).forEach(function (cat) {
        var el = document.getElementById('inta-cookie-list-' + cat);
        var list = categories[cat];
        var count = (counts[cat] !== null) ? counts[cat] : intaCountCookiesInList(list);
        intaSetCookieCountBadge(cat, count);
        intaToggleCookieCategorySection(cat, list.length > 0);
        if (!el) return;
        /* listAllCookies() still expects the older vendor.domains/vendor.cookies[].cookie shape
           and can throw on the live API's vendor.hosts/vendor.cookies[].name shape — isolate that
           so one category's list-rendering failure can't take down the count badge for the rest. */
        try {
            el.innerHTML = list.length ? listAllCookies(list) : '';
        } catch (e) {
            if (typeof intastellarDevMode !== "undefined" && intastellarDevMode) {
                console.error('[intaApplyCookieBannerApiData] listAllCookies failed for "' + cat + '":', e);
            }
        }
    });
}

function intaRenderFallbackCookieLists() {
    var map = {
        functional: (typeof inta_functionalCookieList !== 'undefined') ? inta_functionalCookieList : [],
        statistics: (typeof inta_statisticCookieList !== 'undefined') ? inta_statisticCookieList : [],
        marketing:  (typeof inta_marketingCookieList  !== 'undefined') ? inta_marketingCookieList  : []
    };
    Object.keys(map).forEach(function (cat) {
        var el = document.getElementById('inta-cookie-list-' + cat);
        intaSetCookieCountBadge(cat, intaCountCookiesInList(map[cat]));
        if (el) el.innerHTML = listAllCookies(map[cat]);
    });
}

/* - - - Helper function to learn more - - - */
/**
 * premium renders the categories panel as its own popout card, and premium.css only
 * shows it while the footer carries "view" (premium.js used to toggle the footer
 * instead of .intReadMore). Mirror .intReadMore's state onto it.
 */
function intaSyncPremiumDetailsPanel() {
    if (!window.INTA || !window.INTA.settings || window.INTA.settings.design !== "premium") {
        return;
    }
    let footer = document.querySelector(".intastellarCookieConstents__content-footer");
    let readMore = document.querySelector(".intReadMore");
    if (footer) {
        footer.classList.toggle("view", !!(readMore && readMore.classList.contains("view")));
    }
}

function learnMore(e) {
    /* if(document.querySelector(".intastellar_privacyPolicy").style.height === "100%") {
        document.querySelector(".intastellar_privacyPolicy").height = "0";
    } */

    let paddingTop = "140px";
    if (window.INTA.settings.design === "banner") {
        paddingTop = "56px";
    } else if (window.INTA.settings.design === "bannerV2") {
        paddingTop = "16px";
    }


    document.querySelector(".intReadMore").classList.toggle("view");
    intaSyncPremiumDetailsPanel();
    // TCF sites: purposes + vendors live on the "Ads settings" tab (nova has no separate
    // "Vendor list" button, so this is also how its vendor list is reached).
    intaTcfSyncTabs();
    document.querySelector(".intastellarCookieConstents__content").style.scrollPaddingTop = paddingTop;

    if (document.querySelector(".intReadMore").classList.contains("view")) {
        intaFetchCookieBannerData();
        if (intastellarCookieLanguage == "da-DK" || intastellarCookieLanguage == "da" || intastellarCookieLanguage == "dk") {
            e.innerHTML = "Skjul detaljer";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "en" || intastellarCookieLanguage === "en-GB" || intastellarCookieLanguage === "en-US") {
            e.innerHTML = "Hide details";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "de" || intastellarCookieLanguage === "de-DE") {
            e.innerHTML = "Details ausblenden";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "es" || intastellarCookieLanguage === "es-ES") {
            e.innerHTML = "Ocultar detalles";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "fr" || intastellarCookieLanguage === "fr-FR") {
            e.innerHTML = "Masquer les détails";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "it" || intastellarCookieLanguage === "it-IT") {
            e.innerHTML = "Nascondi dettagli";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "nl" || intastellarCookieLanguage === "nl-NL") {
            e.innerHTML = "Verberg details";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "pl" || intastellarCookieLanguage === "pl-PL") {
            e.innerHTML = "Ukryj szczegóły";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "pt" || intastellarCookieLanguage === "pt-PT") {
            e.innerHTML = "Ocultar detalhes";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ru" || intastellarCookieLanguage === "ru-RU") {
            e.innerHTML = "Скрыть детали";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "sv" || intastellarCookieLanguage === "sv-SE") {
            e.innerHTML = "Dölj detaljer";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "af" || intastellarCookieLanguage === "af-ZA") {
            e.innerHTML = "Versteek besonderhede";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ko" || intastellarCookieLanguage === "ko-KR") {
            e.innerHTML = "세부정보 숨기기";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "th" || intastellarCookieLanguage === "th-TH") {
            e.innerHTML = "ซ่อนรายละเอียด";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "fi" || intastellarCookieLanguage === "fi-FI") {
            e.innerHTML = "Piilota yksityiskohdat";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "no" || intastellarCookieLanguage === "no-NO") {
            e.innerHTML = "Skjul detaljer";
        }

        // "nova" and "premium" show the category toggles above .intReadMore in their own
        // panel — jumping .intReadMore to the top would scroll the toggles out of view, and
        // with them the visitor's choice. Open those panels at the top instead.
        let design = window.INTA.settings.design;
        if (design === "nova" || design === "premium") {
            let panel = document.querySelector(".intastellarCookieConstents__content-footer");
            if (panel) panel.scrollTop = 0;
        } else {
            // Start at the category toggles (the choice), with the Cookies | Ads settings tabs
            // right below them on TCF sites; intaScrollIntoViewSettled also clears bars pinned
            // over them (the buttons on mobile).
            intaScrollIntoViewSettled(document.querySelector(".intCookieSetting__form")
                || document.querySelector(".inta-tcf-tabs:not([hidden])")
                || document.querySelector(".intReadMore"));
        }
    } else {
        if (intastellarCookieLanguage == "da-DK" || intastellarCookieLanguage == "da" || intastellarCookieLanguage == "dk") {
            e.innerHTML = "Vis detaljer";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "en" || intastellarCookieLanguage === "en-GB" || intastellarCookieLanguage === "en-US") {
            e.innerHTML = "Show details";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "de" || intastellarCookieLanguage === "de-DE") {
            e.innerHTML = "Details einblenden";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "es" || intastellarCookieLanguage === "es-ES") {
            e.innerHTML = "Mostrar detalles";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "fr" || intastellarCookieLanguage === "fr-FR") {
            e.innerHTML = "Afficher les détails";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "it" || intastellarCookieLanguage === "it-IT") {
            e.innerHTML = "Mostra dettagli";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "nl" || intastellarCookieLanguage === "nl-NL") {
            e.innerHTML = "Toon details";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "pl" || intastellarCookieLanguage === "pl-PL") {
            e.innerHTML = "Pokaż szczegóły";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "pt" || intastellarCookieLanguage === "pt-PT") {
            e.innerHTML = "Mostrar detalhes";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ru" || intastellarCookieLanguage === "ru-RU") {
            e.innerHTML = "Показать детали";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "sv" || intastellarCookieLanguage === "sv-SE") {
            e.innerHTML = "Visa detaljer";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "af" || intastellarCookieLanguage === "af-ZA") {
            e.innerHTML = "Wys besonderhede";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "ko" || intastellarCookieLanguage === "ko-KR") {
            e.innerHTML = "세부정보 표시";
        } else if (intastellarCookieLanguage != null && intastellarCookieLanguage === "th" || intastellarCookieLanguage === "th-TH") {
            e.innerHTML = "แสดงรายละเอียด";
        }

        document.querySelector(".intastellarCookieConstents__contentC").scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    }
}

/* - - - Helper function for saving settings - - - */

/* - - - END - - - */
/*
 * Block or allow a page script by type, leaving non-JavaScript scripts (JSON-LD, templates)
 * alone: a JSON-LD block that mentions facebook.com used to become text/blocked here, and
 * processExistingScripts then ran it as JavaScript ("Unexpected token ':'"). Uses uc.js's
 * intaSetScriptType, which also restores the original type (module) on release.
 */
function intaCbSetScriptType(script, type) {
    if (typeof intaSetScriptType === "function") return intaSetScriptType(script, type);
    let t = (script.getAttribute("type") || "").trim().toLowerCase();
    if (t && t !== "text/blocked" && t !== "module" && !/(java|ecma|j|live)script/.test(t)) return;
    if (type === "text/blocked" ? t === "text/blocked" : t !== "text/blocked") return;
    if (type === "text/blocked") { script.setAttribute("data-inta-type", script.getAttribute("type") || ""); script.type = type; }
    else { let o = script.getAttribute("data-inta-type"); if (o) script.setAttribute("type", o); else script.removeAttribute("type"); }
}

function updateConsents(consent, type = null) {

    window.allScripts.map((script) => {
        if (script.type == "marketing") {
            script.scripts.forEach((src) => {
                document.querySelectorAll("script").forEach((script) => {

                    if (new RegExp(src, "ig").test(script.src) || script.innerText.indexOf(src) > -1) {
                        intaCbSetScriptType(script, "text/javascript");
                    }
                })
            })
        }
    })

    let googleAdsScript = document.querySelector("script[src*='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js']")?.src;
    googleAdsScript = googleAdsScript?.split("client=")[1]?.split("&")[0];
    if (consent == "all") {
        let staticCookies = [...inta_statisticCookieList.map((cookie) => cookie.cookies.map((c) => (c.cookie != undefined) ? c.cookie : ""))].flat(1)
        let marketingCookie = [...inta_marketingCookieList.map((cookie) => cookie.cookies.map((c) => (c.cookie != undefined) ? c.cookie : ""))].flat(1)
        let functionalCookies = [...inta_functionalCookieList.map((cookie) => cookie.cookies.map((c) => (c.cookie != undefined) ? c.cookie : ""))].flat(1)
        int__cookiesToKeep.push.apply(int__cookiesToKeep, staticCookies);
        int__cookiesToKeep.push.apply(int__cookiesToKeep, marketingCookie);
        int__cookiesToKeep.push.apply(int__cookiesToKeep, functionalCookies);
        deleteAllCookies();
        // Release what was blocked (scripts, embeds) now. This returned before any of that, so
        // after Accept all the embeds stayed placeholders until the next page load.
        if (typeof processExistingScripts === "function") {
            processExistingScripts();
        }

        return;
    }

    /*  if (consent == "all" || type.length > 0 && type.includes("advertisementCookies")) {
         (adsbygoogle = window.adsbygoogle || []).pauseAdRequests = 0;
         (adsbygoogle = window.adsbygoogle || []).requestNonPersonalizedAds = 0;
         (adsbygoogle = window.adsbygoogle || []).push({});
     } else {
         (adsbygoogle = window.adsbygoogle || []).pauseAdRequests = 1;
         (adsbygoogle = window.adsbygoogle || []).requestNonPersonalizedAds = 1;
     } */

    if (type != null && type.length > 0) {
        type.forEach((t) => {

            if (t == "staticsticCookies") {
                let staticCookies = [...inta_statisticCookieList.map((cookie) => cookie.cookies.map((c) => (c.cookie != undefined) ? c.cookie : ""))].flat(1)
                const index = int__cookiesToKeep.indexOf(staticCookies);
                if (index == -1) { // only splice array when item is found
                    int__cookiesToKeep.push.apply(int__cookiesToKeep, staticCookies);
                }
                deleteAllCookies();
            } else if (t == "advertisementCookies") {
                let marketingCookie = [...inta_marketingCookieList.map((cookie) => cookie.cookies.map((c) => (c.cookie != undefined) ? c.cookie : ""))].flat(1)
                const index = int__cookiesToKeep.indexOf(marketingCookie);
                if (index == -1) { // only splice array when item is found
                    int__cookiesToKeep.push.apply(int__cookiesToKeep, marketingCookie);
                }
                deleteAllCookies();
            } else if (t == "functionalCookies") {
                let functionalCookies = [...inta_functionalCookieList.map((cookie) => cookie.cookies.map((c) => (c.cookie != undefined) ? c.cookie : ""))].flat(1)
                const index = int__cookiesToKeep.indexOf(functionalCookies);
                if (index == -1) {
                    int__cookiesToKeep.push.apply(int__cookiesToKeep, functionalCookies);
                }
                deleteAllCookies();
            }
        })
    }

    if (intaCookieConsents?.staticsticCookies === "checked") {
        window["optimizely"].push({
            "type": "optOut",
            "isOptOut": false
        });
        let newArray = [...inta_statisticCookieList.map((cookie) => cookie.cookies.map((c) => (c.cookie != undefined) ? c.cookie : ""))].flat(1)
        int__cookiesToKeep.push.apply(int__cookiesToKeep, newArray);
        _paq.push(['setConsentGiven']);
        deleteAllCookies();

        window.allScripts.map((script) => {
            if (script.type == "statics") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {
                        if (new RegExp(src, "ig").test(script.src) || script.innerText.indexOf(src) > -1) {
                            intaCbSetScriptType(script, "text/javascript");
                        }
                    })
                })
            }
        })
    } else {
        window["optimizely"].push({
            "type": "optOut",
            "isOptOut": true
        });
        _paq.push(['forgetConsentGiven']);
        window.allScripts.map((script) => {
            if (script.type == "statics") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {
                        if (new RegExp(src, "ig").test(script.src) || script.innerText.indexOf(src) > -1) {
                            intaCbSetScriptType(script, "text/blocked");
                        }
                    })
                })
            }
        })
    }

    if (intaCookieConsents?.functionalCookies === "checked") {
        // Placeholders whose button grants functional cookies (older ones without a type: inta-consents)
        const intaBlockItemsContainer = [...document.querySelectorAll("inta-consents-iframe[data-src], inta-consents[data-src]")].filter((c) =>
            (c.querySelector(".--changePermission")?.dataset?.type || (c.tagName === "INTA-CONSENTS-IFRAME" ? "intMarketingCookies" : "intFunctionalCookies")) === "intFunctionalCookies");

        window.allScripts.map((script) => {
            if (script.type == "functional") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {

                        if (new RegExp(src, "ig").test(script.src) || script.innerText.indexOf(src) > -1) {
                            intaCbSetScriptType(script, "text/javascript");
                        }
                    })
                })
            }
        })

        let newArray = [...inta_functionalCookieList.map((cookie) => cookie.cookies.map((c) => (c.cookie != undefined) ? c.cookie : ""))].flat(1)
        int__cookiesToKeep.push.apply(int__cookiesToKeep, newArray);
        deleteAllCookies();

        intaBlockItemsContainer.forEach((container) => {
            const newIframe = document.createElement("iframe");
            newIframe.border = "0";
            newIframe.frameBorder = "0";

            // The embed's own size, style, title and allow list, saved when uc.js blocked it
            const restored = typeof intaRestoreBlockedEmbedAttrs === "function" && intaRestoreBlockedEmbedAttrs(newIframe, container);
            if (container.getAttribute("data-class")) {
                newIframe.setAttribute("class", container.getAttribute("data-class"))
            } else if (!restored) {
                newIframe.width = "560";
                newIframe.height = "315";
            }

            if (container.getAttribute("data-src") !== "undefined") {
                newIframe.src = container.getAttribute("data-src");
                container.parentElement.replaceChild(newIframe, container);
            }
        })
    } else {
        window.allScripts.map((script) => {
            if (script.type == "functional") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {

                        if (new RegExp(src, "ig").test(script.src) || script.innerText.indexOf(src) > -1) {
                            intaCbSetScriptType(script, "text/blocked");
                        }
                    })
                })
            }
        })
    }

    // A US sale/sharing opt-out (GPC or "Do not sell", see intaUsSaleOptedOut in uc.js) keeps
    // marketing blocked even after Accept all.
    const intaSaleOptedOut = typeof intaUsSaleOptedOut === "function" && intaUsSaleOptedOut();
    if (intaCookieConsents?.advertisementCookies === "checked" && !intaSaleOptedOut) {
        // Placeholders whose button grants marketing (older ones without a type: the iframe element)
        const intaBlockItemsContainer = [...document.querySelectorAll("inta-consents-iframe[data-src], inta-consents[data-src]")].filter((c) =>
            (c.querySelector(".--changePermission")?.dataset?.type || (c.tagName === "INTA-CONSENTS-IFRAME" ? "intMarketingCookies" : "intFunctionalCookies")) === "intMarketingCookies");
        const marketingScriptTags = document.querySelectorAll("script[data-marketing]");
        let newArray = [...inta_marketingCookieList.map((cookie) => cookie.cookies.map((c) => (c.cookie != undefined) ? c.cookie : ""))].flat(1)
        int__cookiesToKeep.push.apply(int__cookiesToKeep, newArray);
        deleteAllCookies();
        if (typeof window.fbq === "function") {
            window.fbq('consent', 'grant');
        }

        window.allScripts.map((script) => {
            if (script.type == "marketing") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {

                        if (new RegExp(src, "ig").test(script.src) || script.innerText.indexOf(src) > -1) {
                            intaCbSetScriptType(script, "text/javascript");
                        }
                    })
                })
            }
        })

        intaBlockItemsContainer.forEach((container) => {
            const newIframe = document.createElement("iframe");
            newIframe.border = "0";
            newIframe.frameBorder = "0";
            const posterImg = container?.querySelector("inta-consents-bg")?.getAttribute("inta-bg-img");
            if (posterImg) newIframe.setAttribute("inta-yt-placeholder-img", posterImg);

            if (container.getAttribute("data-src").indexOf("youtube") > -1 || container.getAttribute("data-src").indexOf("youtu.be") > -1) {
                newIframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
                newIframe.title = "YouTube video player";
            }

            // The embed's own size, style, title and allow list, saved when uc.js blocked it
            const restored = typeof intaRestoreBlockedEmbedAttrs === "function" && intaRestoreBlockedEmbedAttrs(newIframe, container);
            if (container.getAttribute("data-class")) {
                newIframe.setAttribute("class", container.getAttribute("data-class"))
            } else if (!restored) {
                newIframe.width = "560";
                newIframe.height = "315";
            }

            newIframe.src = container.getAttribute("data-src");
            container.parentElement.replaceChild(newIframe, container);
        })
    } else {
        window.allScripts.map((script) => {
            if (script.type == "marketing") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {

                        if (new RegExp(src, "ig").test(script.src) || script.innerText.indexOf(src) > -1) {
                            intaCbSetScriptType(script, "text/blocked");
                        }
                    })
                })
            }
        })
    }
}

function saveINTCookieSettings(consent, type = null) {
    recordTimeToDecision(type || 'save_settings');
    const FunctionalCheckbox = document.querySelector("#functional");
    const StaticsCheckBox = document.querySelector("#statics");
    const MarketingCheckBox = document.querySelector("#marketing");

    window._hsp.push(['setHubSpotCookieConsent', {
        analytics: StaticsCheckBox?.checked,
        advertisement: MarketingCheckBox?.checked,
        functionality: FunctionalCheckbox?.checked,
    }]);

    if (MarketingCheckBox?.checked) {
        gtag('consent', 'update', {
            'ad_storage': 'granted',
            'ad_user_data': 'granted',
            'ad_personalization': 'granted',
            'url_passthrough': true,
        });
        window.uetq.push('consent', 'update', {
            'ad_storage': 'granted'
        });
        window.clarity && window.clarity('consentv2', {
            ad_Storage: "granted",
            analytics_Storage: "denied"
        });
        window._hsp.push(['doNotTrack', false]);

        /* window.allScripts.map((script) => {
            if (script.type == "marketing") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {
                        if (window.notRequired.test(script.src) || window.notRequired.test(script.innerText)) {

                            intaCbSetScriptType(script, "text/javascript");

                        }
                    })
                })
            }
        }) */
    } else {
        window._hsp.push(['doNotTrack']);
        window._hsp.push(['revokeCookieConsent']);
        gtag('consent', 'update', {
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied',
            'url_passthrough': true
        });
        window.uetq.push('consent', 'update', {
            'ad_storage': 'denied'
        });
        window.clarity && window.clarity('consent', false);

        /* window.allScripts.map((script) => {
            if (script.type == "marketing") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {
                        if (window.notRequired.test(script.src) || window.notRequired.test(script.innerText)) {

                            intaCbSetScriptType(script, "text/blocked");

                        }
                    })
                })
            }
        }) */
    }

    if (FunctionalCheckbox?.checked) {
        gtag('consent', 'update', {
            'functionality_storage': 'granted',
            'url_passthrough': true,
        })

        window.clarity && window.clarity('consent', false);

        window._hsp.push(['doNotTrack', false]);

        /* window.allScripts.map((script) => {
            if (script.type == "functional") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {
                        if (window.notRequired.test(script.src) || window.notRequired.test(script.innerText)) {

                            intaCbSetScriptType(script, "text/javascript");

                        }
                    })
                })
            }
        }) */
    } else {
        window._hsp.push(['doNotTrack']);
        window._hsp.push(['revokeCookieConsent']);
        window.clarity && window.clarity('consent', false);
        gtag('consent', 'update', {
            'functionality_storage': 'denied',
        })

        /* window.allScripts.map((script) => {
            if (script.type == "functional") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {
                        if (window.notRequired.test(script.src) || window.notRequired.test(script.innerText)) {

                            intaCbSetScriptType(script, "text/blocked");

                        }
                    })
                })
            }
        }) */
    }

    if (StaticsCheckBox?.checked) {
        window["optimizely"].push({
            "type": "optOut",
            "isOptOut": false
        });
        gtag('consent', 'update', {
            'analytics_storage': 'granted',
            'url_passthrough': true,
        })
        window._hsp.push(['doNotTrack', false]);
        window.clarity && window.clarity('consentv2', {
            ad_Storage: "denied",
            analytics_Storage: "granted"
        });
        /* window.allScripts.map((script) => {
            if (script.type == "statics") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {
                        if (window.notRequired.test(script.src) || window.notRequired.test(script.innerText)) {

                            intaCbSetScriptType(script, "text/javascript");

                        }
                    })
                })
            }
        }) */
    } else {
        window["optimizely"].push({
            "type": "optOut",
            "isOptOut": true
        });
        window._hsp.push(['doNotTrack']);
        window._hsp.push(['revokeCookieConsent']);
        gtag('consent', 'update', {
            'analytics_storage': 'denied',
            'url_passthrough': true,
        })

        window.clarity && window.clarity('consent', false);
        /* window.allScripts.map((script) => {
            if (script.type == "statics") {
                script.scripts.forEach((src) => {
                    document.querySelectorAll("script").forEach((script) => {
                        if (window.notRequired.test(script.src) || window.notRequired.test(script.innerText) > -1) {
                            intaCbSetScriptType(script, "text/blocked");
                        }
                    })
                })
            }
        }) */
    }

    intaConsentsObjectVariable.consents = {
        staticsticCookies: (StaticsCheckBox?.checked) ? "checked" : false,
        functionalCookies: (FunctionalCheckbox?.checked) ? "checked" : false,
        advertisementCookies: (MarketingCheckBox?.checked) ? "checked" : false,
    };
    intaSetCookieConsents(intaConsentsObjectVariable.consents);
    /* One full-matrix Shopify sync (per-category calls removed — they caused multiple consent log entries). */
    intaCbShopifySyncFromBannerCheckboxes();
    dataLayer.push({
        'event': 'cookie_consent_update',
        'cookie_consent': intaConsentsObjectVariable.consents,
        'time_to_decision_ms': intaConsentsObjectVariable.time_to_decision
    });
    intaConsentsObjectVariable.time = new Date().getTime()

    intaTcfUpdateConsent('save_settings');
    document.cookie = int_hideCookieBannerName + "=__inta1." + encodeIntaConsentsObject(JSON.stringify(intaConsentsObjectVariable), randomIntFromInterval(20, 34)) + "; expires=" + cookieLifeTime +
        "; path=/; " +
        intCookieDomain +
        "";
    intaApplyCmpVisibilityFromCookie();
    /*window.location.reload();*/
    updateConsents(consent, type);
    setTimeout(() => {
        restartObserver();
    }, 1000);
    if (document.querySelector("[name=intastellar-solutions-sharinglibrary-iframe]") != null) {
        document.querySelector("[name=intastellar-solutions-sharinglibrary-iframe]").contentWindow
            .postMessage(JSON.stringify(intaConsentsObjectVariable), "*");
    }
    dispatchTCFConsentChangedIfAvailable(true);
}