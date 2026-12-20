/**
 * ALL clinic content lives in this one file.
 * Components read from here and never contain hard-coded text.
 * Rule: everything about the doctor comes from his Practo profile as-is.
 * Anything not yet known stays as a clear placeholder. Nothing is invented.
 */

export const PLACEHOLDER = {
  phone: "[PHONE]",
  answer: "[Answer from Dr. Kumar]",
  reviewText: "[Full review text from Practo]",
} as const;

/**
 * Picture slots. `src: null` shows a labelled placeholder box.
 * To use a real or dummy picture later, put the file in public/images
 * and set src, for example "/images/dr-kumar.jpg". Nothing else changes.
 */
export type PhotoSlot = {
  label: string;
  ratio: string; // CSS aspect ratio, width / height
  src: string | null;
};

const heroPhotoColumns: PhotoSlot[][] = [
  [
    { label: "Dr. Kumar", ratio: "3 / 4", src: "/images/dr_kumar.jpeg" },
    { label: "Avnee's Dental Clinic", ratio: "1 / 1", src: "/images/avnees_clinic.jpeg" },
    { label: "Patient smile", ratio: "4 / 5", src: "/images/patient_smile.jpeg" },
    { label: "Treatment room", ratio: "3 / 4", src: "/images/treatment_room.jpeg" },
  ],
  [
    { label: "The Tooth Story", ratio: "4 / 5", src: "/images/tooth_story.jpeg" },
    { label: "Dr. Kumar with a patient", ratio: "3 / 4", src: "/images/dr_kumar_with_patient.jpeg" },
    { label: "Clinic reception", ratio: "1 / 1", src: "/images/clinic_reception.jpeg" },
    { label: "Patient", ratio: "4 / 5", src: "/images/patient_2.jpeg" },
  ],
  [
    { label: "Patient", ratio: "1 / 1", src: "/images/patient_3.jpeg" },
    { label: "Dr. Kumar at work", ratio: "3 / 4", src: "/images/dr_kumar_at_work.jpeg" },
    { label: "Clinic exterior", ratio: "4 / 5", src: "/images/clinic_exterior.jpeg" },
    { label: "Happy patient", ratio: "1 / 1", src: "/images/happy_patient.jpeg" },
  ],
];

// The About section's single portrait. Same placeholder pattern as the hero photos.
const aboutPortrait: PhotoSlot = {
  label: "Dr. Kumar portrait",
  ratio: "3 / 4",
  src: "/images/dr_kumar_portrait.jpeg",
};

export type BeforeAfterSlot = { before: PhotoSlot; after: PhotoSlot };

// Three before/after photo pairs for the smile gallery. Same placeholder
// pattern: src stays null until a real (or dummy) photo is added.
const smileGallery: BeforeAfterSlot[] = [
  {
    before: { label: "Before", ratio: "4 / 5", src: null },
    after: { label: "After", ratio: "4 / 5", src: null },
  },
  {
    before: { label: "Before", ratio: "4 / 5", src: null },
    after: { label: "After", ratio: "4 / 5", src: null },
  },
  {
    before: { label: "Before", ratio: "4 / 5", src: null },
    after: { label: "After", ratio: "4 / 5", src: null },
  },
];

export const site = {
  copyrightYear: 2026,
  doctor: {
    name: "Dr. Annu Kumar",
    title: "Prosthodontist & Implantologist",
    qualification: "BDS, MDS - Prosthodontist And Crown Bridge",
    city: "Bangalore",
    yearsExperience: 9,
    recommendPercent: 100,
    recommendCount: 21,
    bio:
      "Dr. Annu Kumar holds a Bachelor of Dental Surgery (BDS) degree and a Master's degree (MDS) in Prosthodontics and Crown Bridge. His expertise lies in full mouth reconstruction using dental implants (commonly referred to as \"all-on-x\" procedures), complete dentures, and maxillofacial prosthesis. As an implantologist, he is adept at restoring smiles by seamlessly integrating dental implants into patients' oral structures. His patients often commend him for his gentle approach, empathy, and warm bedside manner.",
  },

  contact: {
    phone: PLACEHOLDER.phone, // TODO: get from client
    whatsapp: null as string | null, // TODO: get from client
  },

  // One switch for all Practo links. When bookings move to this site,
  // set this to false and the Practo buttons disappear everywhere.
  features: {
    showPractoBooking: true,
  },

  links: {
    practoProfile: "https://www.practo.com/bangalore/doctor/annu-kumar-dentist",
  },

  heroPhotoColumns,
  aboutPortrait,
  smileGallery,

  education: [
    { degree: "BDS", institution: "Bapuji College, Davanagere", year: 2017 },
    {
      degree: "MDS, Prosthodontist and Crown Bridge",
      institution: "Maratha Mandals Dental College Research Centre",
      year: 2022,
    },
  ],

  registration: {
    number: "Reg. 41328 A",
    council: "Karnataka State Dental Council",
    year: 2022,
  },

  memberships: ["Indian Prosthodontic Society"],

  experience: [
    {
      role: "Clinic In-Charge and Consultant",
      place: "The Tooth Story",
      years: "2022–2024",
    },
  ],

  treatments: [
    "Implant Prosthesis",
    "Implant Retained Dentures",
    "BPS Dentures Fixing",
    "Complete/Partial Dentures Fixing",
    "Ceramic Veneers / Crowns",
    "Fixed Prosthodontics",
    "Cosmetic Veneers/Bonding",
    "Maxillo Facial Prosthodontics",
  ],

  // Hours copied exactly as shown on the design. TODO: confirm AM/PM with client.
  clinics: [
    {
      id: "avnees-dental-clinic",
      name: "Avnee's Dental Clinic",
      rating: 5.0,
      address: "Number 43/B, Nagondanahalli Main Road",
      landmark: "Opposite M K Travels, Bangalore",
      days: "Mon, Wed - Sun",
      hours: "11:00 - 02:00 · 04:00 - 08:00",
      consultationFee: 500,
    },
    {
      id: "the-tooth-story",
      name: "The Tooth Story",
      rating: 4.5,
      address: "6/6, Jayarama Reddy Building, 1st Floor, Hoodi Main Road",
      landmark: "Next to Meghana Nursing Home, Bangalore",
      days: "Mon",
      hours: "01:00 - 02:00",
      consultationFee: 700,
    },
  ],

  // Pulled from each clinic's own Google reviews (not Practo — Practo's
  // reviews/recommend % belong to Practo and stop being usable once the
  // client leaves it, see build-plan.md). clinicId must match a clinics[].id.
  reviews: [
    {
      clinicId: "avnees-dental-clinic",
      text: "Great service for cleaning and filling. Dr Annu is very gentle & professional, and hygienic clinic. Highly recommend!!!",
      name: "Vikash Gupta",
      when: "11 months ago",
    },
    {
      clinicId: "avnees-dental-clinic",
      text: "Visited the clinic today and the doctor here is very knowledgeable and experienced as he gives best consultation for my problem and fix my teeth problem very well, so fully satisfied with the treatment done.",
      name: "Abhishek Singh",
      when: "a year ago",
    },
    {
      clinicId: "avnees-dental-clinic",
      text: "Avnee's Dental Clinic is excellent! Dr. Annu is caring, gentle, and professional. The clinic is very clean, and the treatment was painless. Highly recommend!",
      name: "N Narayan",
      when: "a year ago",
    },
    {
      clinicId: "avnees-dental-clinic",
      text: "I have had a wonderful experience with Avanee's dental clinic, my younger daughter went through RCT and elder one went through filings",
      name: "Sudhir Kumar",
      when: "a year ago",
    },
    {
      clinicId: "avnees-dental-clinic",
      text: "Virtually painless great care prices affordable 😊",
      name: "Srinivas Nayak",
      when: "a year ago",
    },
    {
      clinicId: "avnees-dental-clinic",
      text: "I am very happy that I done my deep scaling in Avnee's dental and doctor was well skilled I am happy with treatment. Thank you for the deep scaling treatment. The procedure was handled very smoothly and the doctor explained everything clearly. I'm happy with the results and my teeth feel much cleaner. Thank you doctor.",
      name: "Renukamma Sonu",
      when: "a year ago",
    },
    {
      clinicId: "the-tooth-story",
      text: "I recently got Scaling and Restoration done by them and it was such a great experience! Very soft spoken staff and doctors explain everything in detail to make you understand the problem as well as the solution! Also the color matching of the tooth with filling was done so amazingly that even I was not able to spot the differece! Highly recommended for any Dental Related consulting and solutions! Thank you!",
      name: "Abhilash Bahuguna",
      when: "4 years ago",
    },
    {
      clinicId: "the-tooth-story",
      text: "I approached Tooth Story, Hoodi for suggestion on my gum problems. I was very satisfied with their professional advice of laser treatment. I got the procedure done and I am recovering. I am happy with their services and would recommend them.",
      name: "Sumanth C",
      when: "10 months ago",
    },
    {
      clinicId: "the-tooth-story",
      text: "Tooth Story provides outstanding dental care for families. The child-friendly environment and staff help make visits enjoyable. Patients experience a smooth process, even for complex treatments. Procedures are handled with expertise and care, resulting in minimal pain. Follow-up calls demonstrate genuine concern for patients. Crown fittings are easy, with no resulting issues. The team is professional, knowledgeable, and friendly. They prioritize patient comfort and clearly explain all procedures. Tooth Story offers top-notch care for both children and adults. They are highly recommended for their exceptional service and results.",
      name: "Karthik C.S",
      when: "a year ago",
    },
    {
      clinicId: "the-tooth-story",
      text: "I and my family is visiting The tooth story from past 7 years. Thank you for the care given by the entire team, our experience was amazing. My whole family has not faced any issue and it has been a smooth dental journey for us. Most trusted and recommended dental clinic.",
      name: "Suman Jaiswal",
      when: "11 months ago",
    },
    {
      clinicId: "the-tooth-story",
      text: "Great experience so far! The staff is friendly, professional, and made me feel very comfortable. I've just started my Invisalign treatment, and the process has been smooth and well explained.",
      name: "Shashank Reddy",
      when: "7 months ago",
    },
    {
      clinicId: "the-tooth-story",
      text: "They are great at what they do, the process was done with proper care and it was very smooth",
      name: "Palak Jain",
      when: "3 months ago",
    },
  ],

  faqs: [
    { question: "Does getting an implant hurt?", answer: PLACEHOLDER.answer },
    { question: "How long is recovery?", answer: PLACEHOLDER.answer },
    { question: "What does an implant cost?", answer: PLACEHOLDER.answer },
    { question: "How do I care for my dentures?", answer: PLACEHOLDER.answer },
    {
      question: "Are implants suitable for elderly patients?",
      answer: PLACEHOLDER.answer,
    },
  ],
} as const;

export type Site = typeof site;