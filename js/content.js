/* ============================================================
   CONTENT FILE — change prices, show times and the poster here.
   Nothing else needs to be touched for a routine update.

   IMPORTANT: every value marked SAMPLE is a placeholder, not a
   confirmed fact. Replace it with the real value from the market,
   then set the matching "sample" switch to false.
   ============================================================ */
window.PFM = {

  /* ---- Opening hours (from the current official site; to be confirmed) ---- */
  hours: { open: "09:00", close: "19:00", lastTicket: "18:30" },

  /* ---- Contact (phone and email from the current official site) ---- */
  contact: {
    phone: "+66 88 444 7777",
    email: "pfm4.reservation@gmail.com",
    facebook: "https://www.facebook.com/pattayafloatingmarket.pfm4/",
    instagram: "",   // not supplied yet
    youtube: "",     // not supplied yet
    line: "@PTY-FLOATINGMARKET",        // LINE ID, e.g. "@pattayafloatingmarket" — not supplied yet
    whatsapp: "",    // digits only, e.g. "66884447777" — not supplied yet
    address: "451/304 Moo 12, Sukhumvit Rd, Nong Prue, Bang Lamung, Chonburi 20150",
    map: "https://www.google.com/maps/search/?api=1&query=Pattaya+Floating+Market",
    mapChina: "https://uri.amap.com/search?keyword=%E8%8A%AD%E6%8F%90%E9%9B%85%E5%9B%9B%E6%96%B9%E6%B0%B4%E4%B8%8A%E5%B8%82%E5%9C%BA&callnative=1"   // Amap (高德地图): used on the Chinese site, because Google Maps is blocked in mainland China
  },

  /* ---- Tickets ---- */
  pricesAreSample: true,            // SAMPLE: set to false once the prices below are the real ones
  tickets: [
    { id: "adult", price: 200 },    // SAMPLE price (THB)
    { id: "child", price: 100 }     // SAMPLE price (THB)
  ],
  addons: [                         // charged per person
    { id: "boat",    price: 150, photo: "images/pfm/rowing-boat.jpg" },   // SAMPLE price (THB)
    { id: "costume", price: 400, photo: "images/pfm/thai-costume.jpg" }   // SAMPLE price (THB)
  ],

  /* ---- Shows and round times ----
     These are the market's OWN times, copied on 2026-12-15 from the "Map + Show Schedule" poster in the family's
     Google Drive. They replace the times from travel websites. The date of that poster is not known, so the site
     still says "to be confirmed" until the family says the poster is current. Times are start times. */
  scheduleIsSample: false,          // confirmed current by the owner on 2026-12-15
  shows: [
    { id: "seabox",   photo: "images/pfm/sea-boxing.jpg",        times: ["10:00", "12:00", "13:30", "15:50", "17:10"] },
    { id: "theater",  photo: "images/pfm/ruen-siam-theater.jpg", times: ["10:30", "11:30", "13:30", "14:25", "15:20", "16:15", "17:10", "18:30"] },
    { id: "boatshow", photo: "images/pfm/boat-performance.jpg",    times: ["11:00", "16:30"] },
    { id: "band",     photo: "",                                 times: ["12:30", "14:00", "15:00"] }
  ],

  /* ---- Activities page ----
     From the same public listings; the market must confirm the list, the details and every price.
     price: a number shows that price (with the sample badge while pricesAreSample is true);
            null shows "Price to be confirmed".
     photo: put a picture in /images and write its path; empty shows a plain tile with the market's logo. */
  activities: [
    { id: "boat",    photo: "images/pfm/boat-ride-south.jpg", price: 150 },   // SAMPLE price, same as the add-on above
    { id: "amph",    photo: "images/pfm/amphibious-boat-road.jpg",                 price: null },
    { id: "costume", photo: "images/pfm/thai-costume-friends.jpg",                 price: 400 },   // SAMPLE price, same as the add-on above
    { id: "village", photo: "",                 price: null }
  ],

  /* ---- Shop page (shop.html): items for sale ----
     SAMPLE: the eight items below were only seen in the family's photo of a souvenir stall; the names and prices are
     placeholders. Replace them with the market's real items, then set shopIsSample to false.
     To add an item, copy one line. id: any short word, different for each item. price: in THB.
     photo: put a square picture in /images and write its path; empty shows a plain tile with the market's logo.
     inStock: true = ready for sale; false = shown as "Sold out" and cannot be added to the basket.
     name: the item's name in each language (English is used where a language is missing). */
  shopIsSample: true,
  products: [   // every line is a SAMPLE
    { id: "keyring",  price: 100, photo: "", inStock: true,  name: { en: "Leather elephant keyring", th: "พวงกุญแจช้างหนัง",   zh: "皮质大象钥匙扣", ar: "ميدالية فيل جلدية" } },
    { id: "keyring2", price: 100, photo: "", inStock: true,  name: { en: "Fabric elephant keyring",  th: "พวงกุญแจช้างผ้า",    zh: "布艺大象钥匙扣", ar: "ميدالية فيل قماشية" } },
    { id: "bracelet", price: 150, photo: "", inStock: true,  name: { en: "Beaded bracelet",          th: "สร้อยข้อมือลูกปัด",   zh: "串珠手链",       ar: "سوار خرز" } },
    { id: "bangle",   price: 200, photo: "", inStock: true,  name: { en: "Painted bangle",           th: "กำไลลงสี",           zh: "彩绘手镯",       ar: "سوار ملوّن" } },
    { id: "tassel",   price: 80,  photo: "", inStock: true,  name: { en: "Tassel charm",             th: "พู่ห้อยกระเป๋า",      zh: "流苏挂饰",       ar: "حِلية بشرّابة" } },
    { id: "earrings", price: 120, photo: "", inStock: true,  name: { en: "Earrings",                 th: "ต่างหู",             zh: "耳环",           ar: "أقراط" } },
    { id: "skirt",    price: 300, photo: "", inStock: true,  name: { en: "Elephant-print skirt",     th: "กระโปรงลายช้าง",     zh: "大象印花裙",     ar: "تنورة بنقشة الفيل" } },
    { id: "pants",    price: 250, photo: "", inStock: false, name: { en: "Elephant-print trousers",  th: "กางเกงช้าง",         zh: "大象裤",         ar: "سروال بنقشة الفيل" } }   // set to "sold out" to show how that looks
  ],

  /* ---- Photos on the three option cards of the Tickets page ---- */
  packagePhotos: ["images/pfm/lantern-walkway.jpg", "images/pfm/rowing-boat.jpg", "images/pfm/thai-costume.jpg"],

  /* ---- Pop-up poster on the home page ----
     Shows between "from" and "to" (inclusive), once per day per visitor.
     Put a poster image in /images and write its path in "image".
     Leave "image" empty to show the plain text poster. */
  /* Automatic booking email (added 2026-12-17). Uses the free service formsubmit.co: the request is emailed to the market
     and the visitor gets a copy. The FIRST request ever sent makes the service email an activation link to the market's
     address; someone must click it once. Until then nothing is delivered. Set enabled to false to go back to the manual buttons only. */
  autoEmail: {
    enabled: true,
    endpoint: "https://formsubmit.co/",
    to: ""                            // empty = contact.email above. After activation the service gives a random code; put it here to hide the address.
  },

  poster: {
    enabled: true,
    oncePerDay: false,              // false = shows every time the home page opens; true = after closing it stays away until the next day
    isSample: true,                 // SAMPLE: this poster is a placeholder
    from: "2026-12-01",
    to: "2027-01-31",
    image: "",                      // a finished poster picture; replaces everything below
    photo: "images/pfm/floating-stage.jpg",   // background photo behind the poster words (used when "image" is empty)
    link: "shows.html"
  }
};

/* ============================================================
   DEMO DASHBOARD LAYER (added 2026-12-23, see admin.html).
   The dashboard saves its changes in THIS browser only (key "pfm_admin"); they are laid over the values above, so the
   preview site on this computer shows them. Nothing is sent anywhere and other visitors never see them.
   When the real dashboard is built, this block is replaced by loading the values from the database.
   ============================================================ */
(function () {
  var P = window.PFM;
  window.PFM_DEFAULT = JSON.parse(JSON.stringify(P));   // the values written in this file, kept for "Reset"
  try {
    var saved = JSON.parse(localStorage.getItem("pfm_admin") || "null");
    if (!saved) return;
    Object.keys(saved).forEach(function (k) {
      var v = saved[k];
      if (v && typeof v === "object" && !Array.isArray(v) && P[k] && typeof P[k] === "object") Object.assign(P[k], v);
      else P[k] = v;
    });
  } catch (e) {}
})();
