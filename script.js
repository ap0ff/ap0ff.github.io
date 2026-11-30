const translations = {
  ar: {
    title: "ap0f — الموقع الرسمي",
    nav_about: "نبذة عني",
    nav_projects: "المشاريع",
    nav_contact: "تواصل",
    hero_status: "متاح للمشاريع والأفكار الجديدة",
    hero_hi: "أهلاً، أنا",
    hero_desc: "أصمم وأبني مواقع وأدوات ويب سريعة وعصرية، مع اهتمام بالتفاصيل وتجربة المستخدم النظيفة.",
    hero_btn_projects: "استعرض المشاريع",
    hero_btn_contact: "تواصل معي",
    about_title: "ما أعمل عليه",
    about_sub: "مسارات تقنية أساسية أركز عليها في مشاريعي.",
    skill1_title: "تطوير الواجهات",
    skill1_desc: "بناء صفحات سريعة ومتجاوبة مع كل الشاشات بتصميم حديث وأداء عالٍ.",
    skill2_title: "الأتمتة والسكربتات",
    skill2_desc: "تطوير أدوات Python وسكربتات ذكية تختصر الوقت وتنجز المهام المتكررة.",
    skill3_title: "إطلاق المشاريع",
    skill3_desc: "إعداد الاستضافة، الدومينات، والنشر التلقائي عبر GitHub بأبسط وأسرع شكل.",
    projects_title: "المشاريع",
    projects_sub: "نماذج جاهزة للتعديل — استبدلها بمشاريعك الحقيقية في أي وقت.",
    proj1_title: "الموقع الشخصي (ap0f)",
    proj1_desc: "موقع تعريفي سريع ثنائي اللغة مبني بـ HTML و CSS و JavaScript بدون مكتبات ثقيلة.",
    proj2_title: "أداة أتمتة",
    proj2_desc: "مساحة لعرض أحد مشاريعك البرمجية في بايثون أو الأدوات التي تطورها.",
    proj3_title: "مشروع قادم",
    proj3_desc: "بطاقة جاهزة لإضافة مشروعك القادم مع رابط مباشر للكود أو المعاينة.",
    contact_title: "تواصل وروابط",
    contact_desc: "تواصل معي أو تابع مشاريعي عبر الروابط التالية.",
    copy_link: "نسخ رابط الموقع",
    copied_msg: "تم نسخ الرابط بنجاح",
    footer_note: "مبني بـ HTML / CSS / JS"
  },
  en: {
    title: "ap0f — Official Site",
    nav_about: "About",
    nav_projects: "Projects",
    nav_contact: "Contact",
    hero_status: "Open to projects & collaborations",
    hero_hi: "Hi, I'm",
    hero_desc: "I design and build fast, modern websites and web tools with clean detail and smooth user experience.",
    hero_btn_projects: "View Projects",
    hero_btn_contact: "Get in Touch",
    about_title: "What I Focus On",
    about_sub: "Core technical areas I enjoy building with.",
    skill1_title: "Frontend Craft",
    skill1_desc: "Building fast, responsive interfaces tailored cleanly for desktop and mobile.",
    skill2_title: "Automation & Scripts",
    skill2_desc: "Writing practical Python tools and automations that eliminate repetitive work.",
    skill3_title: "Shipping & Hosting",
    skill3_desc: "Configuring domains, deployments, and clean workflows with GitHub.",
    projects_title: "Projects",
    projects_sub: "Starter cards ready to customize with your real repositories anytime.",
    proj1_title: "Personal Site (ap0f)",
    proj1_desc: "Bilingual static website built with pure HTML, CSS, and JavaScript.",
    proj2_title: "Automation Tool",
    proj2_desc: "Showcase slot for your Python scripts or developer utilities.",
    proj3_title: "Upcoming Project",
    proj3_desc: "Ready-to-edit card for linking your next project or live demo.",
    contact_title: "Links & Contact",
    contact_desc: "Reach out or follow my work through the links below.",
    copy_link: "Copy Site URL",
    copied_msg: "URL copied to clipboard",
    footer_note: "Built with HTML / CSS / JS"
  }
};

let currentLang = "ar";
const langBtn = document.getElementById("langToggle");
const menuBtn = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const copyBtn = document.getElementById("copyDomainBtn");
const toast = document.getElementById("toast");

document.getElementById("year").textContent = new Date().getFullYear();

function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = dict.title;
  langBtn.textContent = lang === "ar" ? "EN" : "AR";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

langBtn.addEventListener("click", () => {
  applyLanguage(currentLang === "ar" ? "en" : "ar");
});

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

copyBtn.addEventListener("click", async () => {
  const url = window.location.href.split("#")[0];
  try {
    await navigator.clipboard.writeText(url);
    showToast(translations[currentLang].copied_msg);
  } catch {
    showToast(url);
  }
});
