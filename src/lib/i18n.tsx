import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "fr" | "ar";

const fr = {
  nav: {
    home: "Accueil",
    about: "À propos",
    services: "Nos services",
    clinic: "Notre clinique",
    contact: "Contact",
    book: "Nous contacter",
    menu: "Ouvrir le menu",
    close: "Fermer le menu",
  },
  topbar: {
    address: "Boulevard des 20 mètres, Blida",
    hours: "Sur rendez-vous",
  },
  hero: {
    eyebrow: "Cabinet dentaire · Blida, Algérie",
    titleLead: "Votre sourire mérite",
    titleHighlight: "des soins d’exception.",
    subtitle:
      "Bienvenue chez Dr Ameur Dental Clinic, votre destination pour des soins dentaires professionnels au cœur de Blida.",
    primary: "Contactez-nous",
    secondary: "Découvrir la clinique",
    cardLocationTitle: "Nous trouver",
    cardLocation: "Boulevard des 20 mètres, Blida",
    cardBookingTitle: "Contact facile",
    cardBooking: "Par téléphone ou WhatsApp",
    cardCareTitle: "Soins attentifs",
    cardCare: "Une approche préventive et humaine",
    trust: ["Sur rendez-vous", "Blida centre", "Français · العربية"],
    imageAlt: "Salle de soins dentaires moderne et lumineuse",
  },
  about: {
    eyebrow: "À propos du cabinet",
    title: "Votre santé dentaire, notre priorité.",
    p1: "Dr Ameur Dental Clinic est un cabinet dentaire situé au cœur de Blida, en Algérie, sur le boulevard des 20 mètres. Nous accueillons nos patients dans un environnement moderne, propre et apaisant, pensé pour que chaque visite se déroule dans les meilleures conditions.",
    p2: "Notre approche repose sur l’écoute, la prévention et des explications claires : nous prenons le temps de comprendre vos besoins et de vous proposer des soins adaptés, dans le respect des règles d’hygiène et de sécurité.",
    bullets: [
      "Accueil chaleureux et écoute attentive",
      "Explications claires à chaque étape",
      "Un accès facile au cœur de Blida",
    ],
    cta: "Découvrir nos services",
    ctaSecondary: "Nous appeler",
    badgeTitle: "Dr Ameur Dental Clinic",
    badgeText: "Blida, Algérie",
    imageAlt: "Mur signalétique du cabinet Dr Ameur Dental Clinic à Blida",
    imageAltShort: "Intérieur du cabinet",
  },
  services: {
    eyebrow: "Nos services",
    title: "Des soins dentaires complets",
    subtitle:
      "Des consultations de routine aux soins esthétiques, chaque service est adapté à vos besoins et à votre confort.",
    learnMore: "En savoir plus",
    modalNote:
      "Les soins proposés sont définis lors de votre consultation. N’hésitez pas à nous contacter pour plus d’informations.",
    book: "Nous contacter",
    close: "Fermer",
    empty: "Les services seront bientôt disponibles.",
    loading: "Chargement des services…",
  },
  why: {
    eyebrow: "Pourquoi nous choisir",
    title: "Un cabinet pensé pour votre confort",
    subtitle:
      "Une expérience de soin simple, humaine et attentionnée, du premier appel jusqu’au suivi.",
    items: [
      {
        title: "Soins centrés sur le patient",
        text: "Nous prenons le temps de vous écouter et d’adapter chaque soin à vos besoins et à votre rythme.",
      },
      {
        title: "Un environnement accueillant",
        text: "Un cadre moderne, propre et apaisant, pour des visites plus sereines.",
      },
      {
        title: "Une attention constante à votre santé dentaire",
        text: "La prévention et le suivi régulier guident notre démarche au quotidien.",
      },
      {
        title: "Une situation pratique à Blida",
        text: "Le cabinet se trouve sur le boulevard des 20 mètres, facile d’accès.",
      },
      {
        title: "Une prise de rendez-vous simple",
        text: "Par téléphone ou sur WhatsApp, obtenez rapidement un créneau qui vous convient.",
      },
    ],
    featureTitle: "Un accueil pensé pour vous",
    featureText:
      "Dès votre arrivée, notre équipe vous accueille dans un espace calme et lumineux. Chaque étape de votre visite est expliquée simplement, pour que vous repartiez avec des réponses claires.",
  },
  gallery: {
    eyebrow: "Notre clinique",
    title: "Un cadre moderne et apaisant",
    subtitle:
      "Découvrez l’ambiance du cabinet : accueil, salles de soin et espaces pensés pour votre confort.",
    all: "Tous",
    note: "Certaines photographies sont des images d’illustration.",
    open: "Agrandir l’image",
    close: "Fermer la galerie",
    previous: "Image précédente",
    next: "Image suivante",
    empty: "La galerie sera bientôt disponible.",
    loading: "Chargement de la galerie…",
  },
  appointment: {
    eyebrow: "Rendez-vous",
    title: "Prêt à prendre soin de votre sourire ?",
    subtitle:
      "Remplissez le formulaire ci-dessous ou contactez-nous directement sur WhatsApp. Nous reviendrons vers vous pour confirmer votre rendez-vous.",
    name: "Nom et prénom",
    namePlaceholder: "Votre nom",
    phone: "Numéro de téléphone",
    phonePlaceholder: "0550 00 00 00",
    date: "Date souhaitée",
    time: "Heure souhaitée",
    message: "Votre message (facultatif)",
    messagePlaceholder: "Décrivez brièvement le motif de votre visite…",
    submit: "Envoyer la demande",
    whatsappSubmit: "Envoyer sur WhatsApp",
    sending: "Envoi en cours…",
    required: "Ce champ est requis",
    invalidPhone: "Veuillez saisir un numéro valide",
    invalidDate: "Veuillez choisir une date à venir",
    invalidTime: "Veuillez choisir une heure",
    successTitle: "Demande envoyée !",
    successText:
      "Merci {name}. Nous vous contacterons au {phone} pour confirmer votre rendez-vous.",
    successHint: "Vous pouvez aussi nous envoyer votre demande sur WhatsApp.",
    newRequest: "Nouvelle demande",
    errorTitle: "Une erreur est survenue",
    errorText:
      "Votre demande n’a pas pu être envoyée. Réessayez ou contactez-nous directement par téléphone.",
    sideTitle: "Préférez le contact direct ?",
    sideText:
      "Appelez-nous ou écrivez-nous sur WhatsApp : nous vous répondrons rapidement.",
    call: "Appeler maintenant",
    whatsapp: "Écrire sur WhatsApp",
    hours: "Horaires",
    address: "Adresse",
    privacy:
      "Vos informations servent uniquement à vous recontacter au sujet de votre rendez-vous.",
  },
  reviews: {
    eyebrow: "Avis de nos patients",
    title: "Ce que disent nos patients",
    subtitle:
      "Les avis ci-dessous sont rédigés par les visiteurs du site. Partagez votre expérience : elle sera visible par tous.",
    publishedLabel: "Avis publiés",
    averageLabel: "Note moyenne",
    empty: "Aucun avis pour le moment. Soyez le premier à partager votre expérience.",
    disclaimer: "Chaque avis est publié tel qu’il a été rédigé par son auteur.",
    formTitle: "Partager votre avis",
    formText: "Votre avis sera visible par tous les visiteurs du site.",
    nameLabel: "Votre nom",
    namePlaceholder: "Votre nom",
    reviewLabel: "Votre avis",
    reviewPlaceholder: "Racontez votre expérience au cabinet…",
    photoLabel: "Ajouter une photo (facultatif)",
    photoHint: "JPG, PNG ou WEBP — 2 Mo maximum.",
    removePhoto: "Retirer la photo",
    photoError: "Image impossible à charger (2 Mo maximum).",
    submit: "Publier mon avis",
    sending: "Publication…",
    successTitle: "Merci pour votre avis !",
    successText: "Votre avis a bien été publié et est désormais visible par tous.",
    another: "Ajouter un autre avis",
    errorText: "Votre avis n’a pas pu être publié. Réessayez.",
    requiredName: "Veuillez indiquer votre nom.",
    requiredText: "Veuillez rédiger votre avis.",
    like: "Utile",
    dislike: "Pas utile",
    ratingLabel: "Votre note",
    ratingHint: "Choisissez une note de 1 à 5 étoiles.",
  },
  hours: {
    title: "Horaires d’ouverture",
    open: "Ouvert",
    closed: "Fermé",
    closesAt: "Ferme à {time}",
    opensAt: "Ouvre à {time}",
    opensTomorrow: "Ouvre demain à {time}",
    todayLabel: "Aujourd’hui",
    days: {
      monday: "Lundi",
      tuesday: "Mardi",
      wednesday: "Mercredi",
      thursday: "Jeudi",
      friday: "Vendredi",
      saturday: "Samedi",
      sunday: "Dimanche",
    },
  },
  location: {
    eyebrow: "Nous trouver",
    title: "Notre clinique à Blida",
    subtitle: "Le cabinet se situe sur le boulevard des 20 mètres, au cœur de Blida.",
    address: "Adresse",
    phone: "Téléphone",
    whatsapp: "WhatsApp",
    email: "E-mail",
    hours: "Horaires",
    call: "Appeler maintenant",
    whatsappButton: "Écrire sur WhatsApp",
    directions: "Itinéraire",
    social: "Suivez-nous",
    mapTitle: "Carte indiquant l’emplacement de Dr Ameur Dental Clinic à Blida",
  },
  footer: {
    description:
      "Cabinet dentaire situé au cœur de Blida, sur le boulevard des 20 mètres. Des soins dentaires attentifs dans un environnement moderne et accueillant.",
    navigation: "Navigation",
    contact: "Contact",
    hours: "Horaires",
    legal: "Mentions légales",
    illustration: "Certaines photographies de la galerie sont des images d’illustration.",
    copyright: "© 2026 Dr Ameur Dental Clinic. Tous droits réservés.",
    backToTop: "Revenir en haut",
  },
  legal: {
    title: "Mentions légales",
    updated: "Dernière mise à jour : 8 décembre 2026",
    sections: [
      {
        title: "Éditeur du site",
        text: "Dr Ameur Dental Clinic — Boulevard des 20 mètres, Blida, Algérie. Téléphone : 028840863.",
      },
      {
        title: "Responsable de publication",
        text: "Dr Ameur Dental Clinic.",
      },
      {
        title: "Hébergement",
        text: "Le site est hébergé sur l’infrastructure Vercel.",
      },
      {
        title: "Propriété intellectuelle",
        text: "Les contenus présents sur ce site (textes, éléments graphiques, mise en page) sont destinés à la présentation du cabinet. Toute réutilisation sans accord préalable est interdite.",
      },
      {
        title: "Données personnelles",
        text: "Les informations saisies dans le formulaire de demande de rendez-vous (nom, numéro de téléphone, date et heure souhaitées, message) sont utilisées uniquement pour vous recontacter au sujet de votre demande. Elles ne sont ni vendues ni partagées avec des tiers.",
      },
      {
        title: "Cookies",
        text: "Ce site n’utilise pas de cookies publicitaires. Seul votre choix de langue est mémorisé dans votre navigateur.",
      },
      {
        title: "Contact",
        text: "Pour toute question relative à ces mentions, contactez le cabinet au 028840863 ou sur WhatsApp au 0559163476.",
      },
    ],
  },
  common: {
    retry: "Réessayer",
    loading: "Chargement…",
    error: "Impossible de charger ce contenu.",
    home: "Accueil",
  },
  notFound: {
    title: "Page introuvable",
    text: "La page que vous cherchez n’existe pas ou a été déplacée.",
    back: "Retour à l’accueil",
  },
};

type Translations = typeof fr;

const ar: Translations = {
  nav: {
    home: "الرئيسية",
    about: "من نحن",
    services: "خدماتنا",
    clinic: "عيادتنا",
    contact: "اتصل بنا",
    book: "تواصلوا معنا",
    menu: "فتح القائمة",
    close: "إغلاق القائمة",
  },
  topbar: {
    address: "شارع عشرين متراً، البليدة",
    hours: "بموعد مسبق",
  },
  hero: {
    eyebrow: "عيادة أسنان · البليدة، الجزائر",
    titleLead: "ابتسامتكم تستحق",
    titleHighlight: "عناية استثنائية.",
    subtitle:
      "مرحباً بكم في عيادة دكتور عمّور للأسنان، وجهتكم لرعاية أسنان احترافية في قلب البليدة.",
    primary: "تواصلوا معنا",
    secondary: "تعرّف على العيادة",
    cardLocationTitle: "أين نحن",
    cardLocation: "شارع عشرين متراً، البليدة",
    cardBookingTitle: "تواصل سهل",
    cardBooking: "عبر الهاتف أو واتساب",
    cardCareTitle: "رعاية مليئة بالاهتمام",
    cardCare: "نهج وقائي وإنساني",
    trust: ["بموعد مسبق", "قلب البليدة", "Français · العربية"],
    imageAlt: "غرفة علاج أسنان حديثة ومشرقة",
  },
  about: {
    eyebrow: "عن العيادة",
    title: "صحة أسنانكم، أولويتنا.",
    p1: "عيادة دكتور عمّور للأسنان هي عيادة أسنان تقع في قلب البليدة بالجزائر، على شارع عشرين متراً. نستقبل مرضانا في بيئة عصرية ونظيفة وهادئة، مصمَّمة لتكون كل زيارة في أفضل الظروف.",
    p2: "يقوم نهجنا على الاستماع والوقاية والشرح الواضح: نمنح أنفسنا الوقت لفهم احتياجاتكم واقتراح علاجات مناسبة، مع احترام قواعد النظافة والسلامة.",
    bullets: [
      "ترحيب دافئ واستماع منتبه",
      "شرح واضح في كل خطوة",
      "موقع سهل الوصول في قلب البليدة",
    ],
    cta: "تعرّف على خدماتنا",
    ctaSecondary: "اتصل بنا",
    badgeTitle: "عيادة دكتور عمّور للأسنان",
    badgeText: "البليدة، الجزائر",
    imageAlt: "جدول تعريفي داخل عيادة دكتور عمّور للأسنان في البليدة",
    imageAltShort: "داخل العيادة",
  },
  services: {
    eyebrow: "خدماتنا",
    title: "رعاية أسنان متكاملة",
    subtitle:
      "من الاستشارات الروتينية إلى العلاجات التجميلية، تُكيَّف كل خدمة حسب احتياجاتكم وراحتكم.",
    learnMore: "اعرف المزيد",
    modalNote:
      "تُحدَّد العلاجات المقترحة أثناء استشارتكم. لا تترددوا في الاتصال بنا للمزيد من المعلومات.",
    book: "تواصلوا معنا",
    close: "إغلاق",
    empty: "ستتوفر الخدمات قريباً.",
    loading: "جارٍ تحميل الخدمات…",
  },
  why: {
    eyebrow: "لماذا نحن",
    title: "عيادة مصمَّمة لراحتكم",
    subtitle: "تجربة علاج بسيطة وإنسانية ومهتمة، من أول اتصال إلى المتابعة.",
    items: [
      {
        title: "رعاية تتمحور حول المريض",
        text: "نمنح أنفسنا الوقت للاستماع إليكم وتكييف كل علاج حسب احتياجاتكم ووتيرتكم.",
      },
      {
        title: "بيئة ترحيبية",
        text: "إطار عصري ونظيف وهادئ، لزيارات أكثر طمأنينة.",
      },
      {
        title: "اهتمام دائم بصحة أسنانكم",
        text: "الوقاية والمتابعة المنتظمة يوجّهان نهجنا يومياً.",
      },
      {
        title: "موقع عملي في البليدة",
        text: "تقع العيادة على شارع عشرين متراً، سهلة الوصول.",
      },
      {
        title: "حجز موعد بسيط",
        text: "عبر الهاتف أو واتساب، احصلوا سريعاً على موعد يناسبكم.",
      },
    ],
    featureTitle: "استقبال مصمَّم من أجلكم",
    featureText:
      "منذ وصولكم، يستقبلكم فريقنا في فضاء هادئ ومشرق. تُشرَح كل خطوة من زيارتكم ببساطة لتعودوا بأجوبة واضحة.",
  },
  gallery: {
    eyebrow: "عيادتنا",
    title: "إطار عصري وهادئ",
    subtitle:
      "اكتشفوا أجواء العيادة: الاستقبال وغرف العلاج والفضاءات المخصصة لراحتكم.",
    all: "الكل",
    note: "بعض الصور هي صور توضيحية.",
    open: "تكبير الصورة",
    close: "إغلاق المعرض",
    previous: "الصورة السابقة",
    next: "الصورة التالية",
    empty: "سيتوفر المعرض قريباً.",
    loading: "جارٍ تحميل المعرض…",
  },
  appointment: {
    eyebrow: "حجز موعد",
    title: "هل أنتم مستعدون للعناية بابتسامتكم؟",
    subtitle:
      "املأوا النموذج أدناه أو اتصلوا بنا مباشرة عبر واتساب. سنعود إليكم لتأكيد موعدكم.",
    name: "الاسم واللقب",
    namePlaceholder: "اسمكم",
    phone: "رقم الهاتف",
    phonePlaceholder: "0550 00 00 00",
    date: "التاريخ المطلوب",
    time: "الوقت المطلوب",
    message: "رسالتكم (اختياري)",
    messagePlaceholder: "صفوا باختصار سبب زيارتكم…",
    submit: "إرسال الطلب",
    whatsappSubmit: "إرسال عبر واتساب",
    sending: "جارٍ الإرسال…",
    required: "هذا الحقل مطلوب",
    invalidPhone: "يرجى إدخال رقم صحيح",
    invalidDate: "يرجى اختيار تاريخ قادم",
    invalidTime: "يرجى اختيار وقت",
    successTitle: "تم إرسال الطلب!",
    successText: "شكراً {name}. سنتواصل معكم على {phone} لتأكيد موعدكم.",
    successHint: "يمكنكم أيضاً إرسال طلبكم عبر واتساب.",
    newRequest: "طلب جديد",
    errorTitle: "حدث خطأ",
    errorText: "تعذّر إرسال طلبكم. أعدوا المحاولة أو اتصلوا بنا مباشرة.",
    sideTitle: "تفضلون التواصل المباشر؟",
    sideText: "اتصلوا بنا أو راسلونا على واتساب: سنجيبكم بسرعة.",
    call: "اتصلوا الآن",
    whatsapp: "راسلونا على واتساب",
    hours: "المواعيد",
    address: "العنوان",
    privacy: "تُستخدم معلوماتكم فقط للتواصل معكم بخصوص موعدكم.",
  },
  reviews: {
    eyebrow: "آراء مرضانا",
    title: "ماذا يقول مرضانا",
    subtitle:
      "الآراء أدناه يكتبها زوار الموقع. شاركونا تجربتكم وستكون مرئية للجميع.",
    publishedLabel: "الآراء المنشورة",
    averageLabel: "متوسط التقييم",
    empty: "لا توجد آراء بعد. كونوا أول من يشارك تجربته.",
    disclaimer: "يُنشر كل رأي كما كتبه صاحبه.",
    formTitle: "شاركوا رأيكم",
    formText: "سيكون رأيكم مرئياً لجميع زوار الموقع.",
    nameLabel: "اسمكم",
    namePlaceholder: "اسمكم",
    reviewLabel: "رأيكم",
    reviewPlaceholder: "احكوا تجربتكم في العيادة…",
    photoLabel: "أضيفوا صورة (اختياري)",
    photoHint: "JPG أو PNG أو WEBP — 2 ميغابايت كحد أقصى.",
    removePhoto: "إزالة الصورة",
    photoError: "تعذّر تحميل الصورة (2 ميغابايت كحد أقصى).",
    submit: "انشر رأيي",
    sending: "جارٍ النشر…",
    successTitle: "شكراً على رأيكم!",
    successText: "تم نشر رأيكم وهو الآن مرئي للجميع.",
    another: "إضافة رأي آخر",
    errorText: "تعذّر نشر رأيكم. أعدوا المحاولة.",
    requiredName: "يرجى كتابة اسمكم.",
    requiredText: "يرجى كتابة رأيكم.",
    like: "مفيد",
    dislike: "غير مفيد",
    ratingLabel: "تقييمكم",
    ratingHint: "اختر تقييماً من 1 إلى 5 نجوم.",
  },
  hours: {
    title: "مواعيد العمل",
    open: "مفتوح",
    closed: "مغلق",
    closesAt: "يغلق في {time}",
    opensAt: "يفتح في {time}",
    opensTomorrow: "يفتح غداً في {time}",
    todayLabel: "اليوم",
    days: {
      monday: "الاثنين",
      tuesday: "الثلاثاء",
      wednesday: "الأربعاء",
      thursday: "الخميس",
      friday: "الجمعة",
      saturday: "السبت",
      sunday: "الأحد",
    },
  },
  location: {
    eyebrow: "أين نجدنا",
    title: "عيادتنا في البليدة",
    subtitle: "تقع العيادة على شارع عشرين متراً، في قلب البليدة.",
    address: "العنوان",
    phone: "الهاتف",
    whatsapp: "واتساب",
    email: "البريد الإلكتروني",
    hours: "المواعيد",
    call: "اتصلوا الآن",
    whatsappButton: "راسلونا على واتساب",
    directions: "الاتجاهات",
    social: "تابعونا",
    mapTitle: "خريطة تُظهر موقع عيادة دكتور عمّور للأسنان في البليدة",
  },
  footer: {
    description:
      "عيادة أسنان في قلب البليدة، على شارع عشرين متراً. رعاية أسنان مليئة بالاهتمام في بيئة عصرية وترحيبية.",
    navigation: "التنقل",
    contact: "اتصل بنا",
    hours: "المواعيد",
    legal: "التنبيهات القانونية",
    illustration: "بعض صور المعرض هي صور توضيحية.",
    copyright: "© 2026 عيادة دكتور عمّور للأسنان. جميع الحقوق محفوظة.",
    backToTop: "العودة إلى الأعلى",
  },
  legal: {
    title: "التنبيهات القانونية",
    updated: "آخر تحديث: 8 ديسمبر 2026",
    sections: [
      {
        title: "ناشر الموقع",
        text: "عيادة دكتور عمّور للأسنان — شارع عشرين متراً، البليدة، الجزائر. الهاتف: 028840863.",
      },
      {
        title: "مسؤول النشر",
        text: "عيادة دكتور عمّور للأسنان.",
      },
      {
        title: "الاستضافة",
        text: "يُستضاف الموقع على بنية Vercel التحتية.",
      },
      {
        title: "الملكية الفكرية",
        text: "محتوى هذا الموقع (نصوص، عناصر رسومية، تصميم) مخصص لعرض العيادة. أي إعادة استخدام دون موافقة مسبقة غير مسموح بها.",
      },
      {
        title: "البيانات الشخصية",
        text: "تُستخدم المعلومات المُدخلة في نموذج حجز الموعد (الاسم، رقم الهاتف، التاريخ والوقت المطلوبان، الرسالة) حصراً للتواصل معكم بخصوص طلبكم، ولا تُباع ولا تُشارك مع أي طرف ثالث.",
      },
      {
        title: "ملفات تعريف الارتباط",
        text: "لا يستخدم هذا الموقع ملفات تعريف ارتباط إعلانية. يُحفظ فقط اختيار اللغة في متصفحكم.",
      },
      {
        title: "الاتصال",
        text: "لأي سؤال بخصوص هذه التنبيهات، اتصلوا بالعيادة على 028840863 أو عبر واتساب على 0559163476.",
      },
    ],
  },
  common: {
    retry: "إعادة المحاولة",
    loading: "جارٍ التحميل…",
    error: "تعذّر تحميل هذا المحتوى.",
    home: "الرئيسية",
  },
  notFound: {
    title: "الصفحة غير موجودة",
    text: "الصفحة التي تبحثون عنها غير موجودة أو تم نقلها.",
    back: "العودة إلى الرئيسية",
  },
};

export const translations: Record<Lang, Translations> = { fr, ar };
export type { Translations };

interface LanguageContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: Translations;
  setLang: (lang: Lang) => void;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "drameur-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "fr" || saved === "ar") return saved;
    } catch {
      /* storage unavailable */
    }
    return "fr";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggle = useCallback(() => setLangState((prev) => (prev === "fr" ? "ar" : "fr")), []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, dir: lang === "ar" ? "rtl" : "ltr", t: translations[lang], setLang, toggle }),
    [lang, setLang, toggle]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
