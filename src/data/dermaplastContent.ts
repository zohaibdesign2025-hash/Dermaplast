export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface GallerySlide {
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface ServiceItem {
  en: string;
  ar: string;
}

export interface ServiceCategory {
  id: string;
  number: string;
  titleEn: string;
  titleAr: string;
  summary: string;
  detailSummary: string;
  image: string;
  items: ServiceItem[];
}

export interface ProcedureItem {
  id: string;
  number: string;
  title: string;
  titleEn?: string;
  shortDesc: string;
  shortDescEn?: string;
  description: string;
  descriptionEn?: string;
  bullets?: string[];
  pdfHref: string;
  imageSrc: string;
  imageAlt: string;
  isRtl?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#top', isExternal: false },
  { label: 'About Us', href: '#about', isExternal: false },
  {
    label: 'DTH Online Consultation',
    href: 'https://dermaplast.com.bh/dth-online.html',
    isExternal: true,
  },
  { label: 'Services', href: '#services', isExternal: false },
  { label: 'Procedures', href: '#procedures', isExternal: false },
  { label: 'Recruitment', href: '#recruitment', isExternal: false },
  { label: 'Rights & Responsibilities', href: '#rights', isExternal: false },
];

export const OPTION_TWO_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#top', isExternal: false },
  { label: 'About Us', href: '#about', isExternal: false },
  { label: 'Services', href: '#services', isExternal: false },
  { label: 'Procedures', href: '#procedures', isExternal: false },
  { label: 'Recruitment', href: '#recruitment', isExternal: false },
  { label: 'Rights & Responsibilities', href: '#rights', isExternal: false },
  { label: 'Contact Us', href: '#appointments', isExternal: false },
];

export const DTH_CONSULTATION_DATA = {
  heading: 'DTH Online Consultation',
  description:
    'Schedule a video online consultation directly with Dr. Tariq Hospital across Plastic Surgery or Dermatology departments.',
  externalHref: 'https://dermaplast.com.bh/dth-online.html',
  termsHref: 'https://dermaplast.com.bh/terms-and-conditions.html',
  departments: ['Plastic Surgery', 'Dermatology'],
  termsLabel:
    'I Agree to the Terms & Conditions for Video Online Consultation service offered by Derma Plast',
  smsConsentLabel:
    'I agree that any required prescription or other healthcare information may be sent to me by text message system (Whatsapp) or e-mail.',
  submitLabel: 'Submit & Proceed to payment',
};

export const CONTACT_NAV_ITEM: NavItem = {
  label: 'Contact Us',
  href: '#appointments',
  isExternal: false,
};

export const HERO_STRIP_ITEMS = [
  { num: '01', label: 'Plastic Surgery', href: '#services', serviceIndex: 0 },
  { num: '02', label: 'Laser Centre', href: '#services', serviceIndex: 1 },
  { num: '03', label: 'Dermatology', href: '#services', serviceIndex: 2 },
  { num: '04', label: 'Procedures', href: '#procedures', serviceIndex: null },
  { num: '05', label: 'Appointments', href: '#appointments', serviceIndex: null },
];

export const HERO_SLIDES: GallerySlide[] = [
  {
    src: '/assets/dermaplast/derma-1.jpg',
    alt: 'Dr. Tariq Hospital — Dermaplast Exterior Building',
    objectPosition: 'object-center',
  },
  {
    src: '/assets/dermaplast/derma-5.jpg',
    alt: 'Dermaplast Clinic Interior Corridor and Nursing Team',
    objectPosition: 'object-center',
  },
  {
    src: '/assets/dermaplast/drtariq-61.jpg',
    alt: 'Dermaplast Patient Reception and Care',
    objectPosition: 'object-top',
  },
  {
    src: '/assets/dermaplast/drtariq-8.jpg',
    alt: 'Dermaplast Laser Centre Treatment Suite',
    objectPosition: 'object-center',
  },
  {
    src: '/assets/dermaplast/drtariq-7.jpg',
    alt: 'Dr. Tariq Saeed Surgical Team',
    objectPosition: 'object-top',
  },
];

export const ABOUT_PILLARS = [
  {
    kicker: 'Since 1983',
    title: 'Surgical Fellowships',
    text: 'Royal College of Surgeons in Ireland & Edinburgh; higher Fellowships from Ireland and the University of Miami.',
  },
  {
    kicker: 'Mission',
    title: 'Client-Centered Care',
    text: 'Delivering plastic surgery, laser dermatology and allied services in a caring and compassionate environment.',
  },
  {
    kicker: 'Vision',
    title: 'Regional Leadership',
    text: 'Striving to be the number one choice for Plastic, Laser, Aesthetic or Dermatological services.',
  },
];

export const MISSION_VISION_HIGHLIGHTS = [
  {
    num: '01',
    title: 'Mission',
    description:
      'Dermaplast at Dr.Tariq hospital recognizes that its clients are the center of its universe. It embraces and adopts the highest standards and most contemporary science in delivering plastic surgery, laser dermatology and allied services to these clients in a caring and compassionate environment.',
  },
  {
    num: '02',
    title: 'Self-Confidence',
    description:
      'Dermaplast exists to assist clients in reaching their full potential in life through improving their self-image and self-confidence, and to promote the highest standard of treatment and care in Plastic Surgery and Aesthetic surgery in Bahrain and the surrounding region.',
  },
  {
    num: '03',
    title: 'Vision',
    description:
      'Dermaplast aims to be the number one choice for clients when they choose to consider Plastic, Laser, Aesthetic or Dermatological services, and to become a recognized leader in its field among its peers in the Arab region and beyond.',
  },
  {
    num: '04',
    title: 'Journey Towards Perfection',
    description:
      'Our organization wishes to recognize that the highest quality of care and service is never accidental, rather, it is a never ending journey towards perfection.',
  },
];

export const SERVICES_DATA = {
  heading: 'Services',
  buildingCaption: 'Dr. Tariq Hospital Building in Manama',
  buildingImage: '/assets/dermaplast/derma-2.jpg',
  categories: [
    {
      id: 'plastic-surgery',
      number: '01',
      titleEn: 'Plastic Surgery Services',
      titleAr: 'خدمات جراحات التجميل والتقويم',
      summary: 'Reconstructive and aesthetic surgical procedures led by Dr. Tariq Saeed.',
      detailSummary:
        'Led by Dr. Tariq Saeed since 1983, our surgical unit delivers aesthetic and reconstructive procedures including facial, breast, body contouring, hand surgery, and burn care to international JCI standards.',
      image: '/assets/dermaplast/drtariq-7.jpg',
      items: [
        { en: 'Eyelid surgery', ar: 'تجميل الجفون' },
        { en: 'Nose Surgery', ar: 'تجميل الأنف' },
        { en: 'Face lift', ar: 'عملية شد الوجه' },
        { en: 'Ear correction', ar: 'تقويم الأذن' },
        { en: 'Breast surgery', ar: 'تجميل الثدي' },
        { en: 'Abdominoplasty', ar: 'عمليات شد البطن' },
        { en: 'Removal of skin cancers', ar: 'إزالة سرطانات الجلد' },
        { en: 'Hand surgery', ar: 'جراحة اليد' },
        { en: 'Burns treatment', ar: 'معالجة الحروق' },
        { en: 'Liposuction', ar: 'شفط الدهون' },
        { en: 'Fat injection', ar: 'حقن الدهون' },
        { en: 'Liposculpture', ar: 'عمليات تجميل البطن' },
      ],
    },
    {
      id: 'laser',
      number: '02',
      titleEn: 'Laser Services',
      titleAr: 'خدمات قسم الليزر',
      summary: 'Dedicated Laser Centre treatments for hair removal, rejuvenation, and scars.',
      detailSummary:
        'Our specialized Laser Centre provides targeted, non-invasive treatments for long-term laser hair removal, clinical skin rejuvenation, and advanced laser scar reduction in a safe clinical setting.',
      image: '/assets/dermaplast/drtariq-8.jpg',
      items: [
        { en: 'Laser hair removal', ar: 'إزالة الشعر بالليزر' },
        { en: 'Laser rejuvenation', ar: 'تجميل البشرة بالليزر' },
        { en: 'Laser scar treatment', ar: 'علاج الندبات بالليزر' },
      ],
    },
    {
      id: 'dermatology',
      number: '03',
      titleEn: 'Dermatology Services',
      titleAr: 'خدمات قسم الجلدية',
      summary: 'Non-surgical facial rejuvenation, fillers, HIFU, HydraFacial, and skin care.',
      detailSummary:
        'Comprehensive clinical and cosmetic dermatology covering non-surgical facial rejuvenation, anti-wrinkle treatments, dermal fillers, HIFU lifting, HydraFacial, PRP, and tailored hair and skin therapies.',
      image: '/assets/dermaplast/derma-5.jpg',
      items: [
        { en: 'Facial rejuvenation', ar: 'تجميل البشرة' },
        { en: 'Anti-wrinkle treatment', ar: 'علاج للتجاعيد' },
        { en: 'Mesotherapy', ar: 'ميزوثيرابي' },
        { en: 'Fillers', ar: 'حقن ريستالين' },
        { en: 'Skin peeling', ar: 'تقشير الجلد' },
        { en: 'Microdermabrasion', ar: 'التقشير بالكرستال' },
        { en: 'Acne treatment', ar: 'علاج حب الشباب' },
        { en: 'Cosmetic dermatology', ar: 'علاج أمراض وتجميل الجلد' },
        { en: 'Fat freezing', ar: 'تجميد الدهون' },
        { en: 'HydraFacial', ar: 'هيدرافيشل' },
        { en: 'Non - surgical body contouring', ar: 'شد الجسم الغير الجراحي' },
        { en: 'Non - surgical Facelift (HIFU)', ar: 'هايفو- شد الوجه الغير الجراحي' },
        { en: 'Hair treatment', ar: 'علاج الشعر' },
        { en: 'PRP', ar: 'البلازما' },
      ],
    },
  ] as ServiceCategory[],
};

export const PROCEDURES_DATA = {
  heading: 'Procedures',
  viewMoreLabel: 'View more',
  items: [
    {
      id: 'breast-augmentation',
      number: '01',
      title: 'Breast Augmentation',
      shortDesc: 'Surgical placement of breast implants to increase fullness, projection, and symmetry.',
      description:
        'Breast augmentation is the surgical placement of breast implants to increase fullness and projection of the breasts or to improve symmetry of the breasts. Clinically referred to as augmentation mammaplasty, the procedure is used to:',
      bullets: [
        'Enlarge a naturally small breast, most commonly the result of heredity.',
        'Restore breast volume lost following pregnancy, as a result of breast-feeding or due to weight loss.',
        'Achieve better symmetry when breasts are moderately disproportionate in size and shape.',
      ],
      pdfHref: 'https://dermaplast.com.bh/assets/pdf/Breast_Augmentation_en_Web.pdf',
      imageSrc: '/assets/dermaplast/breast_augmentation_en.jpg',
      imageAlt: 'Breast Augmentation brochure — Dermaplast',
    },
    {
      id: 'cosmetic-eyelid-surgery',
      number: '02',
      title: 'Cosmetic Eyelid Surgery',
      shortDesc: 'Blepharoplasty to improve upper eyelids, lower eyelids, or both.',
      description:
        'Cosmetic eyelid surgery, technically called blepharoplasty, is a surgical procedure to improve the appearance of the upper eyelids, lower eyelids, or both. Specifically, eyelid surgery can treat:',
      bullets: [
        'Loose or sagging skin that creates folds or hides the natural contour of the upper eyelid.',
        'Excess skin that hangs down from the upper eyelid, sometimes impairing vision.',
        'Excess fatty deposits that appear as puffiness in the upper eyelids.',
        'Bags under the eyes.',
        'Droopiness of the lower eyelids, showing white below the iris.',
        'Excess skin and fine wrinkles of the lower eyelid.',
      ],
      pdfHref: 'https://dermaplast.com.bh/assets/pdf/Eyelid_en_Web.pdf',
      imageSrc: '/assets/dermaplast/eyelid_en.jpg',
      imageAlt: 'Cosmetic Eyelid Surgery brochure — Dermaplast',
    },
    {
      id: 'gynaecomastia-en',
      number: '03',
      title: 'Gynaecomastia',
      shortDesc: 'Treatment for male breast overdevelopment affecting one or both breasts.',
      description:
        'Gynaecomastia is a medical term that comes from the Greek words for “ women-like breasts ”. Though this oddly named condition is rarely talked about, it’s actually quite common. Gynaecomastia affects an estimated 40 to 60 percent of men. It may affect only one breast or both. Though certain drugs and medical problems have been linked with male breast overdevelopment, there is no known cause in the vast majority of cases.',
      pdfHref: 'https://dermaplast.com.bh/assets/pdf/Gynaecomastia_en_Web.pdf',
      imageSrc: '/assets/dermaplast/gynaecomastia_en.jpg',
      imageAlt: 'Gynaecomastia brochure — Dermaplast',
    },
    {
      id: 'gynaecomastia-ar',
      number: '04',
      title: 'الجاينيكوماستيا',
      titleEn: 'Gynaecomastia (Arabic Brochure)',
      shortDesc: 'معلومات طبية متكاملة حول الجاينيكوماستيا باللغة العربية.',
      shortDescEn: 'Comprehensive medical brochure on Gynaecomastia available in Arabic.',
      description:
        '"الجاينيكوماستيا" هو مصطلح طبي مشتق من كلمة يونانية معناها باللغة العربية " الثدي الذي يشبه ثدي النساء". وبالرغم من قلة التطرق إلى هذه الحالة ذات التسمية الغريبة و مناقشتها علناً، إلا أنها في الواقع منتشرة جداً فهي تصيب أحد الثديين أو كلاهما لما يقارب من ٤٠ - ٦٠٪ من الرجال.',
      descriptionEn:
        'A patient guide on Gynaecomastia explaining causes, prevalence (affecting an estimated 40 to 60 percent of men in one or both breasts), and treatment options—available as a downloadable Arabic PDF brochure.',
      pdfHref: 'https://dermaplast.com.bh/assets/pdf/Gynaecomastia_ar_Web.pdf',
      imageSrc: '/assets/dermaplast/gynaecomastia_ar.jpg',
      imageAlt: 'Gynaecomastia Arabic brochure — Dermaplast',
      isRtl: true,
    },
    {
      id: 'liposuction',
      number: '05',
      title: 'Liposuction',
      shortDesc: 'Lipoplasty removing excess fat deposits from body, face, and neck.',
      description:
        'Liposuction, aslo called lipoplasty or suction-assisted lipectomy, removes deposits of excess fat from specific areas of your body or from your face and neck, For example, it can slim your hips and thighs, flatten your abdomen, shape your calves and ankles, or eliminate a double chin.',
      pdfHref: 'https://dermaplast.com.bh/assets/pdf/Liposuction_en_Web.pdf',
      imageSrc: '/assets/dermaplast/liposuction_en.jpg',
      imageAlt: 'Liposuction brochure — Dermaplast',
    },
    {
      id: 'rhinoplasty',
      number: '06',
      title: 'Rhinoplasty',
      shortDesc: 'Aesthetic surgery of the nose for natural harmony with facial features.',
      description:
        'Aesthetic (cosmetic) surgery of the nose, also called rhinoplasty, can improve the shape, size and general appearance of your nose. The goal is a nose that looks natural and achieves a harmonious balance with your other facial features.',
      pdfHref: 'https://dermaplast.com.bh/assets/pdf/Rhinoplasty_en_Web.pdf',
      imageSrc: '/assets/dermaplast/rhinoplasty_en.jpg',
      imageAlt: 'Rhinoplasty brochure — Dermaplast',
    },
  ] as ProcedureItem[],
};

export const RECRUITMENT_DATA = {
  heading: 'Recruitment',
  intro: 'We are currently recruiting for the following positions:',
  positions: [
    'Plastic Surgeons',
    'Dermatologists',
    'Anaesthesiologist',
    'Pharmacist',
    'Pharmacy Assistant - Bahraini',
    'Staff Nurses',
  ],
  submitIntro: 'Please submit your CV and Photograph to:',
  address: 'Dr. Tariq Hospital P.O. Box 32234, Manama, Kingdom of Bahrain',
  telephone: '+973 17 822873',
  fax: '+973 17 822899',
  emails: ['tariplas@batelco.com.bh', 'tariplas01@gmail.com'],
  imageSrc: '/assets/dermaplast/drtariq-61.jpg',
  imageAlt: 'Dermaplast Recruitment — Dr. Tariq Hospital Team',
};

export const RIGHTS_DATA = {
  heading: 'Patient and Family Rights & Responsibilities',
  arabicHref: 'https://dermaplast.com.bh/ar/rights.html',
  arabicLabel: 'عربى',
  imageSrc: '/assets/dermaplast/derma-2.jpg',
  imageAlt: 'Dr. Tariq Hospital Building in Manama',
  rightsHeading: 'A Patient of Dr. Tariq Hospital has the following rights:',
  rights: [
    'To know the mission statement of the Hospital and type of services that we provide.',
    'To be treated with dignity and respect, consistent with professional standards for all patients regardless of manner of payment, race, sex, nationality, religion, culture, disability or any other factor.',
    'To be treated to the highest professional standards.',
    'To receive care that is considerate and respectful of the patient’s personal values and beliefs.',
    'To receive healthcare on the basis of clinical need and have assessment and management of pain if appropriate.',
    'To receive full information on their condition, care, treatment and aftercare, in terms that are free from professional jargon and verbal translations in order that the patient can fully understand.',
    'Upon request to receive a brief medical report as per the policies and procedures of Dr. Tariq Hospital (DTH).',
    'To refuse medical advice/treatment and to be informed of any medical consequences and risks of refusing advice/treatment provided.',
    'To privacy during examination, procedures, clinical care/treatment and to know who is in attendance and the purpose of those in attendance.',
    'To informed consent for treatment, procedures and interventions, as per NHRA & MOH Consent Policy.',
    'To receive information about any proposed treatment and to be told if there are any alternatives available inside or outside the hospital and to seek another opinion.',
    'To have personal details and medical records kept fully confidential and protected from loss and misuse.',
    'To receive relevant, current and understandable information concerning their drugs and treatment.',
    'To decision making about the treatment options provided by the Hospital.',
    'To discuss and request information related to their specific drug therapy, possible adverse side effects and drug interactions.',
    'To be provided with Arabic/English verbal translations when necessary.',
    'To appropriate protection and reasonable safety, particularly if they are children, disabled, elderly or vulnerable.',
    'To be informed of all treatment options and related costs and expenses prior to making decisions.',
    'To receive information on making comments, suggestions or complaints to the Hospital, using the suggestion forms & patient experience surveys available in all departments of the Hospital. You may also contact the hospital complaint hotline on (+973)17822820 for further assistance.',
  ],
  responsibilitiesHeading:
    'A Patient of Dr. Tariq Hospital has the following responsibilities:',
  responsibilities: [
    'Present valid photo ID, and where applicable, insurance claim forms when they attend the facility.',
    'Follow the rules and regulations of the Hospital.',
    'Follow the treatment plan as outlined by the healthcare professional.',
    'Ask any questions if they are not clear about any aspect of the healthcare provided.',
    'Consider the rights and responsibilities of other patients and healthcare professionals.',
    'Show respect and courtesy to the staff.',
    'Avoid using abusive language and/or display unsocial behavior to other patients, visitors and staff.',
    'Give accurate information about personal details and past medical history, including current treatments, medications, history of allergy or allergic reaction to any medication.',
    'Safeguard any personal belongings brought inside the hospital during a visit/stay in the hospital.',
    'Inform the medical staff if you have any special requirements for discharge and be prepared to go home/other facility once medically discharged from the Hospital.',
    'Bear the consequences for your own actions if you decide not to follow the healthcare provider’s instructions and/or treatment plan and recommendations.',
    'Keep appointment timing (if applicable) and inform the Hospital in advance if you are unable to attend so that the appointment may be used for someone else in need.',
    'Be accountable for the payment of the services provided by the Hospital.',
  ],
  jciHeading: 'Contacting JCI (Joint Commission International)',
  jciIntro:
    'Dr. Tariq Hospital is proud to be JCI-accredited, which underscores our commitment to international healthcare standards. Should you feel that a patient safety event has occurred or that the hospital has not adhered to JCI standards, you are encouraged to report your concerns directly to JCI.',
  jciEmail: 'JCIQuality@jcrinc.com',
  jciBullets: [
    'Location where the concern or event occurred (required)',
    'Full name of the organization',
    'Organization’s full street address',
    'City and country',
    'Description of the concern or event (required)',
    'Date of the concern or event occurrence',
    'A brief narrative in English (if possible) describing the incident (limit 3 pages or 15,000 characters)',
  ],
  jciClosing:
    'Please refrain from including medical records, billing information, or personal documentation, as these items cannot be processed and will be securely destroyed upon receipt.',
};

export const HOMEPAGE_CONTENT = {
  heading: 'Welcome To Dermaplast',
  leadParagraph:
    'The single most important factor in the success of aesthetic (cosmetic) surgery is the surgeon you select and his team.',
  bioParagraph:
    'Dr. Tariq Saeed is the renowned Bahraini, Plastic, Aesthetic and Laser surgeon who has been in plastic surgery practice since 1983 and trained in Ireland, UK and the USA. Dr. Tariq holds fellowships in surgery from both the Royal College of Surgeons in Ireland and Edinburgh. He holds higher Fellowships in Plastic Surgery from Ireland and the University of Miami in the USA. Dr. Tariq served as an assistant professor of Surgery at the Arabian Gulf University in Bahrain and is an external examiner for the Royal College of Surgeons in Ireland.',
  viewMoreHref: 'https://dermaplast.com.bh/moreinfo-tariq.html',
  viewMoreLabel: 'View More',
  portraitSrc: '/assets/aistudio/Confident_Professional_in_Suit_dd25b6c4.png',
  portraitFallbackSrc: '/assets/dermaplast/dr_tariq.png',
  portraitAlt: 'Dr. Tariq Saeed — Plastic, Aesthetic and Laser Surgeon',
  logoDesktopSrc: '/assets/dermaplast/logo_new.png',
  logoMobileSrc: '/assets/dermaplast/logo_new_2.png',
  accreditations: [
    {
      name: 'Joint Commission International',
      src: '/assets/dermaplast/jci.png',
      href: 'https://www.jointcommissioninternational.org',
    },
    {
      name: 'NHRA Bahrain Accredited',
      src: '/assets/dermaplast/nhra.png',
      href: 'https://www.nhra.bh',
    },
  ],
  appointments: {
    heading: 'Appointments',
    rows: [
      { label: 'Telephone:', values: ['+973 17 822822'], type: 'tel' as const },
      { label: 'Laser Centre:', values: ['+973 17 822820', '+973 17 822821'], type: 'tel' as const },
      { label: 'Riyadat Branch:', values: ['+973 17 822131', '+973 17 822141'], type: 'tel' as const },
      { label: 'Fax:', values: ['+973 17 822899'], type: 'text' as const },
      { label: 'SMS:', values: ['+973 39108828'], type: 'sms' as const },
      {
        label: 'E-mail:',
        values: ['tariplas@batelco.com.bh', 'tariplas01@gmail.com'],
        type: 'email' as const,
      },
    ],
    website: 'www.dermaplast.com.bh',
    websiteHref: 'https://www.dermaplast.com.bh',
  },
  social: {
    heading: 'Connect with us',
    whatsappHref: 'https://wa.me/97333253583',
    instagramHref: 'https://www.instagram.com/dr_tariq_hospital/?hl=en',
  },
  footer: {
    copyright: 'Copyright © Dermaplast',
    rights: 'All rights reserved',
  },
};
