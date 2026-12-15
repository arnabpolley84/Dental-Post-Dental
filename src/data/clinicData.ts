export const CLINIC_INFO = {
  name: 'Dental Post Dental Clinic',
  shortName: 'Dental Post',
  bengaliName: 'ডেন্টাল পোস্ট ডেন্টাল ক্লিনিক',
  category: 'Dental Clinic',
  googleRating: '4.8',
  totalReviews: 22,
  phoneDisplay: '079808 79811',
  phoneHref: 'tel:+917980879811',
  whatsappNumber: '919798087981',
  address:
    'Dental Post Dental Clinic, 7, Purbachal Main Rd, Ramlal Bazar, Haltu, Kolkata, West Bengal 700078, India.',
  shortAddress: '7, Purbachal Main Rd, Ramlal Bazar, Haltu, Kolkata 700078',
  plusCode: 'G93P+VQ Kolkata, West Bengal',
  openingHours: 'Listed as Open 24 Hours on Google Maps',
  inclusivityNote: 'LGBTQ+ Friendly',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dental+Post+Dental+Clinic%2C+7%2C+Purbachal+Main+Road%2C+Haltu%2C+Kolkata+700078',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Dental+Post+Dental+Clinic,+7,+Purbachal+Main+Road,+Haltu,+Kolkata+700078&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const CLINIC_IMAGES = {
  hero: '/src/assets/images/hero_dental_smile_1797354470669.jpg',
  consultation: '/src/assets/images/dental_consultation_care_1797354469272.jpg',
  examination: '/src/assets/images/dental_problems_checkup_1797354470305.jpg',
  interior: '/src/assets/images/dental_clinic_interior_1797354471277.jpg',
  transformation: '/src/assets/images/smile_transformation_care_1797354470803.jpg',
  dentistPortrait: '/src/assets/images/dentist_portrait_clinic_1797354470312.jpg',
};

export interface TreatmentOption {
  id: string;
  name: string;
  description: string;
  guidanceNote: string;
  visualKey:
    | 'consultation'
    | 'root-canal'
    | 'implants'
    | 'whitening'
    | 'cleaning'
    | 'crowns'
    | 'cosmetic'
    | 'extraction'
    | 'pediatric'
    | 'orthodontics';
}

export const SUGGESTED_TREATMENTS: TreatmentOption[] = [
  {
    id: 'general-consultation',
    name: 'General Dental Consultation',
    description:
      'A routine oral assessment to discuss dental concerns, check teeth and gums, and understand suitable care pathways.',
    guidanceNote:
      'Ideal as a first visit for discomfort, routine checkups, or second opinions. Confirm consultation timings directly with the clinic.',
    visualKey: 'consultation',
  },
  {
    id: 'root-canal',
    name: 'Root Canal Treatment',
    description:
      'Endodontic care focused on addressing deep tooth infection or decay to help relieve pain and preserve the natural tooth.',
    guidanceNote:
      'Recommended only after clinical and radiographic assessment by a dentist. Confirm specific availability with the clinic.',
    visualKey: 'root-canal',
  },
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    description:
      'Fixed tooth replacement solutions designed to restore chewing function and support natural appearance for missing teeth.',
    guidanceNote:
      'Suitability depends on jawbone health and medical evaluation. Speak with the clinic to confirm implant consultation availability.',
    visualKey: 'implants',
  },
  {
    id: 'teeth-whitening',
    name: 'Teeth Whitening',
    description:
      'Supervised aesthetic care aimed at reducing surface staining and brightening tooth shade safely under dental guidance.',
    guidanceNote:
      'A dentist checks enamel and gum condition beforehand to confirm suitability. Confirm service availability with the clinic.',
    visualKey: 'whitening',
  },
  {
    id: 'cleaning-scaling',
    name: 'Dental Cleaning and Scaling',
    description:
      'Preventive removal of plaque and tartar buildup along the gumline to support fresher breath and healthier gums.',
    guidanceNote:
      'Routine professional cleanings complement daily brushing and flossing. Confirm scheduling directly with the clinic.',
    visualKey: 'cleaning',
  },
  {
    id: 'crowns-bridges',
    name: 'Dental Crowns and Bridges',
    description:
      'Custom restorative coverings and prosthetic bridges that protect weakened teeth or span gaps left by missing teeth.',
    guidanceNote:
      'Material selection and fit depend on clinical evaluation. Confirm restorative service options with the clinic.',
    visualKey: 'crowns',
  },
  {
    id: 'cosmetic-dentistry',
    name: 'Cosmetic Dentistry',
    description:
      'Personalized aesthetic dental options focused on harmony in tooth shape, shade, and overall smile confidence.',
    guidanceNote:
      'Treatment planning prioritizes natural appearance and tooth preservation. Confirm specific cosmetic options with the clinic.',
    visualKey: 'cosmetic',
  },
  {
    id: 'tooth-extraction',
    name: 'Tooth Extraction',
    description:
      'Careful removal of severely damaged, decayed, or problematic teeth with attention to patient comfort and aftercare.',
    guidanceNote:
      'Performed when a tooth cannot be restored comfortably or safely. Contact the clinic to confirm availability.',
    visualKey: 'extraction',
  },
  {
    id: 'pediatric-dentistry',
    name: 'Pediatric Dentistry',
    description:
      'Gentle, reassuring dental checkups and preventive guidance tailored for children and growing smiles.',
    guidanceNote:
      'Focuses on calm communication so young patients feel comfortable during dental visits. Confirm availability with the clinic.',
    visualKey: 'pediatric',
  },
  {
    id: 'orthodontic-treatment',
    name: 'Orthodontic Treatment',
    description:
      'Guided alignment care designed to address crowded, spaced, or misaligned teeth for better bite balance and hygiene.',
    guidanceNote:
      'Requires an orthodontic assessment to outline timeline and appliance options. Confirm availability directly with the clinic.',
    visualKey: 'orthodontics',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    number: '01',
    title: 'Patient-Centered Dental Care',
    description:
      'Every visit begins by listening carefully to your symptoms, comfort level, and personal dental goals before recommending next steps.',
  },
  {
    number: '02',
    title: 'Friendly and Supportive Environment',
    description:
      'A calm, reassuring atmosphere designed to ease dental anxiety for adults, seniors, and children alike.',
  },
  {
    number: '03',
    title: 'Clear Treatment Explanations',
    description:
      'Your findings and care choices are explained in straightforward, everyday language so you always understand what to expect.',
  },
  {
    number: '04',
    title: 'Personalized Dental Care Guidance',
    description:
      'Care plans and oral hygiene guidance are tailored to your specific dental condition rather than a one-size-fits-all routine.',
  },
  {
    number: '05',
    title: 'Focus on Patient Comfort',
    description:
      'Thoughtful pacing and gentle handling throughout your examination and treatment help make visits comfortable and manageable.',
  },
  {
    number: '06',
    title: 'Inclusive and Welcoming Environment',
    description:
      'Proudly welcoming to every patient in Kolkata, maintaining an LGBTQ+ friendly, respectful, and judgment-free space.',
  },
];

export const COMMON_DENTAL_PROBLEMS = [
  {
    title: 'Tooth Decay',
    description:
      'Enamel breakdown caused by plaque acids that can progress into cavities if not checked early.',
  },
  {
    title: 'Toothache',
    description:
      'Persistent or throbbing dental pain that often signals underlying decay, nerve irritation, or infection.',
  },
  {
    title: 'Gum Problems',
    description:
      'Swollen, tender, or bleeding gums during brushing may indicate early gingival inflammation.',
  },
  {
    title: 'Tooth Sensitivity',
    description:
      'Sharp discomfort triggered by hot, cold, or sweet foods due to worn enamel or exposed root surfaces.',
  },
  {
    title: 'Missing Teeth',
    description:
      'Gaps from lost teeth that can affect chewing comfort, speech, and neighboring tooth alignment.',
  },
  {
    title: 'Broken or Chipped Teeth',
    description:
      'Cracks or fractures from biting hard foods or injury that benefit from timely protective evaluation.',
  },
  {
    title: 'Discolored Teeth',
    description:
      'Surface stains or internal darkening that patients frequently ask about for aesthetic improvement.',
  },
  {
    title: 'Bad Breath',
    description:
      'Ongoing oral odor that may be linked to plaque buildup, gum concerns, or dry mouth.',
  },
];

export const CARE_PROCESS_STEPS = [
  {
    step: 'STEP 01',
    title: 'Initial Consultation and Dental Examination',
    description:
      "Understand the patient's concerns and assess their dental health through an unhurried, attentive examination.",
    image: CLINIC_IMAGES.consultation,
    imageAlt: 'Dentist consulting attentively with a patient at Dental Post Dental Clinic',
  },
  {
    step: 'STEP 02',
    title: 'Diagnosis and Treatment Discussion',
    description:
      'Explain the findings clearly and discuss appropriate treatment options, timelines, and questions before any step.',
    image: CLINIC_IMAGES.examination,
    imageAlt: 'Calm dental examination and clear diagnosis discussion',
  },
  {
    step: 'STEP 03',
    title: 'Dental Treatment',
    description:
      'Proceed with the agreed treatment plan following appropriate clinical assessment, with continuous attention to comfort.',
    image: CLINIC_IMAGES.interior,
    imageAlt: 'Clean modern consultation and dental treatment suite in Kolkata',
  },
  {
    step: 'STEP 04',
    title: 'Follow-Up and Dental Care Guidance',
    description:
      'Provide suitable aftercare instructions and practical oral hygiene recommendations to support lasting dental health.',
    image: CLINIC_IMAGES.transformation,
    imageAlt: 'Healthy confident smile supported by ongoing oral hygiene guidance',
  },
];

export const TRANSFORMATION_BENEFITS = [
  'Better Understanding of Dental Treatment Options',
  'Attention to Oral Health',
  'Personalized Treatment Planning',
  'Focus on Smile Aesthetics',
];

export const DENTAL_CARE_NEEDS = [
  {
    id: 'general-dental-care',
    title: 'General Dental Care',
    subtitle: 'Routine checkups, pain evaluation, and preventive oral hygiene guidance.',
    key: 'consultation' as const,
  },
  {
    id: 'cosmetic-dental-concerns',
    title: 'Cosmetic Dental Concerns',
    subtitle: 'Exploring tooth shade, minor aesthetic bonding, and smile harmony.',
    key: 'cosmetic' as const,
  },
  {
    id: 'tooth-replacement-options',
    title: 'Tooth Replacement Options',
    subtitle: 'Restoring missing teeth with personalized prosthetic or implant guidance.',
    key: 'implants' as const,
  },
  {
    id: 'gum-health',
    title: 'Gum Health',
    subtitle: 'Addressing bleeding gums, plaque buildup, and periodontal care.',
    key: 'cleaning' as const,
  },
  {
    id: 'pediatric-dental-care',
    title: 'Pediatric Dental Care',
    subtitle: 'Gentle, reassuring dental checkups for children and young smiles.',
    key: 'pediatric' as const,
  },
  {
    id: 'tooth-restoration',
    title: 'Tooth Restoration',
    subtitle: 'Protecting decayed, worn, or chipped teeth for daily comfort.',
    key: 'crowns' as const,
  },
];

export interface PatientReview {
  id: string;
  reviewer: string;
  quote: string;
  source: string;
}

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'review-1',
    reviewer: 'Rabin Mandal',
    quote:
      'I visited the doctor because my daughter Maya had a dental problem. The doctor was very friendly, kind, and highly experienced. He explained everything very clearly and spoke to us very nicely. We are very happy with the experience.',
    source: 'Google Review',
  },
  {
    id: 'review-2',
    reviewer: 'Amit Kumar Shaw',
    quote:
      'Mallik sir is an excellent and highly skilled dentist. He explains everything clearly and makes the treatment completely painless. It is the best dental clinic in this area.',
    source: 'Google Review',
  },
  {
    id: 'review-3',
    reviewer: 'Parthajit Sarkar',
    quote: 'This dental clinic is extremely good, I had a very good experience here.',
    source: 'Google Review',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How often should I visit a dentist?',
    answer:
      'Most dental professionals recommend visiting a dentist every six months for a routine checkup and cleaning. Depending on your gum health, sensitivity, or ongoing dental care, your dentist may suggest a schedule tailored to your needs.',
  },
  {
    question: 'What should I do if I have a toothache?',
    answer:
      'Rinse gently with lukewarm salt water, avoid chewing hard or very cold foods on the sore side, and avoid placing painkillers directly against the gum. Contact a dental clinic promptly so a dentist can assess the underlying cause.',
  },
  {
    question: 'Why is regular dental cleaning important?',
    answer:
      'Even with careful brushing and flossing, plaque can harden into tartar in hard-to-reach spots. Regular professional scaling removes buildup along the gumline, helping reduce gum inflammation and maintain fresher oral hygiene.',
  },
  {
    question: 'What is root canal treatment?',
    answer:
      'Root canal treatment is a dental procedure used when the soft inner pulp of a tooth becomes inflamed or infected due to deep decay or trauma. It cleans and seals the inner canals so the natural tooth can often be preserved.',
  },
  {
    question: 'Are dental implants suitable for everyone?',
    answer:
      'Suitability for dental implants depends on factors such as jawbone density, gum health, and overall medical history. A clinical examination and imaging help a dentist advise whether implants or another tooth replacement option is appropriate.',
  },
  {
    question: 'What causes tooth sensitivity?',
    answer:
      'Tooth sensitivity commonly occurs when enamel wears thin or gums recede, exposing microscopic tubules in the underlying dentin. Causes can include vigorous brushing, acidic foods, tooth grinding, or untreated cavities.',
  },
  {
    question: 'How can I maintain healthy teeth and gums?',
    answer:
      'Brush twice daily using fluoride toothpaste and a soft-bristled brush, clean between teeth daily, limit frequent sugary snacks, stay hydrated, and schedule routine dental evaluations before minor concerns grow.',
  },
  {
    question: 'How do I book a dental appointment?',
    answer:
      'You can submit an appointment enquiry using the form on this page—which prepares your details for WhatsApp confirmation—or call Dental Post Dental Clinic directly at 079808 79811.',
  },
  {
    question: 'Where is Dental Post Dental Clinic located?',
    answer:
      'The clinic is located at 7, Purbachal Main Rd, Ramlal Bazar, Haltu, Kolkata, West Bengal 700078, India (Google Plus Code: G93P+VQ Kolkata, West Bengal).',
  },
  {
    question: 'Is Dental Post Dental Clinic open 24 hours?',
    answer:
      'The Google Maps listing indicates 24-hour availability. Because consultation schedules and emergency availability can vary, we strongly recommend calling 079808 79811 in advance to confirm before visiting.',
  },
];
