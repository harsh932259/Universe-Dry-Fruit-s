// ===== BUSINESS SETTINGS =====

const businessName = "Universe Dry Fruits";

const googleReviewLink =
" https://g.page/r/CeWECFLaLLUeEBM/review"; // replace with actual link if needed


// ===== REVIEW TEMPLATES =====

const templates = {

  // ---------- ENGLISH ----------
  en: {
    intro: [
      "Excellent quality dry fruits at",
      "Very satisfied with the products from",
      "Highly impressed by the freshness at",
      "Best dry fruits shop in the area is",
      "Premium quality and service at"
    ],

    middle: [
      "All dry fruits are fresh and neatly packed.",
      "Cashews, almonds and pista quality is outstanding.",
      "Prices are reasonable compared to market rates.",
      "Packaging is attractive and perfect for gifting.",
      "Wide variety of dry fruits and spices available."
    ],

    ending: [
      "Highly recommended for quality dry fruits!",
      "Best place to buy dry fruits in Pune.",
      "Will definitely visit again.",
      "Five star experience.",
      "Trusted shop for premium dry fruits."
    ]
  },


  // ---------- HINDI ----------
  hi: {
    intro: [
      "Universe Dry Fruits में बहुत अच्छी क्वालिटी मिलती है",
      "यहाँ के ड्राय फ्रूट्स से पूरी तरह संतुष्ट हूँ",
      "ताज़े और प्रीमियम ड्राय फ्रूट्स के लिए बेहतरीन दुकान",
      "ड्राय फ्रूट्स खरीदने के लिए शानदार जगह",
      "क्वालिटी और सर्विस दोनों ही बेहतरीन हैं"
    ],

    middle: [
      "काजू, बादाम और पिस्ता बहुत ताज़े और स्वादिष्ट हैं।",
      "पैकिंग बहुत आकर्षक और गिफ्ट देने के लिए परफेक्ट है।",
      "कीमतें भी मार्केट के मुकाबले उचित हैं।",
      "यहाँ कई प्रकार के ड्राय फ्रूट्स और मसाले उपलब्ध हैं।",
      "क्वालिटी और साफ-सफाई का पूरा ध्यान रखा जाता है।"
    ],

    ending: [
      "ड्राय फ्रूट्स के लिए जरूर विजिट करें।",
      "बहुत अच्छा अनुभव रहा।",
      "फाइव स्टार रेटिंग बनती है।",
      "दोबारा जरूर खरीदारी करेंगे।",
      "Highly recommended."
    ]
  },


  // ---------- MARATHI ----------
  mr: {
    intro: [
      "Universe Dry Fruits मध्ये खूप चांगल्या दर्जाचे ड्रायफ्रूट्स मिळतात",
      "इथले ड्रायफ्रूट्स खूप ताजे आणि उत्कृष्ट आहेत",
      "ड्रायफ्रूट्स खरेदीसाठी उत्तम दुकान म्हणजे",
      "गुणवत्ता आणि सेवा दोन्ही उत्कृष्ट आहेत",
      "पुण्यातील विश्वासार्ह ड्रायफ्रूट्स दुकान"
    ],

    middle: [
      "काजू, बदाम, पिस्ता खूप ताजे आणि चविष्ट आहेत.",
      "पॅकिंग आकर्षक असून गिफ्टसाठी योग्य आहे.",
      "इथे विविध प्रकारचे ड्रायफ्रूट्स आणि मसाले उपलब्ध आहेत.",
      "किंमतीही योग्य आणि परवडणाऱ्या आहेत.",
      "स्वच्छता आणि गुणवत्तेची पूर्ण काळजी घेतली जाते."
    ],

    ending: [
      "ड्रायफ्रूट्ससाठी नक्की भेट द्या.",
      "खूप छान अनुभव आला.",
      "फाइव्ह स्टार रेटिंग योग्य आहे.",
      "पुन्हा नक्की खरेदी करू.",
      "Highly recommended."
    ]
  }

};


// ===== APP STATE =====

let currentLang = "en";
let shownCount = 0;
const batchSize = 10;
let generatedReviews = [];


// ===== HELPERS =====

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function createReview(lang) {

  const t = templates[lang];

  return (
    randomItem(t.intro) + " " +
    businessName + ". " +
    randomItem(t.middle) + " " +
    randomItem(t.ending)
  );
}


// ===== BUILD 100 UNIQUE REVIEWS =====

function buildPool() {

  generatedReviews = [];
  const used = new Set();

  while (used.size < 100) {
    used.add(createReview(currentLang));
  }

  generatedReviews = [...used];
  shownCount = 0;
}


// ===== LOAD MORE =====

function loadMore() {

  const box = document.getElementById("reviews");

  for (let i = 0; i < batchSize; i++) {

    if (shownCount >= generatedReviews.length) {
      document.getElementById("loadMoreBtn").style.display = "none";
      return;
    }

    const review = generatedReviews[shownCount];
    shownCount++;

    const card = document.createElement("div");
    card.className = "review-card";

    const text = document.createElement("p");
    text.textContent = review;

    const btn = document.createElement("button");
    btn.textContent = "Post Review";
    btn.className = "post-btn";
    btn.onclick = () => postReview(review);

    card.appendChild(text);
    card.appendChild(btn);

    box.appendChild(card);
  }
}


// ===== LANGUAGE SWITCH =====

function setLanguage(lang) {
  currentLang = lang;
  document.getElementById("reviews").innerHTML = "";
  document.getElementById("loadMoreBtn").style.display = "block";
  buildPool();
  loadMore();
}


// ===== COPY + OPEN GOOGLE =====

function postReview(text) {

  navigator.clipboard.writeText(text).then(() => {

    window.open(googleReviewLink, "_blank");

    alert("Review copied 👍 Paste and press POST.");

  });
}


// ===== INIT =====

buildPool();
loadMore();