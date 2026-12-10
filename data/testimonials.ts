export interface FeaturedTestimonial {
  id: number;
  stars: number;
  text: string;
  image: string;
  name: string;
  handle: string;
}

export interface Testimonial {
  id: number;
  stars: number;
  text: string;
  image: string;
  name: string;
  role: string;
}

export const featuredTestimonials: FeaturedTestimonial[] = [
  {
    id: 1,
    stars: 5,
    text: "The care I received at Amani Clinic was exceptional. Dr. Wanjiku took time to explain my diagnosis clearly and the nursing staff made me feel comfortable throughout my treatment. Highly recommend their cardiology department.",
    image: "/assets/img/person/person-m-9.webp",
    name: "James Mwangi",
    handle: "@jmwangi_ke",
  },
  {
    id: 2,
    stars: 5,
    text: "My mother's knee replacement surgery was a complete success. The orthopedic team led by Dr. Ochieng was professional and compassionate. The rehabilitation program helped her recover faster than expected. Asante sana!",
    image: "/assets/img/person/person-f-5.webp",
    name: "Grace Akinyi",
    handle: "@grace_akinyi",
  },
  {
    id: 3,
    stars: 5,
    text: "Amani Clinic's pediatric department is outstanding. Dr. Otieno has been our family doctor for years and my children actually look forward to their checkups. The child-friendly environment makes all the difference.",
    image: "/assets/img/person/person-f-12.webp",
    name: "Peter Otieno",
    handle: "@peter_otieno",
  },
  {
    id: 4,
    stars: 5,
    text: "The maternity care at Amani Clinic exceeded my expectations. From prenatal visits through delivery and postnatal care, the midwives and doctors were attentive and supportive. My baby and I are healthy thanks to their expertise.",
    image: "/assets/img/person/person-m-12.webp",
    name: "Mary Wambui",
    handle: "@mary_wambui",
  },
  {
    id: 5,
    stars: 5,
    text: "I visited the dental clinic for a root canal and was impressed by the modern equipment and painless procedure. Dr. Kimani explained everything beforehand and the follow-up care was thorough. Best dental experience I've had.",
    image: "/assets/img/person/person-m-13.webp",
    name: "David Kimani",
    handle: "@david_kimani",
  },
  {
    id: 6,
    stars: 5,
    text: "The dermatology department helped me with a persistent skin condition that other clinics couldn't resolve. Dr. Achieng's treatment plan worked within weeks. Professional, affordable, and genuinely caring staff.",
    image: "/assets/img/person/person-f-13.webp",
    name: "Faith Achieng",
    handle: "@faith_achieng",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    stars: 5,
    text: "I've been a patient at Amani Clinic for over three years. The consistency of care across different departments is remarkable. Whether it's a routine checkup or a specialist consultation, the quality never wavers.",
    image: "/assets/img/person/person-m-3.webp",
    name: "Samuel Njoroge",
    role: "Business Owner",
  },
  {
    id: 2,
    stars: 5,
    text: "The emergency department saved my husband's life when he had a heart attack. The rapid response team was there within minutes and the cardiology follow-up care has been excellent. We're forever grateful.",
    image: "/assets/img/person/person-f-5.webp",
    name: "Rose Wanjiru",
    role: "Teacher",
  },
  {
    id: 3,
    stars: 5,
    text: "As someone with diabetes, I appreciate how the endocrinology team takes a holistic approach. They don't just prescribe medication - they help with nutrition planning, lifestyle changes, and regular monitoring.",
    image: "/assets/img/person/person-m-7.webp",
    name: "Joseph Kamau",
    role: "Engineer",
  },
  {
    id: 4,
    stars: 5,
    text: "The physiotherapy department helped me recover from a sports injury faster than I thought possible. The therapists are knowledgeable and the facility has modern equipment. Highly recommend for sports rehabilitation.",
    image: "/assets/img/person/person-f-9.webp",
    name: "Elizabeth Nyambura",
    role: "Athlete",
  },
  {
    id: 5,
    stars: 5,
    text: "My entire family uses Amani Clinic for our healthcare needs. The family medicine doctors know our history and provide personalized care. The convenience of having all specialists under one roof is unmatched.",
    image: "/assets/img/person/person-f-11.webp",
    name: "Anne Muthoni",
    role: "Nurse",
  },
  {
    id: 6,
    stars: 5,
    text: "The ophthalmology department performed my cataract surgery with incredible precision. Dr. Omondi's skill is evident in my restored vision. The pre and post-operative care was thorough and reassuring.",
    image: "/assets/img/person/person-m-12.webp",
    name: "Robert Omondi",
    role: "Retired Civil Servant",
  },
];