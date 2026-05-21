// ✅ رابط Formspree
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/maqkevro';

// ✅ إصلاح شاشة التحميل (موحد وآمن)
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const intro = document.getElementById('introScreen');
    if (intro) {
      intro.classList.add('fade-out');
      setTimeout(() => { intro.style.display = 'none'; }, 500);
    }
  }, 2000);
});

// ✅ Dark Mode
function toggleDarkMode() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('darkMode', !isDark);
}
if (localStorage.getItem('darkMode') === 'true') {
  document.documentElement.setAttribute('data-theme', 'dark');
}

// ✅ فتح واتساب للدعم العام
function openWhatsAppSupport() {
  const msg = currentLang === 'ar' ? 'مرحباً، أريد الاستفسار عن خدمات التنظيف' : currentLang === 'fr' ? 'Bonjour, je souhaite des informations sur les services de nettoyage' : 'Hello, I would like to inquire about cleaning services';
  window.open(`https://wa.me/34658439551?text=${encodeURIComponent(msg)}`, '_blank');
}

// ✅ Copy Email
function copyEmail() {
  const email = document.getElementById('cvEmail').textContent;
  navigator.clipboard.writeText(email).then(() => {
    alert(currentLang === 'ar' ? '✅ تم نسخ البريد' : currentLang === 'fr' ? '✅ Email copié' : '✅ Email copied');
  });
}

// ✅ Toggle Extra Fields
function toggleExtraField(type) {
  const checkbox = document.getElementById(`extra${type.charAt(0).toUpperCase() + type.slice(1)}`);
  const qtyDiv = document.getElementById(`${type}QtyDiv`);
  if (qtyDiv) qtyDiv.style.display = checkbox.checked ? 'block' : 'none';
}

// ✅ تنسيق حقل الهاتف
function formatPhoneInput(input) {
  let val = input.value.replace(/\D/g, '');
  if (val.startsWith('0') && val.length === 10) {    val = '212' + val.substring(1);
  }
  if (val.length > 4) {
    const prefix = val.substring(0, 4);
    if (prefix !== '2126' && prefix !== '2127') {
      val = val.startsWith('212') ? '2126' + val.substring(4).substring(0, 8) : '2126' + val.substring(0, 8);
    } else {
      val = prefix + val.substring(4).substring(0, 8);
    }
  }
  input.value = val;
}

// ✅ الترجمات
const translations = {
  ar: { 
    order_title: "طلب تنظيف", cleaning_type: "النوع", basic: "عادي", deep: "عميق", post: "بعد الأشغال", events: "مناسبات",
    event_sub_type: "نوع المساعدة", event_before: "قبل", event_during_night: "ليلي", event_during_day: "نهاري",
    area_label: "المساحة", floors: "الطوابق", place_type: "المكان", home: "منزل", shop: "محل", hall: "قاعة", villa: "فيلا", other: "آخر", 
    full_name: "الاسم", lastname: "النسب", phone: "الهاتف", address: "العنوان", date: "التاريخ", time: "الساعة", continue: "متابعة",
    service_details: "التفاصيل", workers: "العاملات", payment_method: "الدفع", 
    pay_transfer: "تحويل", pay_card: "بطاقة", pay_after: "بعد الخدمة",
    pay_full_opt: "كامل", pay_advance_opt: "50%", send_order_btn: "إرسال", devis_btn: "عرض السعر (Devis)",
    back: "عودة", job_title: "العمل معنا", gender: "الجنس", male: "ذكر", female: "أنثى", 
    age: "العمر", city: "المدينة", experience: "الخبرة", has_experience: "نعم", no_experience: "لا", send_job: "إرسال", 
    work_with_us: "العمل معنا", cleaning_btn: "طلب تنظيف", bank_link: "الدفع", footer_note: "نتصل قبل الموعد", 
    alert_fill: "املأ الحقول", alert_sent: "تم الإرسال!", alert_copied: "تم النسخ!",
    summary_basic: "عادي", summary_deep: "عميق", summary_post: "بعد الأشغال", summary_events: "مناسبات", currency: "DH",
    bank_info_title: "الدفع", acc_name_label: "الاسم:", swift_label: "SWIFT:",
    cv_email_notice: "أرسل CV:", total_price: "الإجمالي:", advance_now: "الآن:", advance_note: "الباقي بعد",
    invoice_title: "فاتورة الحجز", devis_title: "عرض السعر (Devis)", devis_notice_text: "⚠️ هذا المستند للإطلاع على السعر فقط ولا يعتبر حجزاً مؤكّداً",
    inv_number: "الرقم", inv_date: "التاريخ", inv_appointment: "الموعد",
    inv_name: "الاسم", inv_phone: "الهاتف", inv_address: "العنوان",
    order_id: "الرقم", invoice_date: "التاريخ", client_name: "العميل", phone_label: "الهاتف",
    address_label: "العنوان", service_type: "الخدمة", area_label_inv: "المساحة", floors_label: "الطوابق", schedule: "الموعد",
    workers_label: "العاملات", client_info: "العميل", booking_info: "الحجز",
    bank_transfer_info: "التحويل:", bank_name_label: "M BOUARIR BADAR",
    other_info_label: "ملاحظات", map_search: "البحث", map_search_placeholder: "", search_btn: "بحث", use_my_location: "موقعي",
    map_loaded: "تم", location_error: "خطأ", location_not_found: "لم يتم العثور",
    event_time_day: "من 9 صباحاً الى 9 مساءاً", event_time_night: "من 7 مساءاً الى 7 صباحاً",
    event_notice_before: "قبل المناسبة", event_notice_during: "ليلي",
    before_event_note: "قبل المناسبة", subscription_label: "اشتراك", promo_label: "كود", apply_btn: "تطبيق",
    confirm_title: "تأكيد", confirm_msg: "هل أنت متأكد؟",
    sub_weekly_basic: "أسبوعي عادي -15%", sub_weekly_mixed: "أسبوعي متنوع -15%",
    sub_monthly_deep: "شهري عميق -15%", sub_mixed_note: "3 عادي + 1 عميق",
    sub_weekly_note: "شهري -15%", sub_monthly_note: "شهري -15%",
    bank_copied: "✅ تم!", inv_sub_weekly: "أسبوعي", inv_sub_mixed: "متنوع", inv_sub_monthly: "شهري",
    loc_title: "الموقع", loc_desc: "فعّل GPS", enable_loc: "تفعيل",
    inv_disclaimer: "⚠️ غير مؤكد",
    monthly_price: "السعر:", subscription_discount: "-15%:", promo_discount: "-20%:",    advance_payment: "التسبيق:", remaining_amount: "الباقي:", inv_subscription_type: "الاشتراك:", inv_other_info: "ملاحظات:",
    confirm_btn: "تأكيد", cancel_btn: "إلغاء",
    extra_carpets: "الزرابي", extra_sofa: "الكنب", extra_windows: "النوافذ",
    pieces_count: "العدد", quantity: "العدد", per_piece_note: "* الثمن للقطعة",
    complaints_title: "شكوى", complaints_link: "شكوى",
    complaint_type: "النوع", complaint_late: "تأخر", complaint_quality: "جودة",
    complaint_payment: "دفع", complaint_other: "أخرى",
    complaint_msg: "التفاصيل", submit_complaint: "إرسال",
    cancel_title: "إلغاء/تغيير", cancel_link: "إلغاء",
    cancel_order_id: "الرقم", cancel_client_name: "الاسم", cancel_client_phone: "الهاتف",
    cancel_reason: "النوع", cancel_option: "إلغاء", reschedule_option: "تغيير",
    new_date: "التاريخ", new_time: "الساعة", 
    cancel_msg: "السبب", submit_cancel: "إرسال", cancel_success: "تم!",
    copy_btn: "نسخ",
    extra_services: "خدمات إضافية",
    whatsapp_notice: "📞 سوف يتم الاتصال بكم عبر الواتساب لتأكيد الحجز",
    job_whatsapp: "واتساب",
    job_whatsapp_notice: "📞 سوف نتصل بكم عبر الواتساب عند توفر فرصة عمل",
    phone_example: "مثال: 212612345678",
    cancel_template_title: "طلب إلغاء/تغيير",
    cancel_stamp_title: "Top Cleaning",
    cancel_order_section: "الطلب",
    cancel_order_number_label: "الرقم:",
    cancel_order_type_label: "النوع:",
    cancel_order_date_label: "التاريخ:",
    cancel_client_section: "العميل",
    cancel_client_name_label: "الاسم:",
    cancel_client_phone_label: "الهاتف:",
    cancel_reason_label: "السبب",
    cancel_new_details_label: "الجديد",
    cancel_received_status: "✓ تم الاستلام",
    cancel_footer: "© 2026 Top Cleaning Services | tcs100.maroc@gmail.com"
  },
  fr: { 
    order_title: "Nettoyage", cleaning_type: "Type", basic: "Base", deep: "Profond", post: "Post", events: "Événements",
    event_sub_type: "Type", event_before: "Avant", event_during_night: "Nuit", event_during_day: "Jour",
    area_label: "Surface", floors: "Étages", place_type: "Lieu", home: "Maison", shop: "Shop", hall: "Salle", villa: "Villa", other: "Autre", 
    full_name: "Nom", lastname: "Famille", phone: "Tél", address: "Adresse", date: "Date", time: "Heure", continue: "Continuer", 
    service_details: "Détails", workers: "Femmes", payment_method: "Paiement", 
    pay_transfer: "Virement", pay_card: "Carte", pay_after: "Après",
    pay_full_opt: "Complet", pay_advance_opt: "50%", send_order_btn: "Envoyer", devis_btn: "Devis",
    back: "Retour", job_title: "Travail", gender: "Genre", male: "Homme", female: "Femme", 
    age: "Âge", city: "Ville", experience: "Expérience", has_experience: "Oui", no_experience: "Non", send_job: "Envoyer", 
    work_with_us: "Travail", cleaning_btn: "Nettoyage", bank_link: "Paiement", footer_note: "Appel avant", 
    alert_fill: "Remplissez", alert_sent: "Envoyé!", alert_copied: "Copié!",
    summary_basic: "Base", summary_deep: "Profond", summary_post: "Post", summary_events: "Événements", currency: "DH",
    bank_info_title: "Paiement", acc_name_label: "Nom:", swift_label: "SWIFT:",
    cv_email_notice: "Envoyez CV:", total_price: "Total:", advance_now: "Maintenant:", advance_note: "Reste après",
    invoice_title: "Facture", devis_title: "Devis (Estimation)", devis_notice_text: "⚠️ Ce document est uniquement à titre indicatif pour connaître le prix et ne constitue pas une réservation.",
    inv_number: "Numéro", inv_date: "Date", inv_appointment: "Rendez-vous",    inv_name: "Nom", inv_phone: "Téléphone", inv_address: "Adresse",
    order_id: "N°", invoice_date: "Date", client_name: "Client", phone_label: "Tél",
    address_label: "Adresse", service_type: "Service", area_label_inv: "Surface", floors_label: "Étages", schedule: "Horaire",
    workers_label: "Femmes", client_info: "Client", booking_info: "Réservation",
    bank_transfer_info: "Virement:", bank_name_label: "M BOUARIR BADAR",
    other_info_label: "Notes", map_search: "Recherche", map_search_placeholder: "", search_btn: "Chercher", use_my_location: "Position",
    map_loaded: "OK", location_error: "Erreur", location_not_found: "Non trouvé",
    event_time_day: "De 9h à 21h", event_time_night: "De 19h à 7h",
    event_notice_before: "Avant", event_notice_during: "Nuit",
    before_event_note: "Avant", subscription_label: "Abonnement", promo_label: "Code", apply_btn: "Appliquer",
    confirm_title: "Confirmer", confirm_msg: "Êtes-vous sûr?",
    sub_weekly_basic: "Hebdo Base -15%", sub_weekly_mixed: "Hebdo Mixte -15%",
    sub_monthly_deep: "Mensuel Profond -15%", sub_mixed_note: "3 Base + 1 Profond",
    sub_weekly_note: "Mensuel -15%", sub_monthly_note: "Mensuel -15%",
    bank_copied: "✅ OK!", inv_sub_weekly: "Hebdo", inv_sub_mixed: "Mixte", inv_sub_monthly: "Mensuel",
    loc_title: "Position", loc_desc: "Activez GPS", enable_loc: "Activer",
    inv_disclaimer: "⚠️ Non confirmé",
    monthly_price: "Prix:", subscription_discount: "-15%:", promo_discount: "-20%:",
    advance_payment: "Acompte:", remaining_amount: "Reste:", inv_subscription_type: "Abonnement:", inv_other_info: "Notes:",
    confirm_btn: "Confirmer", cancel_btn: "Annuler",
    extra_carpets: "Tapis", extra_sofa: "Canapés", extra_windows: "Fenêtres",
    pieces_count: "Quantité", quantity: "Quantité", per_piece_note: "* Prix par pièce",
    complaints_title: "Réclamation", complaints_link: "Réclamation",
    complaint_type: "Type", complaint_late: "Retard", complaint_quality: "Qualité",
    complaint_payment: "Paiement", complaint_other: "Autre",
    complaint_msg: "Détails", submit_complaint: "Envoyer",
    cancel_title: "Annuler/Modifier", cancel_link: "Annuler",
    cancel_order_id: "N°", cancel_client_name: "Nom", cancel_client_phone: "Tél",
    cancel_reason: "Type", cancel_option: "Annuler", reschedule_option: "Modifier",
    new_date: "Date", new_time: "Heure", 
    cancel_msg: "Raison", submit_cancel: "Envoyer", cancel_success: "OK!",
    copy_btn: "Copier",
    extra_services: "Services supplémentaires",
    whatsapp_notice: "📞 Nous vous contacterons via WhatsApp pour confirmer la réservation",
    job_whatsapp: "WhatsApp",
    job_whatsapp_notice: "📞 Nous vous contacterons via WhatsApp lorsqu'une opportunité d'emploi sera disponible",
    phone_example: "Exemple: 212612345678",
    cancel_template_title: "Demande d'Annulation/Modification",
    cancel_stamp_title: "Top Cleaning",
    cancel_order_section: "Demande",
    cancel_order_number_label: "N°:",
    cancel_order_type_label: "Type:",
    cancel_order_date_label: "Date:",
    cancel_client_section: "Client",
    cancel_client_name_label: "Nom:",
    cancel_client_phone_label: "Tél:",
    cancel_reason_label: "Raison",
    cancel_new_details_label: "Nouveau",
    cancel_received_status: "✓ Reçu",
    cancel_footer: "© 2026 Top Cleaning Services | tcs100.maroc@gmail.com"  },
  en: { 
    order_title: "Cleaning", cleaning_type: "Type", basic: "Basic", deep: "Deep", post: "Post", events: "Events",
    event_sub_type: "Type", event_before: "Before", event_during_night: "Night", event_during_day: "Day",
    area_label: "Area", floors: "Floors", place_type: "Place", home: "Home", shop: "Shop", hall: "Hall", villa: "Villa", other: "Other", 
    full_name: "Name", lastname: "Last", phone: "Phone", address: "Address", date: "Date", time: "Time", continue: "Continue", 
    service_details: "Details", workers: "Cleaners", payment_method: "Payment", 
    pay_transfer: "Transfer", pay_card: "Card", pay_after: "After",
    pay_full_opt: "Full", pay_advance_opt: "50%", send_order_btn: "Send", devis_btn: "Price Quote",
    back: "Back", job_title: "Work", gender: "Gender", male: "Male", female: "Female", 
    age: "Age", city: "City", experience: "Experience", has_experience: "Yes", no_experience: "No", send_job: "Send", 
    work_with_us: "Work", cleaning_btn: "Cleaning", bank_link: "Payment", footer_note: "Call before", 
    alert_fill: "Fill fields", alert_sent: "Sent!", alert_copied: "Copied!",
    summary_basic: "Basic", summary_deep: "Deep", summary_post: "Post", summary_events: "Events", currency: "DH",
    bank_info_title: "Payment", acc_name_label: "Name:", swift_label: "SWIFT:",
    cv_email_notice: "Send CV:", total_price: "Total:", advance_now: "Now:", advance_note: "Rest after",
    invoice_title: "Invoice", devis_title: "Price Quote (Devis)", devis_notice_text: "⚠️ This document is for price estimation only and does not constitute a confirmed booking.",
    inv_number: "Number", inv_date: "Date", inv_appointment: "Appointment",
    inv_name: "Name", inv_phone: "Phone", inv_address: "Address",
    order_id: "N°", invoice_date: "Date", client_name: "Client", phone_label: "Phone",
    address_label: "Address", service_type: "Service", area_label_inv: "Area", floors_label: "Floors", schedule: "Time",
    workers_label: "Cleaners", client_info: "Client", booking_info: "Booking",
    bank_transfer_info: "Transfer:", bank_name_label: "M BOUARIR BADAR",
    other_info_label: "Notes", map_search: "Search", map_search_placeholder: "", search_btn: "Search", use_my_location: "Location",
    map_loaded: "OK", location_error: "Error", location_not_found: "Not found",
    event_time_day: "From 9 AM to 9 PM", event_time_night: "From 7 PM to 7 AM",
    event_notice_before: "Before", event_notice_during: "Night",
    before_event_note: "Before", subscription_label: "Subscription", promo_label: "Code", apply_btn: "Apply",
    confirm_title: "Confirm", confirm_msg: "Are you sure?",
    sub_weekly_basic: "Weekly Basic -15%", sub_weekly_mixed: "Weekly Mixed -15%",
    sub_monthly_deep: "Monthly Deep -15%", sub_mixed_note: "3 Basic + 1 Deep",
    sub_weekly_note: "Monthly -15%", sub_monthly_note: "Monthly -15%",
    bank_copied: "✅ OK!", inv_sub_weekly: "Weekly", inv_sub_mixed: "Mixed", inv_sub_monthly: "Monthly",
    loc_title: "Location", loc_desc: "Enable GPS", enable_loc: "Enable",
    inv_disclaimer: "⚠️ Not confirmed",
    monthly_price: "Price:", subscription_discount: "-15%:", promo_discount: "-20%:",
    advance_payment: "Advance:", remaining_amount: "Rest:", inv_subscription_type: "Subscription:", inv_other_info: "Notes:",
    confirm_btn: "Confirm", cancel_btn: "Cancel",
    extra_carpets: "Carpets", extra_sofa: "Sofas", extra_windows: "Windows",
    pieces_count: "Quantity", quantity: "Quantity", per_piece_note: "* Price per piece",
    complaints_title: "Complaint", complaints_link: "Complaint",
    complaint_type: "Type", complaint_late: "Late", complaint_quality: "Quality",
    complaint_payment: "Payment", complaint_other: "Other",
    complaint_msg: "Details", submit_complaint: "Send",
    cancel_title: "Cancel/Change", cancel_link: "Cancel",
    cancel_order_id: "N°", cancel_client_name: "Name", cancel_client_phone: "Phone",
    cancel_reason: "Type", cancel_option: "Cancel", reschedule_option: "Change",
    new_date: "Date", new_time: "Time", 
    cancel_msg: "Reason", submit_cancel: "Send", cancel_success: "OK!",
    copy_btn: "Copy",    extra_services: "Extra Services",
    whatsapp_notice: "📞 We will contact you via WhatsApp to confirm the booking",
    job_whatsapp: "WhatsApp",
    job_whatsapp_notice: "📞 We will contact you via WhatsApp when a job opportunity is available",
    phone_example: "Example: 212612345678",
    cancel_template_title: "Cancel/Change Request",
    cancel_stamp_title: "Top Cleaning",
    cancel_order_section: "Request",
    cancel_order_number_label: "N°:",
    cancel_order_type_label: "Type:",
    cancel_order_date_label: "Date:",
    cancel_client_section: "Client",
    cancel_client_name_label: "Name:",
    cancel_client_phone_label: "Phone:",
    cancel_reason_label: "Reason",
    cancel_new_details_label: "New Details",
    cancel_received_status: "✓ Received",
    cancel_footer: "© 2026 Top Cleaning Services | tcs100.maroc@gmail.com"
  }
};

// ✅ الأسعار
const pricing = {
  basic: { "0-50": {price: 299, workers: 1}, "50-100": {price: 699, workers: 2}, "100-200": {price: 899, workers: 3}, "200-300": {price: 1199, workers: 3}, "300-400": {price: 1499, workers: 4}, "400+": {price: 1799, workers: 4} },
  deep: { "0-50": {price: 799, workers: 2}, "50-100": {price: 1099, workers: 3}, "100-200": {price: 1199, workers: 3}, "200-300": {price: 1499, workers: 4}, "300-400": {price: 1799, workers: 4}, "400+": {price: 2099, workers: 4} },
  post: { "0-50": {price: 1099, workers: 3}, "50-100": {price: 1299, workers: 3}, "100-200": {price: 1499, workers: 3}, "200-300": {price: 1699, workers: 4}, "300-400": {price: 1999, workers: 4}, "400+": {price: 2299, workers: 4} }
};

let currentLang = 'ar';
let currentMethod = 'transfer';
let currentAmount = 'full';
let currentTotal = 0;
let currentWorkers = 0;
let map, marker;
let basePrice = 0, subscriptionDiscount = 0, promoDiscount = 0;
let isSubscriptionActive = false, promoApplied = false;
let currentSubscriptionName = '';

function updateCancelTemplateLanguage() {
  const t = translations[currentLang];
  const cancelTemplate = document.getElementById('cancelTemplate');
  if (cancelTemplate) {
    cancelTemplate.querySelectorAll('[data-key]').forEach(el => {
      const key = el.getAttribute('data-key');
      if (t?.[key]) el.textContent = t[key];
    });
  }
}

function changeLanguage(lang, btn) {  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  
  document.querySelectorAll('[data-key]').forEach(el => {
    const k = el.getAttribute('data-key');
    if (translations[lang]?.[k] && !['INPUT', 'SELECT', 'OPTION', 'TEXTAREA'].includes(el.tagName)) {
      el.textContent = translations[lang][k];
    }
  });
  
  document.querySelectorAll('[data-key-placeholder]').forEach(el => {
    const k = el.getAttribute('data-key-placeholder');
    if (translations[lang]?.[k]) el.placeholder = translations[lang][k];
  });

  updateSelectOptions();
  updateCancelTemplateLanguage();
  calculateService();
}

function updateSelectOptions() {
  document.querySelectorAll('select option[data-key]').forEach(opt => {
    const key = opt.getAttribute('data-key');
    if (translations[currentLang]?.[key]) opt.textContent = translations[currentLang][key];
  });
}

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) { 
    target.classList.add('active'); 
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
    if (id === 'page1' && map) setTimeout(() => map.invalidateSize(), 150);
  }
}

function getLocationRequest() {
  document.getElementById('locationOverlay').style.display = 'flex';
  requestLocation();
}

function requestLocation() {
  const overlay = document.getElementById('locationOverlay');
  const errorMsg = document.getElementById('locError');
  const btn = document.getElementById('retryLocBtn');
  if (!navigator.geolocation) {
    errorMsg.style.display = 'block';
    errorMsg.textContent = translations[currentLang].location_not_found;
    return;
  }

  btn.textContent = currentLang === 'ar' ? 'جاري...' : (currentLang === 'fr' ? 'Activation...' : 'Activating...');
  btn.disabled = true;
  errorMsg.style.display = 'none';

  navigator.geolocation.getCurrentPosition(
    (position) => {
      document.getElementById('mapLat').value = position.coords.latitude;
      document.getElementById('mapLng').value = position.coords.longitude;
      overlay.style.display = 'none';
      btn.textContent = translations[currentLang].enable_loc;
      btn.disabled = false;
      
      const lat = position.coords.latitude, lng = position.coords.longitude;
      if (!map) initMap(lat, lng);
      else { map.setView([lat, lng], 16); marker.setLatLng([lat, lng]); }
      
      document.getElementById('mapStatus').textContent = translations[currentLang].map_loaded;
    },
    (error) => {
      btn.textContent = translations[currentLang].enable_loc;
      btn.disabled = false;
      errorMsg.style.display = 'block';
      let msg = error.code === error.PERMISSION_DENIED ? (currentLang === 'ar' ? 'مرفوض' : currentLang === 'fr' ? 'Refusé' : 'Denied') : (currentLang === 'ar' ? 'خطأ' : currentLang === 'fr' ? 'Erreur' : 'Error');
      errorMsg.textContent = msg;
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
}

function initMap(lat, lng) {
  if (map) return;
  map = L.map('map').setView([lat || 33.5731, lng || -7.5898], 14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map);
  marker = L.marker([lat || 33.5731, lng || -7.5898], {draggable: true}).addTo(map);
  
  const updateCoords = (lat, lng) => { 
    document.getElementById('mapLat').value = lat; 
    document.getElementById('mapLng').value = lng; 
    document.getElementById('mapStatus').textContent = translations[currentLang].map_loaded; 
  };
  marker.on('dragend', function(e) { updateCoords(e.target.getLatLng().lat, e.target.getLatLng().lng); });
  map.on('click', function(e) { marker.setLatLng(e.latlng); updateCoords(e.latlng.lat, e.latlng.lng); });
}
async function searchLocationManual(customQuery) {
  const query = customQuery || document.getElementById('locationSearch').value; 
  if (!query) return;
  const statusEl = document.getElementById('mapStatus'); 
  statusEl.textContent = currentLang === 'ar' ? 'جاري...' : (currentLang === 'fr' ? 'Recherche...' : 'Searching...');
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`);
    const data = await response.json();
    if (data && data.length > 0) {
      const lat = parseFloat(data[0].lat), lng = parseFloat(data[0].lon);
      if (!map) initMap(lat, lng);
      else { map.setView([lat, lng], 16); marker.setLatLng([lat, lng]); }
      document.getElementById('mapLat').value = lat; 
      document.getElementById('mapLng').value = lng; 
      statusEl.textContent = translations[currentLang].map_loaded;
    } else {
      statusEl.textContent = translations[currentLang].location_not_found;
    }
  } catch (error) { 
    statusEl.textContent = currentLang === 'ar' ? 'خطأ' : (currentLang === 'fr' ? 'Erreur' : 'Error'); 
  }
}
function searchLocation() { const address = document.getElementById('address').value; if (address) searchLocationManual(address); }
function toggleNewDate() {
  document.getElementById('newDateGroup').style.display = document.getElementById('cancelReason').value === 'reschedule' ? 'block' : 'none';
}
function goToPage1() { showPage('page1'); }

function calculateService() {
  const type = document.getElementById('cleaningType').value;
  const area = document.getElementById('area').value;
  const floors = parseInt(document.getElementById('floors').value) || 1;
  const eventSubType = document.getElementById('eventSubType')?.value;
  
  const placeTypeSelect = document.getElementById('placeType');
  if (type === 'events') {
    placeTypeSelect.innerHTML = `
      <option value="home" data-key="home">${translations[currentLang].home}</option>
      <option value="hall" data-key="hall">${translations[currentLang].hall}</option>
      <option value="villa" data-key="villa">${translations[currentLang].villa}</option>
      <option value="other" data-key="other">${translations[currentLang].other}</option>
    `;
  } else {
    placeTypeSelect.innerHTML = `
      <option value="home" data-key="home">${translations[currentLang].home}</option>
      <option value="shop" data-key="shop">${translations[currentLang].shop}</option>
      <option value="other" data-key="other">${translations[currentLang].other}</option>
    `;
  }
  updateSelectOptions();
  document.getElementById('eventSubTypeGroup').style.display = type === 'events' ? 'block' : 'none';
  document.getElementById('devisBtn').style.display = type === 'events' ? 'block' : 'none';
  
  if (type === 'events') {
    if (eventSubType === 'before') {
      document.getElementById('eventTimeNotice').style.display = 'none';
      document.getElementById('beforeEventNote').style.display = 'block';
    } else {
      document.getElementById('eventTimeNotice').style.display = 'block';
      document.getElementById('beforeEventNote').style.display = 'none';
      document.getElementById('eventTimeNotice').textContent = eventSubType === 'during_night' ? translations[currentLang].event_time_night : translations[currentLang].event_time_day;
    }
  } else {
    document.getElementById('eventTimeNotice').style.display = 'none';
    document.getElementById('beforeEventNote').style.display = 'none';
  }
  
  const subGroup = document.getElementById('subscriptionGroup');
  const subSelect = document.getElementById('subscriptionType');
  const savedSub = subSelect.value;  
  subGroup.style.display = 'none';
  subSelect.innerHTML = '';
  isSubscriptionActive = false;
  subscriptionDiscount = 0;
  currentSubscriptionName = '';
  
  const t = translations[currentLang];
  if (type === 'basic') {
    subGroup.style.display = 'block';
    subSelect.innerHTML = `
      <option value="none">${currentLang==='ar'?'بدون':currentLang==='fr'?'Sans':'None'}</option>
      <option value="weekly_basic" data-key="sub_weekly_basic">${t.sub_weekly_basic}</option>
      <option value="weekly_mixed" data-key="sub_weekly_mixed">${t.sub_weekly_mixed}</option>
    `;
  } else if (type === 'deep') {
    subGroup.style.display = 'block';
    subSelect.innerHTML = `
      <option value="none">${currentLang==='ar'?'بدون':currentLang==='fr'?'Sans':'None'}</option>
      <option value="monthly_deep" data-key="sub_monthly_deep">${t.sub_monthly_deep}</option>
    `;
  }
  updateSelectOptions();
  subSelect.value = savedSub;

  const subType = subSelect.value;
  let monthlyPrice = 0;
  let workersPerVisit = 0;
  
  const basicData = pricing.basic[area] || {price: 0, workers: 0};  const deepData = pricing.deep[area] || {price: 0, workers: 0};
  
  if (type === 'basic' && subType === 'weekly_basic') {
    monthlyPrice = (basicData.price * floors) * 4;
    workersPerVisit = basicData.workers * floors;
    isSubscriptionActive = true;
    currentSubscriptionName = t.inv_sub_weekly;
    document.getElementById('subscriptionNotice').style.display = 'block';
    document.getElementById('subscriptionNotice').textContent = t.sub_weekly_note;
  } else if (type === 'basic' && subType === 'weekly_mixed') {
    monthlyPrice = (basicData.price * floors * 3) + (deepData.price * floors * 1);
    workersPerVisit = basicData.workers * floors;
    isSubscriptionActive = true;
    currentSubscriptionName = t.inv_sub_mixed;
    document.getElementById('subscriptionNotice').style.display = 'block';
    document.getElementById('subscriptionNotice').textContent = t.sub_mixed_note + ' | ' + t.sub_weekly_note;
  } else if (type === 'deep' && subType === 'monthly_deep') {
    monthlyPrice = deepData.price * floors;
    workersPerVisit = deepData.workers * floors;
    isSubscriptionActive = true;
    currentSubscriptionName = t.inv_sub_monthly;
    document.getElementById('subscriptionNotice').style.display = 'block';
    document.getElementById('subscriptionNotice').textContent = t.sub_monthly_note;
  } else {
    const currentData = type === 'events' ? (eventSubType === 'before' ? deepData : (pricing.post[area] || {price:0, workers:0})) : (pricing[type]?.[area] || {price: 0, workers: 0});
    monthlyPrice = currentData.price * floors;
    workersPerVisit = currentData.workers * floors;
    document.getElementById('subscriptionNotice').style.display = 'none';
  }
  
  basePrice = monthlyPrice;
  if (isSubscriptionActive) subscriptionDiscount = Math.round(monthlyPrice * 0.15);
  
  let subtotal = basePrice - subscriptionDiscount;
  promoDiscount = 0;
  if (promoApplied) { promoDiscount = Math.round(subtotal * 0.20); subtotal -= promoDiscount; }
  
  let extraTotal = 0;
  if (type === 'basic') {
    document.getElementById('extraServicesGroup').style.display = 'block';
    if (document.getElementById('extraCarpets').checked) {
      const qty = parseInt(document.getElementById('carpetsQuantity').value) || 1;
      extraTotal += 79 * qty;
    }
    if (document.getElementById('extraSofa').checked) {
      const qty = parseInt(document.getElementById('sofaQuantity').value) || 1;
      extraTotal += 49 * qty;
    }
    if (document.getElementById('extraWindows').checked) {
      const qty = parseInt(document.getElementById('windowsQuantity').value) || 1;      extraTotal += 39 * qty;
    }
  } else {
    document.getElementById('extraServicesGroup').style.display = 'none';
    document.getElementById('extraCarpets').checked = false;
    document.getElementById('extraSofa').checked = false;
    document.getElementById('extraWindows').checked = false;
    document.getElementById('carpetsQtyDiv').style.display = 'none';
    document.getElementById('sofaQtyDiv').style.display = 'none';
    document.getElementById('windowsQtyDiv').style.display = 'none';
  }
  
  subtotal += extraTotal;
  currentTotal = subtotal;
  currentWorkers = workersPerVisit;
  
  const areaUnit = currentLang === 'ar' ? 'م²' : 'm²';
  let serviceName = t['summary_'+type];
  if (type === 'events') serviceName += ' - ' + t['event_'+eventSubType];
  document.getElementById('invService').textContent = serviceName;  
  const priceLabel = isSubscriptionActive ? t.monthly_price.replace(':','') : t.total_price.replace(':','');
  document.getElementById('serviceSummary').innerHTML = `
    <div class="summary-item"><span>${t.cleaning_type}:</span><strong>${serviceName}</strong></div>
    <div class="summary-item"><span>${t.area_label}:</span><strong>${area} ${areaUnit}</strong></div>
    <div class="summary-item"><span>${t.floors}:</span><strong>${floors}</strong></div>
    <div class="summary-item"><span>${t.workers}:</span><strong>${currentWorkers}</strong></div>
    <div class="summary-item"><span>${priceLabel}:</span><strong>${basePrice} ${t.currency}</strong></div>
    ${isSubscriptionActive ? `<div class="summary-item"><span>${t.subscription_discount}</span><strong style="color:#e67e22">-${subscriptionDiscount} DH</strong></div>` : ''}
    ${promoApplied ? `<div class="summary-item"><span>${t.promo_discount}</span><strong style="color:#e67e22">-${promoDiscount} DH</strong></div>` : ''}
    ${extraTotal > 0 ? `<div class="summary-item"><span>${currentLang==='ar'?'إضافي':currentLang==='fr'?'Supplément':'Extra'}</span><strong style="color:#e67e22">+${extraTotal} DH</strong></div>` : ''}
    <div class="summary-item"><span>${t.total_price}</span><strong>${currentTotal} ${t.currency}</strong></div>`;
    
  updatePaymentUI();
}

function updatePaymentUI() {
  const type = document.getElementById('cleaningType').value;
  const area = document.getElementById('area').value;
  const optAfter = document.getElementById('optAfterService');
  if (type === 'events') { optAfter.style.display = 'none'; if (currentMethod === 'after') selectMethod('transfer'); }
  else {
    const isSmallBasic = (type === 'basic' && ['0-50','50-100','100-200'].includes(area));
    if (isSmallBasic) { optAfter.style.display = 'flex'; optAfter.classList.remove('disabled'); }
    else { optAfter.style.display = 'none'; optAfter.classList.add('disabled'); if (currentMethod === 'after') selectMethod('transfer'); }
  }
  document.getElementById('advNowAmount').textContent = Math.round(currentTotal / 2);
  updateConfirmBtn();
}

function selectMethod(method) {  if (method === 'card') { alert(translations[currentLang].pay_card + '\n' + (currentLang === 'ar' ? 'اختر أخرى' : 'Select another')); return; }
  currentMethod = method;
  document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('active'));
  document.querySelector(`input[name="payMethod"][value="${method}"]`)?.closest('.payment-option')?.classList.add('active');
  document.getElementById('page2BankInfo').style.display = (method === 'transfer') ? 'block' : 'none';
  document.getElementById('paymentOptionsSection').style.display = (method === 'after') ? 'none' : 'block';
  if (method === 'after') currentAmount = 'full';
  else if (!document.querySelector('input[name="payAmount"]:checked')) selectAmount('full');
  updateConfirmBtn();
}

function selectAmount(amount) {
  currentAmount = amount;
  document.querySelectorAll('.sub-option').forEach(el => el.classList.remove('active'));
  document.querySelector(`input[name="payAmount"][value="${amount}"]`)?.closest('.sub-option')?.classList.add('active');
  document.getElementById('advanceInfo').style.display = (amount === 'advance') ? 'block' : 'none';
  updateConfirmBtn();
}
function updateConfirmBtn() {
  const btn = document.getElementById('confirmBtn');
  const t = translations[currentLang];
  if (currentMethod === 'card') { btn.textContent = t.pay_card.split('(')[0].trim(); btn.disabled = true; btn.style.background = '#bdc3c7'; }
  else { btn.textContent = t.send_order_btn; btn.disabled = false; btn.style.background = 'linear-gradient(135deg, var(--success), #1e8449)'; }
}

function copyRIB() {
  navigator.clipboard.writeText('007640000686830040672446').then(() => alert(translations[currentLang].bank_copied));
}

function showConfirmationModal() {
  const req = ['fullName','lastName','phone','address','date','time'];
  for (let id of req) {
    const el = document.getElementById(id);
    if (!el || !el.value.trim()) { 
      el.style.borderColor='#ef476f'; setTimeout(()=>el.style.borderColor='#e0e0e0',2000); 
      return alert(translations[currentLang].alert_fill); 
    }
  }
  calculateService();
  
  const t = translations[currentLang];
  const summaryHtml = `
    <strong>${t.cleaning_type}:</strong> ${document.getElementById('invService').textContent}<br>
    <strong>${t.date}:</strong> ${document.getElementById('date').value}<br>
    <strong>${t.time}:</strong> ${document.getElementById('time').value}<br>
    <strong>${t.total_price}:</strong> ${currentTotal} ${t.currency}<br>
    ${isSubscriptionActive ? `<strong>${t.subscription_label}:</strong> ${currentSubscriptionName}<br>` : ''}
    ${promoApplied ? `<strong>${t.promo_discount}</strong> 20%<br>` : ''}
    <p style="margin-top:10px; color:#e67e22; font-size:14px;">${t.confirm_msg}</p>
  `;  document.getElementById('modalSummary').innerHTML = summaryHtml;
  document.getElementById('confirmationModal').style.display = 'flex';
}

function closeModal() { document.getElementById('confirmationModal').style.display = 'none'; }

function proceedToPage2() {
  closeModal();
  calculateService();
  updatePaymentUI();
  showPage('page2');
}

function applyPromo() {
  const code = document.getElementById('promoCode').value.trim().toUpperCase();
  const msgEl = document.getElementById('promoMessage');
  const t = translations[currentLang];
    if (code === 'WELCOMETCS') {
    promoApplied = true;
    msgEl.textContent = currentLang === 'ar' ? '✅ تم (20%)' : currentLang === 'fr' ? '✅ OK (20%)' : '✅ OK (20%)';
    msgEl.style.color = '#2ecc71';
  } else {
    promoApplied = false;
    msgEl.textContent = currentLang === 'ar' ? '❌ خطأ' : currentLang === 'fr' ? '❌ Erreur' : '❌ Error';
    msgEl.style.color = '#ef476f';
  }
  calculateService();
}

function preloadLogo() {
  return new Promise(resolve => {
    const img = new Image();
    img.src = 'https://i.imgur.com/qMAE2mz.png';
    img.onload = resolve;
    img.onerror = resolve;
  });
}

async function confirmBooking() {
  if (currentMethod === 'card') { alert(translations[currentLang].pay_card); return; }
  
  const phone = document.getElementById('phone').value.trim();
  if (!/^(2126|2127)\d{8}$/.test(phone)) {
    alert(currentLang === 'ar' ? 'يرجى إدخال رقم الهاتف بالصيغة الصحيحة: 2126 أو 2127 متبوعة بـ 8 أرقام' : 'Please enter phone in international format: 2126 or 2127 followed by 8 digits');
    return;
  }
  
  await preloadLogo();
  
  const t = translations[currentLang];  const orderId = 'ORD-' + Date.now().toString().slice(-6);
  const floors = document.getElementById('floors').value;
  const area = document.getElementById('area').value;
  const type = document.getElementById('cleaningType').value;
  const half = Math.round(currentTotal / 2);
  const areaUnit = currentLang === 'ar' ? 'م²' : 'm²';
  const today = new Date().toLocaleDateString();
  const eventSubType = document.getElementById('eventSubType')?.value;
  const otherInfo = document.getElementById('otherInfo').value.trim();
  
  fillInvoiceData(orderId, today, area, areaUnit, floors, type, eventSubType, half, otherInfo);
  
  const el = document.getElementById('invoiceTemplate');
  el.style.display = 'block';
  try {
    const canvas = await html2canvas(el, { scale: 2, backgroundColor: '#ffffff', width: 794, height: 1123, useCORS: true, allowTaint: true, logging: false });
    const link = document.createElement('a'); link.download = `Facture_${orderId}.png`; link.href = canvas.toDataURL('image/png'); link.click();
  } catch(e) { console.error('Image error:', e); }
  el.style.display = 'none';

  const formData = new FormData();
  formData.append('_subject', `طلب تنظيف جديد - ${orderId}`);
  formData.append('order_id', orderId);
  formData.append('client_name', `${document.getElementById('fullName').value} ${document.getElementById('lastName').value}`);
  formData.append('client_phone', phone);
  formData.append('client_address', document.getElementById('address').value);
  formData.append('service_type', document.getElementById('invService').textContent);
  formData.append('area', `${area} ${areaUnit}`);
  formData.append('floors', floors);
  formData.append('workers', currentWorkers);
  formData.append('total_price', `${currentTotal} DH`);
  formData.append('booking_date', `${document.getElementById('date').value} | ${document.getElementById('time').value}`);
  
  const paymentMethodText = currentMethod === 'transfer' ? t.pay_transfer : 
                            currentMethod === 'card' ? t.pay_card : t.pay_after;
  formData.append('payment_method', paymentMethodText);
  
  formData.append('notes', otherInfo || 'لا توجد');
  formData.append('subscription', isSubscriptionActive ? currentSubscriptionName : 'بدون');
  
  let cleanPhone = phone.replace(/\D/g, '');
  if (cleanPhone.startsWith('0') && cleanPhone.length === 10) cleanPhone = '212' + cleanPhone.substring(1);
  formData.append('client_whatsapp', `https://wa.me/${cleanPhone}`);
  
  // ✅ إضافة الموقع الجغرافي
  const mapLat = document.getElementById('mapLat').value;
  const mapLng = document.getElementById('mapLng').value;
  let locationLink = currentLang === 'ar' ? 'غير محدد' : currentLang === 'fr' ? 'Non défini' : 'Not specified';
  if (mapLat && mapLng) {
    locationLink = `https://www.google.com/maps?q=${mapLat},${mapLng}`;  }
  formData.append('location', locationLink);
  
  formData.append('_next', window.location.href);

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      alert(currentLang === 'ar' ? '✅ تم إرسال طلبك بنجاح! تم تحميل الفاتورة. سنتصل بك قريباً.' : '✅ Your order has been sent successfully! Invoice downloaded. We will contact you soon.');
      resetForm();
      showPage('page1');
    } else {
      const result = await response.json();
      throw new Error(result.errors?.[0]?.message || 'Failed to send');
    }
  } catch (error) {
    console.error('Formspree Error:', error);
    alert(currentLang === 'ar' ? `⚠️ حدث خطأ أثناء الإرسال: ${error.message}\nتم تحميل الفاتورة محلياً.` : `⚠️ Error sending: ${error.message}\nInvoice downloaded locally.`);
  }
}

async function generateDevis() {
  await preloadLogo();
  const t = translations[currentLang];
  const orderId = 'DEVIS-' + Date.now().toString().slice(-6);
  const floors = document.getElementById('floors').value;
  const area = document.getElementById('area').value;
  const type = document.getElementById('cleaningType').value;
  const areaUnit = currentLang === 'ar' ? 'م²' : 'm²';
  const today = new Date().toLocaleDateString();
  const eventSubType = document.getElementById('eventSubType')?.value;
  const otherInfo = document.getElementById('otherInfo').value.trim();

  const invTitleEl = document.getElementById('invTitle');
  const originalTitle = invTitleEl.textContent;
  invTitleEl.textContent = t.devis_title || 'Devis';

  const devisNotice = document.getElementById('devisNotice');
  devisNotice.style.display = 'block';

  fillInvoiceData(orderId, today, area, areaUnit, floors, type, eventSubType, 0, otherInfo);
  const el = document.getElementById('invoiceTemplate');
  
  el.style.display = 'block';
  el.style.position = 'fixed';  el.style.left = '0';
  el.style.top = '0';
  el.style.zIndex = '-9999';
  el.style.opacity = '1';

  await new Promise(resolve => setTimeout(resolve, 200));

  try {
    const canvas = await html2canvas(el, {
      scale: 2,
      backgroundColor: '#ffffff',
      useCORS: true,
      allowTaint: true,
      logging: false,
      width: 794,
      height: el.scrollHeight
    });
    const link = document.createElement('a');
    link.download = `Devis_${orderId}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch(e) {
    console.error('Devis error:', e);
    alert(currentLang === 'ar' ? 'حدث خطأ أثناء تحميل عرض السعر' : 'Error generating Devis');
  }

  el.style.display = 'none';
  el.style.position = '';
  el.style.left = '';
  el.style.top = '';
  el.style.zIndex = '';
  el.style.opacity = '';
  invTitleEl.textContent = t.invoice_title;
  devisNotice.style.display = 'none';
}

function fillInvoiceData(orderId, today, area, areaUnit, floors, type, eventSubType, half, otherInfo) {
  const t = translations[currentLang];
  document.getElementById('invBasePrice').textContent = basePrice + ' DH';
  document.getElementById('invOrderId').textContent = '#' + orderId;
  document.getElementById('invDate').textContent = today;
  document.getElementById('invClient').textContent = document.getElementById('fullName').value + ' ' + document.getElementById('lastName').value;
  document.getElementById('invPhone').textContent = document.getElementById('phone').value;
  document.getElementById('invAddress').textContent = document.getElementById('address').value;
  document.getElementById('invArea').textContent = area + ' ' + areaUnit;
  document.getElementById('invFloors').textContent = floors;
  document.getElementById('invWorkers').textContent = currentWorkers;
  
  const invSubTypeRow = document.getElementById('invSubTypeRow');
  if (isSubscriptionActive) { invSubTypeRow.style.display = ''; document.getElementById('invSubType').textContent = currentSubscriptionName; } else { invSubTypeRow.style.display = 'none'; }  
  const invExtraCarpetsRow = document.getElementById('invExtraCarpetsRow');
  const invExtraSofaRow = document.getElementById('invExtraSofaRow');
  const invExtraWindowsRow = document.getElementById('invExtraWindowsRow');
  
  if (type === 'basic') {
    if (document.getElementById('extraCarpets').checked) {
      invExtraCarpetsRow.style.display = '';
      const qty = parseInt(document.getElementById('carpetsQuantity').value) || 1;
      document.getElementById('invExtraCarpetsPrice').textContent = `+${79 * qty} DH`;
    } else { invExtraCarpetsRow.style.display = 'none'; }
    
    if (document.getElementById('extraSofa').checked) {
      invExtraSofaRow.style.display = '';
      const qty = parseInt(document.getElementById('sofaQuantity').value) || 1;
      document.getElementById('invExtraSofaPrice').textContent = `+${49 * qty} DH`;
    } else { invExtraSofaRow.style.display = 'none'; }
    
    if (document.getElementById('extraWindows').checked) {
      invExtraWindowsRow.style.display = '';
      const qty = parseInt(document.getElementById('windowsQuantity').value) || 1;
      document.getElementById('invExtraWindowsPrice').textContent = `+${39 * qty} DH`;
    } else { invExtraWindowsRow.style.display = 'none'; }
  } else {
    invExtraCarpetsRow.style.display = 'none'; invExtraSofaRow.style.display = 'none'; invExtraWindowsRow.style.display = 'none';
  }
  
  const invOtherInfoSection = document.getElementById('invOtherInfoSection');
  const invOtherInfoText = document.getElementById('invOtherInfoText');
  if (otherInfo) { invOtherInfoSection.style.display = 'block'; invOtherInfoText.textContent = otherInfo; } else { invOtherInfoSection.style.display = 'none'; }
  
  let timeStr = document.getElementById('time').value;
  if (type === 'events') {
    if (eventSubType === 'during_day') timeStr = '09:00-21:00';
    else if (eventSubType === 'during_night') timeStr = '19:00-07:00';
  }
  document.getElementById('invSchedule').textContent = document.getElementById('date').value + ' | ' + timeStr;
  document.getElementById('invTotal').textContent = currentTotal + ' DH';
  document.getElementById('stampRectDate').textContent = today;
  
  const invSubRow = document.getElementById('invSubRow');
  const invPromoRow = document.getElementById('invPromoRow');
  if (isSubscriptionActive) { invSubRow.style.display = 'flex'; document.getElementById('invSubDisc').textContent = '-' + subscriptionDiscount + ' DH'; } else invSubRow.style.display = 'none';
  if (promoApplied) { invPromoRow.style.display = 'flex'; document.getElementById('invPromoDisc').textContent = '-' + promoDiscount + ' DH'; } else invPromoRow.style.display = 'none';
  
  const paymentMethodText = currentMethod === 'transfer' ? t.pay_transfer : 
                            currentMethod === 'card' ? t.pay_card : t.pay_after;
  document.getElementById('invPaymentMethod').textContent = paymentMethodText;
  document.getElementById('invPaymentMethodRow').style.display = '';
    if (currentAmount === 'advance' && currentMethod !== 'after') {
    document.getElementById('invAdvanceRow').style.display = 'flex';
    document.getElementById('invRestRow').style.display = 'flex';
    document.getElementById('invNow').textContent = half + ' DH';
    document.getElementById('invRest').textContent = half + ' DH';
  } else {
    document.getElementById('invAdvanceRow').style.display = 'none';
    document.getElementById('invRestRow').style.display = 'none';
  }
  
  const invEventNotice = document.getElementById('invEventNotice');
  if (type === 'events') {
    invEventNotice.style.display = 'block';
    document.getElementById('invEventNoticeText').textContent = eventSubType === 'before' ? t.event_notice_before : t.event_notice_during;
  } else invEventNotice.style.display = 'none';
}

async function submitCancellation() {
  const orderId = document.getElementById('cancelOrderId').value;
  const clientName = document.getElementById('cancelClientName').value;
  const clientPhone = document.getElementById('cancelClientPhone').value;
  const reason = document.getElementById('cancelReason').value;
  const newDate = document.getElementById('newDate').value;
  const newTime = document.getElementById('newTime').value;
  const msg = document.getElementById('cancelMsg').value;
  
  if (!orderId.trim() || !clientName.trim() || !clientPhone.trim()) return alert(translations[currentLang].alert_fill);
  
  if (!/^(2126|2127)\d{8}$/.test(clientPhone)) {
    alert(currentLang === 'ar' ? 'يرجى إدخال رقم الهاتف بالصيغة الصحيحة: 2126 أو 2127 متبوعة بـ 8 أرقام' : 'Please enter phone in international format: 2126 or 2127 followed by 8 digits');
    return;
  }
  
  const t = translations[currentLang];
  
  document.getElementById('cancelInvOrderId').textContent = orderId;
  document.getElementById('cancelInvType').textContent = reason === 'cancel' ? (currentLang === 'ar' ? 'إلغاء' : currentLang === 'fr' ? 'Annulation' : 'Cancel') : (currentLang === 'ar' ? 'تغيير' : currentLang === 'fr' ? 'Modification' : 'Change');
  document.getElementById('cancelInvDate').textContent = new Date().toLocaleDateString();
  document.getElementById('cancelStampDate').textContent = new Date().toLocaleDateString();
  document.getElementById('cancelInvClient').textContent = clientName;
  document.getElementById('cancelInvPhone').textContent = clientPhone;
  document.getElementById('cancelInvReason').textContent = msg || (currentLang === 'ar' ? 'غير محدد' : currentLang === 'fr' ? 'Non spécifié' : 'Not specified');
  
  if (reason === 'reschedule' && newDate) {
    document.getElementById('cancelInvNewDateGroup').style.display = 'block';
    document.getElementById('cancelInvNewDate').textContent = `${newDate} - ${newTime}`;
  } else {
    document.getElementById('cancelInvNewDateGroup').style.display = 'none';
  }
    updateCancelTemplateLanguage();
  
  document.getElementById('cancelStamp').style.display = 'none';
  const template = document.getElementById('cancelTemplate');
  template.style.display = 'block';
  await new Promise(resolve => setTimeout(resolve, 300));
  document.getElementById('cancelStamp').style.display = 'block';
  
  try {
    const canvas = await html2canvas(template, { scale: 2, useCORS: true, allowTaint: true, backgroundColor: '#ffffff' });
    const link = document.createElement('a'); link.download = `Cancellation_${orderId}.png`; link.href = canvas.toDataURL('image/png'); link.click();
  } catch(e) { console.error('Cancel template error:', e); }
  template.style.display = 'none';
  
  const formData = new FormData();
  formData.append('_subject', `طلب إلغاء/تغيير - ${orderId}`);
  formData.append('order_id', orderId);
  formData.append('client_name', clientName);
  formData.append('client_phone', clientPhone);
  formData.append('cancellation_type', reason === 'cancel' ? 'إلغاء' : 'تغيير موعد');
  formData.append('reason', msg || 'غير محدد');
  if (reason === 'reschedule' && newDate) {
    formData.append('new_date', `${newDate} - ${newTime}`);
  }
  
  let cleanPhone = clientPhone.replace(/\D/g, '');
  if (cleanPhone.startsWith('0') && cleanPhone.length === 10) cleanPhone = '212' + cleanPhone.substring(1);
  formData.append('client_whatsapp', `https://wa.me/${cleanPhone}`);
  
  formData.append('_next', window.location.href);

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      alert(translations[currentLang].alert_sent);
      showPage('page1');
    } else {
      const result = await response.json();
      throw new Error(result.errors?.[0]?.message || 'Failed to send');
    }
  } catch (error) {
    console.error('Formspree Error:', error);
    alert(currentLang === 'ar' ? `⚠️ حدث خطأ: ${error.message}` : `⚠️ Error: ${error.message}`);
  }
}
function submitComplaint() {
  const type = document.getElementById('complaintType').value;
  const msg = document.getElementById('complaintMsg').value;
  if (!msg.trim()) return alert(translations[currentLang].alert_fill);
  
  const formData = new FormData();
  formData.append('_subject', `شكوى - ${type}`);
  formData.append('complaint_type', type);
  formData.append('complaint_msg', msg);
  formData.append('client_name', document.getElementById('fullName').value || 'غير مسجل');
  formData.append('client_phone', document.getElementById('phone').value || 'غير مسجل');
  formData.append('_next', window.location.href);

  fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    body: formData,
    headers: { 'Accept': 'application/json' }
  }).then(() => {
    alert(translations[currentLang].alert_sent);
    document.getElementById('complaintMsg').value = '';
    showPage('page1');
  }).catch(err => {
    console.error('Complaint error:', err);
    alert('⚠️ فشل الإرسال');
  });
}

function sendJobApplication() {
  const req = ['jobFullName','jobLastName','jobAge','jobCity','jobWhatsApp'];
  for(let id of req) { const el=document.getElementById(id); if(!el || !el.value.trim()) return alert(translations[currentLang].alert_fill); }
  
  const jobWhatsApp = document.getElementById('jobWhatsApp').value.trim();
  if (!/^(2126|2127)\d{8}$/.test(jobWhatsApp)) {
    alert(currentLang === 'ar' ? 'يرجى إدخال رقم الواتساب بالصيغة الصحيحة: 2126 أو 2127 متبوعة بـ 8 أرقام' : 'Please enter WhatsApp in international format: 2126 or 2127 followed by 8 digits');
    return;
  }
  
  const t = translations[currentLang];
  
  const formData = new FormData();
  formData.append('_subject', 'طلب عمل جديد');
  formData.append('job_gender', document.getElementById('jobGender').value);
  formData.append('job_name', `${document.getElementById('jobFullName').value} ${document.getElementById('jobLastName').value}`);
  formData.append('job_age', document.getElementById('jobAge').value);
  formData.append('job_city', document.getElementById('jobCity').value);
  formData.append('job_experience', document.getElementById('jobExperience').value);
  
  let cleanPhone = jobWhatsApp.replace(/\D/g, '');
  if (cleanPhone.startsWith('0') && cleanPhone.length === 10) cleanPhone = '212' + cleanPhone.substring(1);  formData.append('job_whatsapp', `https://wa.me/${cleanPhone}`);
  
  formData.append('_next', window.location.href);

  fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    body: formData,
    headers: { 'Accept': 'application/json' }
  }).then(() => {
    alert(t.alert_sent);
    resetForm();
  }).catch(err => {
    console.error('Job error:', err);
    alert('⚠️ فشل الإرسال');
  });
}

function resetForm() {
  document.querySelectorAll('input').forEach(el => { if(!['date','time'].includes(el.type)) el.value = ''; });
  document.querySelectorAll('select').forEach(el => el.selectedIndex = 0);
  document.getElementById('floors').value = '1';
  document.getElementById('promoCode').value = '';
  document.getElementById('promoMessage').textContent = '';
  document.getElementById('otherInfo').value = '';
  document.getElementById('mapLat').value = '';
  document.getElementById('mapLng').value = '';
  document.getElementById('mapStatus').textContent = '';
  document.getElementById('cleaningType').value = 'basic';
  document.getElementById('eventSubTypeGroup').style.display = 'none';
  document.getElementById('devisBtn').style.display = 'none';
  document.getElementById('subscriptionGroup').style.display = 'none';
  document.getElementById('extraServicesGroup').style.display = 'none';
  document.getElementById('extraCarpets').checked = false;
  document.getElementById('extraSofa').checked = false;
  document.getElementById('extraWindows').checked = false;
  document.getElementById('carpetsQtyDiv').style.display = 'none';
  document.getElementById('sofaQtyDiv').style.display = 'none';
  document.getElementById('windowsQtyDiv').style.display = 'none';
  promoApplied = false; isSubscriptionActive = false; currentSubscriptionName = '';
  
  const today = new Date();
  const afterTomorrow = new Date(today);
  afterTomorrow.setDate(today.getDate() + 2);
  const minDate = afterTomorrow.toISOString().split('T')[0];
  
  document.getElementById('date').min = minDate; 
  document.getElementById('date').value = minDate;
  document.getElementById('time').value = '09:00';
  
  currentMethod = 'transfer'; currentAmount = 'full'; currentTotal = 0; currentWorkers = 0;  selectMethod('transfer'); selectAmount('full');
  calculateService();
  showPage('page1');
}

document.addEventListener('DOMContentLoaded', () => {
  const today = new Date();
  const afterTomorrow = new Date(today);
  afterTomorrow.setDate(today.getDate() + 2);
  const minDate = afterTomorrow.toISOString().split('T')[0];
  
  document.getElementById('date').min = minDate; 
  document.getElementById('date').value = minDate;
  document.getElementById('time').value = '09:00';
  calculateService();
  selectMethod('transfer'); selectAmount('full');
});