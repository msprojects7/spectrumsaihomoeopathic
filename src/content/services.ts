import { HealthcareService } from "@/types";

export const HEALTHCARE_SERVICES: HealthcareService[] = [
  {
    slug: "allergy",
    title: "Allergy",
    shortDescription:
      "Holistic allergy care through personalized homeopathic consultations to help reduce sensitivity to dust, pollen, food, and seasonal triggers.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/11-allergy.jpg",
    iconName: "Wind",
    overview: [
      "Allergies—whether respiratory, skin-related, or seasonal—occur when the immune system overreacts to everyday triggers such as dust mites, pollen, pet dander, or specific foods.",
      "At Spectrum Sai Homoeo, we take a detailed history of your triggers, seasonal patterns, and family predisposition to design an individualized homeopathic plan aimed at calming hypersensitivity.",
    ],
    keyFocusAreas: [
      "Allergic rhinitis, frequent sneezing, and nasal congestion",
      "Dust, pollen, and weather-change sensitivity",
      "Allergic skin hives (urticaria) and itching",
      "Food-triggered digestive or skin reactions",
    ],
    consultationProcess: [
      "Identification of environmental, seasonal, and dietary triggers",
      "Review of prior allergy testing or medical history",
      "Individualized constitutional prescription",
      "Practical trigger-avoidance strategies for home and work",
    ],
    medicalNote:
      "Severe allergic reactions (anaphylaxis, throat swelling, or acute breathing difficulty) require immediate emergency medical care.",
    relatedTreatmentSlugs: ["scalp-psoriasis", "autism-adhd"],
    relatedBlogSlugs: ["why-choose-homeopathy-for-childhood-asthma-treatment"],
    faqs: [
      {
        question: "Can homeopathy help with year-round dust allergies?",
        answer:
          "Yes, constitutional homeopathic care is commonly used to support immune balance and reduce the frequency and intensity of allergic episodes alongside practical dust-control measures.",
      },
    ],
  },
  {
    slug: "asthma",
    title: "Asthma",
    shortDescription:
      "Individualized homeopathic support for respiratory wellness, helping manage triggers and complement your ongoing asthma care plan.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/12-asthma.jpg",
    iconName: "Activity",
    overview: [
      "Asthma involves chronic airway inflammation that can lead to breathlessness, chest tightness, wheezing, and coughing—often triggered by allergens, cold air, pollutants, or respiratory infections.",
      "At Spectrum Sai Homoeo, we evaluate your lifestyle, lung function history (such as spirometry), triggers, and emotional well-being to tailor supportive homeopathic care for children and adults.",
    ],
    keyFocusAreas: [
      "Childhood and adult wheezing tendencies",
      "Weather-triggered or dust-induced cough and breathlessness",
      "Night-time chest tightness and recurrent colds",
      "Long-term respiratory resilience alongside medical follow-up",
    ],
    consultationProcess: [
      "Detailed respiratory, allergy, and family history review",
      "Evaluation of spirometry, peak flow, or chest reports",
      "Individualized homeopathic prescription matched to symptom patterns",
      "Breathing hygiene and allergen-reduction guidance",
    ],
    medicalNote:
      "Asthma is a serious respiratory condition. Always keep your prescribed rescue inhaler accessible and continue prescribed asthma medications unless your treating physician advises otherwise.",
    relatedTreatmentSlugs: ["autism-adhd"],
    relatedBlogSlugs: [
      "homeopathy-treatment-for-asthma",
      "why-choose-homeopathy-for-childhood-asthma-treatment",
    ],
    faqs: [
      {
        question: "Is homeopathy safe for children with asthma?",
        answer:
          "Homeopathic remedies are gentle and individualized for children. They are used alongside regular pediatric care and prescribed inhalers when needed.",
      },
    ],
  },
  {
    slug: "bones-and-joints",
    title: "Bones & Joints",
    shortDescription:
      "Personalized homeopathic care for knee pain, osteoarthritis, spondylosis, and joint stiffness to support mobility and comfort.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/13-bones-joints.jpg",
    iconName: "Bone",
    overview: [
      "Joint and musculoskeletal discomfort—from knee osteoarthritis and morning stiffness to cervical spondylosis and sports strains—can restrict your independence and quality of life.",
      "Our doctors assess joint function, lifestyle, and imaging reports (X-ray/MRI) to create a personalized homeopathic care plan paired with joint-friendly movement and nutrition.",
    ],
    keyFocusAreas: [
      "Knee osteoarthritis and stair-climbing discomfort",
      "Cervical and lumbar spondylosis",
      "Frozen shoulder and peri-arthritis",
      "Post-injury joint stiffness and recovery support",
    ],
    consultationProcess: [
      "Physical mobility assessment and medical history review",
      "Review of X-ray or MRI findings when available",
      "Constitutional homeopathic prescription",
      "Weight management, exercise, and hot/cold care guidance",
    ],
    medicalNote:
      "Sudden severe joint swelling, inability to bear weight, or fever with joint pain requires prompt orthopedic or emergency evaluation.",
    relatedTreatmentSlugs: [
      "knee-degeneration-oa",
      "spondylosis-cervical-lumbar",
      "frozen-shoulder-peri-arthritis",
    ],
    relatedBlogSlugs: [
      "knee-pain-when-climbing-stairs-homeopathy-can-help-fast",
      "homeopathy-treatment-for-knee-joint-pain",
    ],
    faqs: [
      {
        question: "Can I take homeopathy alongside physiotherapy?",
        answer:
          "Yes, homeopathy works very well alongside guided physiotherapy and strengthening exercises.",
      },
    ],
  },
  {
    slug: "dermatology-cosmeology",
    title: "Dermatology & Cosmeology",
    shortDescription:
      "Natural, individualized homeopathic care for scalp psoriasis, eczema, acne, pigmentation, and hair fall.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/14-dermatology-cosmetology.jpg",
    iconName: "Sparkles",
    overview: [
      "Skin and hair concerns often reflect internal immune, hormonal, or stress-related imbalances. At Spectrum Sai Homoeo, we treat skin and scalp conditions from the inside out with gentle, individualized care.",
    ],
    keyFocusAreas: [
      "Scalp psoriasis, dandruff, and seborrheic dermatitis",
      "Chronic eczema and recurrent skin itching",
      "Hormonal acne and blemishes",
      "Hair thinning and patchy hair loss",
    ],
    consultationProcess: [
      "Visual skin and scalp assessment",
      "Review of stress, gut health, and hormonal factors",
      "Individualized constitutional remedies",
      "Gentle, non-irritating skincare and scalp hygiene advice",
    ],
    medicalNote:
      "Rapidly changing moles, severe skin infections, or spreading rashes with fever should be evaluated promptly by a physician.",
    relatedTreatmentSlugs: ["scalp-psoriasis", "hair-fall"],
    relatedBlogSlugs: [
      "homeopathic-treatment-for-hair-fall-causes-remedies-what-to-expect",
      "homeopathy-treatment-for-hair-loss",
    ],
    faqs: [],
  },
  {
    slug: "gynaecology",
    title: "Gynaecology",
    shortDescription:
      "Compassionate, holistic homeopathic care for women's health—supporting menstrual balance, PCOD, postpartum recovery, and menopausal comfort.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/15-gynaecology.jpg",
    iconName: "HeartHandshake",
    overview: [
      "Women's health evolves through every life stage—adolescence, reproductive years, postpartum recovery, and menopause. Led by Dr. Sujatha Gopinath, BHMS, our clinic offers respectful, private consultations focused on hormonal and emotional well-being.",
    ],
    keyFocusAreas: [
      "PCOD / PCOS and irregular menstrual cycles",
      "Menstrual cramps and hormonal mood shifts",
      "Postpartum hair fall and recovery support",
      "Perimenopausal hot flashes and sleep support",
    ],
    consultationProcess: [
      "Confidential, unhurried consultation",
      "Review of ultrasound and hormone lab reports",
      "Individualized homeopathic care and nutrition guidance",
    ],
    medicalNote:
      "Heavy bleeding, severe pelvic pain, or pregnancy-related concerns should always be evaluated by your gynecologist.",
    relatedTreatmentSlugs: ["pcod-thyroid", "adenosis", "hair-fall"],
    relatedBlogSlugs: ["hair-fall-after-pregnancy-can-homeopathy-help"],
    faqs: [],
  },
  {
    slug: "urology",
    title: "Urology",
    shortDescription:
      "Supportive homeopathic care for recurrent urinary discomfort, kidney stone tendencies, and prostate wellness alongside medical monitoring.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/16-urology.jpg",
    iconName: "Droplets",
    overview: [
      "Urological concerns such as recurrent urinary tract discomfort and small kidney stone tendencies can disrupt daily life. Spectrum Sai Homoeo provides individualized care paired with hydration and diagnostic follow-up.",
    ],
    keyFocusAreas: [
      "Supportive care for recurrent urinary discomfort",
      "Kidney stone tendency and metabolic prevention",
      "Age-related prostate comfort",
    ],
    consultationProcess: [
      "Review of urine culture, KUB ultrasound, and renal function tests",
      "Constitutional homeopathic prescription",
      "Hydration and dietary guidance",
    ],
    medicalNote:
      "Fever with flank pain, blood in urine, or inability to pass urine requires urgent urological care.",
    relatedTreatmentSlugs: ["gall-stone"],
    relatedBlogSlugs: [],
    faqs: [],
  },
  {
    slug: "neurology",
    title: "Neurology",
    shortDescription:
      "Holistic homeopathic support for migraines, tension headaches, nerve discomfort, sleep issues, and pediatric neuro-developmental care.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/17-neurology.jpg",
    iconName: "Brain",
    overview: [
      "Neurological symptoms such as recurrent migraines, stress-related headaches, and nerve sensitivity often respond well to a calm, whole-person approach that considers sleep, stress, and constitutional triggers.",
    ],
    keyFocusAreas: [
      "Migraine and tension-type headaches",
      "Stress, anxiety-related sleep disturbances, and fatigue",
      "Complementary support for Autism & ADHD in children",
      "Nerve tingling associated with spondylosis",
    ],
    consultationProcess: [
      "Detailed neurological and trigger history",
      "Review of existing neurological evaluations",
      "Individualized constitutional homeopathic care",
    ],
    medicalNote:
      "Sudden severe headache, weakness, vision changes, or seizures require immediate emergency medical attention.",
    relatedTreatmentSlugs: ["autism-adhd", "spondylosis-cervical-lumbar"],
    relatedBlogSlugs: [],
    faqs: [],
  },
  {
    slug: "gastroenterology",
    title: "Gastroenterology",
    shortDescription:
      "Effective homeopathic support for digestive concerns including IBS, chronic acidity, gastritis, bloating, and gallstone discomfort.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/18-gastroenterology.jpg",
    iconName: "Utensils",
    overview: [
      "Digestive health is central to overall vitality. Our doctors address conditions like irritable bowel syndrome (IBS), chronic acidity, gastritis, and sluggish digestion by examining both gut triggers and stress.",
    ],
    keyFocusAreas: [
      "Irritable Bowel Syndrome (IBS) and irregular bowel habits",
      "Chronic acidity, heartburn, and gastritis",
      "Bloating, indigestion, and food sensitivities",
      "Supportive care for gallstone-related discomfort",
    ],
    consultationProcess: [
      "Dietary, bowel, and stress-pattern evaluation",
      "Review of endoscopy or ultrasound reports if applicable",
      "Individualized remedies and gut-friendly lifestyle guidance",
    ],
    medicalNote:
      "Persistent vomiting, unexplained weight loss, or blood in stool requires prompt gastroenterological evaluation.",
    relatedTreatmentSlugs: ["indigestion-gastric-ulcer", "gall-stone"],
    relatedBlogSlugs: [],
    faqs: [],
  },
  {
    slug: "thyroid-disorders",
    title: "Thyroid Disorders",
    shortDescription:
      "Individualized homeopathic support for hypothyroidism and thyroid-related symptoms such as fatigue, hair fall, and weight fluctuations.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/19-thyroid-disorders.jpg",
    iconName: "ShieldCheck",
    overview: [
      "Thyroid imbalances affect energy, metabolism, mood, menstrual regularity, and hair health. Spectrum Sai Homoeo offers constitutional homeopathic care to support overall endocrine balance alongside regular thyroid lab monitoring.",
    ],
    keyFocusAreas: [
      "Hypothyroidism-related fatigue and sluggishness",
      "Thyroid-linked hair thinning and dry skin",
      "Co-existing PCOD and menstrual irregularities",
    ],
    consultationProcess: [
      "Review of TSH, Free T3, Free T4, and antibody reports",
      "Constitutional assessment and lifestyle review",
      "Coordinated care with your prescribing physician",
    ],
    medicalNote:
      "Continue your prescribed thyroid hormone medication unless your endocrinologist or physician adjusts the dose based on blood tests.",
    relatedTreatmentSlugs: ["pcod-thyroid", "hair-fall"],
    relatedBlogSlugs: ["hair-fall-after-pregnancy-can-homeopathy-help"],
    faqs: [],
  },
  {
    slug: "diabetes",
    title: "Diabetes",
    shortDescription:
      "Complementary homeopathic care to support metabolic wellness, nerve comfort, and lifestyle balance alongside standard diabetes management.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/20-diabetes.jpg",
    iconName: "HeartPulse",
    overview: [
      "Managing diabetes requires consistent medical monitoring, nutrition, physical activity, and stress control. At Spectrum Sai Homoeo, we provide complementary homeopathic care aimed at supporting overall vitality, nerve comfort, and metabolic balance.",
    ],
    keyFocusAreas: [
      "Complementary support for blood sugar stability",
      "Fatigue, slow healing, and peripheral nerve comfort",
      "Personalized diet and daily routine guidance",
    ],
    consultationProcess: [
      "Review of HbA1c, fasting/post-meal glucose, and kidney/eye checks",
      "Individualized homeopathic care alongside prescribed medicines",
      "Ongoing lifestyle and nutrition coaching",
    ],
    medicalNote:
      "Never stop or alter prescribed diabetes medications or insulin without your physician's advice. Regular HbA1c and blood glucose monitoring remain essential.",
    relatedTreatmentSlugs: ["frozen-shoulder-peri-arthritis"],
    relatedBlogSlugs: [],
    faqs: [],
  },
  {
    slug: "hypertension",
    title: "Hypertension",
    shortDescription:
      "Complementary homeopathic support for stress-related blood pressure fluctuations and cardiovascular wellness alongside regular medical care.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/21-hypertension.jpg",
    iconName: "Stethoscope",
    overview: [
      "High blood pressure often develops silently and requires steady medical supervision. Spectrum Sai Homoeo supports patients with constitutional homeopathy focused on stress resilience, sleep quality, and cardiovascular wellness.",
    ],
    keyFocusAreas: [
      "Stress and anxiety-linked blood pressure spikes",
      "Headaches, restlessness, and sleep support",
      "Heart-healthy lifestyle and sodium-awareness guidance",
    ],
    consultationProcess: [
      "Review of blood pressure logs and cardiac evaluations",
      "Individualized constitutional remedies",
      "Coordination with your cardiologist or primary physician",
    ],
    medicalNote:
      "Continue all prescribed blood pressure medications as directed by your doctor. Seek urgent care for chest pain, severe headache, or dangerously high readings.",
    relatedTreatmentSlugs: [],
    relatedBlogSlugs: [],
    faqs: [],
  },
  {
    slug: "anaemia",
    title: "Anaemia",
    shortDescription:
      "Holistic homeopathic care to support nutrient absorption, energy, and vitality alongside appropriate iron and dietary management.",
    image: "/doctor-website-medical-banners/doctor-website-medical-banners-16x9/22-anaemia.jpg",
    iconName: "Leaf",
    overview: [
      "Anaemia can leave you feeling fatigued, breathless on exertion, and prone to hair fall. At Spectrum Sai Homoeo, we address digestive absorption and underlying triggers such as heavy menstrual cycles while coordinating nutritional supplementation.",
    ],
    keyFocusAreas: [
      "Low energy, fatigue, and weakness",
      "Digestive absorption support",
      "Iron-rich dietary planning and medical follow-up",
    ],
    consultationProcess: [
      "Review of CBC, ferritin, vitamin B12, and folate reports",
      "Constitutional homeopathic support",
      "Nutrition and supplementation guidance",
    ],
    medicalNote:
      "Severe anaemia or unexplained drops in hemoglobin require prompt medical investigation to identify the underlying cause.",
    relatedTreatmentSlugs: ["hair-fall", "pcod-thyroid"],
    relatedBlogSlugs: ["hair-fall-after-pregnancy-can-homeopathy-help"],
    faqs: [],
  },
];
