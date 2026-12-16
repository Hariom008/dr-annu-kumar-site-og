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
      { label: "Dr. Kumar", ratio: "3 / 4", src: "/images/dr_kumar.jpg" },
      { label: "Avnee's Dental Clinic", ratio: "1 / 1", src: null },
      { label: "Patient smile", ratio: "4 / 5", src: null },
      { label: "Treatment room", ratio: "3 / 4", src: null },
    ],
    [
      { label: "The Tooth Story", ratio: "4 / 5", src: null },
      { label: "Dr. Kumar with a patient", ratio: "3 / 4", src: null },
      { label: "Clinic reception", ratio: "1 / 1", src: null },
      { label: "Patient", ratio: "4 / 5", src: null },
    ],
    [
      { label: "Patient", ratio: "1 / 1", src: null },
      { label: "Dr. Kumar at work", ratio: "3 / 4", src: null },
      { label: "Clinic exterior", ratio: "4 / 5", src: null },
      { label: "Happy patient", ratio: "1 / 1", src: null },
    ],
  ];
  
  // The About section's single portrait. Same placeholder pattern as the hero photos.
  const aboutPortrait: PhotoSlot = {
    label: "Dr. Kumar portrait",
    ratio: "3 / 4",
    src: null,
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
  
    reviews: [
      {
        text: "The denture he made is of good quality and as good as my originals.",
        name: "Malathi Shankar",
        when: "2 years ago",
      },
      {
        text: "His ability to make the patient comfortable is commendable.",
        name: "S P Mohanty",
        when: "2 years ago",
      },
      {
        text: "Crown looks good and feel very comfortable just like my own tooth.",
        name: "Sharu",
        when: "2 years ago",
      },
      {
        text: PLACEHOLDER.reviewText,
        name: "Ramakrishnan Visveswaran",
        when: "2 years ago",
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