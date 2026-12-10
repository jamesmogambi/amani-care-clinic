export interface Department {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  image: string;
  description: string;
  services: DepartmentService[];
}

export interface DepartmentService {
  icon: string;
  title: string;
  description: string;
}

export const departments: Department[] = [
  {
    id: "neurology",
    name: "Neurological Sciences Department",
    shortName: "Neurology",
    icon: "bi bi-cpu",
    image: "/assets/img/health/neurology-3.jpg",
    description:
      "Our Neurological Sciences Department provides comprehensive care for disorders of the brain, spinal cord, and nervous system. Our team of board-certified neurologists and neurosurgeons utilizes advanced diagnostic imaging and minimally invasive techniques to deliver personalized treatment plans.",
    services: [
      {
        icon: "bi bi-brain",
        title: "Brain Monitoring",
        description:
          "Continuous EEG monitoring and advanced neurodiagnostic testing for accurate diagnosis of neurological conditions.",
      },
      {
        icon: "bi bi-graph-up",
        title: "EEG Testing",
        description:
          "State-of-the-art electroencephalography for seizure detection, sleep disorders, and brain function assessment.",
      },
      {
        icon: "bi bi-activity",
        title: "Neurological Exam",
        description:
          "Comprehensive neurological examinations including reflex testing, cranial nerve assessment, and cognitive evaluation.",
      },
      {
        icon: "bi bi-file-medical",
        title: "Treatment Plans",
        description:
          "Personalized treatment protocols for stroke, epilepsy, multiple sclerosis, Parkinson's disease, and other neurological disorders.",
      },
    ],
  },
  {
    id: "surgery",
    name: "Surgical Services Department",
    shortName: "Surgery",
    icon: "bi bi-tools",
    image: "/assets/img/health/surgery-2.jpg",
    description:
      "Our Surgical Services Department offers a full spectrum of surgical procedures using the latest minimally invasive techniques. Our board-certified surgeons specialize in general, laparoscopic, and robotic-assisted surgeries with focus on faster recovery and optimal outcomes.",
    services: [
      {
        icon: "bi bi-scissors",
        title: "Minimally Invasive",
        description:
          "Laparoscopic and robotic-assisted procedures resulting in smaller incisions, less pain, and quicker recovery times.",
      },
      {
        icon: "bi bi-gear",
        title: "Advanced Procedures",
        description:
          "Complex surgical interventions including bariatric, colorectal, and endocrine surgery using cutting-edge technology.",
      },
      {
        icon: "bi bi-shield-check",
        title: "Safe Operations",
        description:
          "Enhanced recovery protocols, surgical safety checklists, and dedicated surgical ICU for optimal patient safety.",
      },
      {
        icon: "bi bi-clock-history",
        title: "Recovery Support",
        description:
          "Comprehensive post-operative care including pain management, physical therapy, and follow-up monitoring.",
      },
    ],
  },
  {
    id: "dental",
    name: "Dental Care Department",
    shortName: "Dental Care",
    icon: "bi bi-smile",
    image: "/assets/img/health/dental-1.jpg",
    description:
      "Our Dental Care Department provides comprehensive oral health services for patients of all ages. From preventive care to advanced cosmetic and restorative procedures, our experienced dentists use modern technology in a comfortable environment.",
    services: [
      {
        icon: "bi bi-smile",
        title: "Oral Health",
        description:
          "Complete dental examinations, professional cleanings, fluoride treatments, and preventive education for lifelong oral health.",
      },
      {
        icon: "bi bi-gem",
        title: "Teeth Cleaning",
        description:
          "Professional scaling, polishing, and deep cleaning procedures to maintain healthy gums and prevent periodontal disease.",
      },
      {
        icon: "bi bi-star",
        title: "Cosmetic Dentistry",
        description:
          "Teeth whitening, veneers, bonding, and smile makeovers to enhance your confidence with a beautiful smile.",
      },
      {
        icon: "bi bi-gear-wide-connected",
        title: "Orthodontics",
        description:
          "Traditional braces, clear aligners, and early interceptive orthodontics for children and adults.",
      },
    ],
  },
  {
    id: "ophthalmology",
    name: "Ophthalmology Department",
    shortName: "Ophthalmology",
    icon: "bi bi-eye",
    image: "/assets/img/health/optician-1.jpg",
    description:
      "Our Ophthalmology Department delivers comprehensive eye care using advanced diagnostic and surgical technology. From routine vision exams to complex retinal surgery, our specialists are committed to preserving and restoring your vision.",
    services: [
      {
        icon: "bi bi-eye",
        title: "Vision Testing",
        description:
          "Complete eye examinations including visual acuity, refraction, glaucoma screening, and binocular vision assessment.",
      },
      {
        icon: "bi bi-camera-reels",
        title: "Retinal Imaging",
        description:
          "Advanced OCT scanning, fundus photography, and fluorescein angiography for detailed retinal evaluation.",
      },
      {
        icon: "bi bi-lightning-charge",
        title: "Laser Surgery",
        description:
          "LASIK, PRK, and other refractive procedures using femtosecond and excimer laser technology for vision correction.",
      },
      {
        icon: "bi bi-capsule",
        title: "Eye Care Plans",
        description:
          "Personalized management plans for cataracts, glaucoma, diabetic retinopathy, macular degeneration, and dry eye syndrome.",
      },
    ],
  },
  {
    id: "cardiology",
    name: "Cardiology Department",
    shortName: "Cardiology",
    icon: "bi bi-heart-pulse",
    image: "/assets/img/health/cardiologist.jpg",
    description:
      "Our Cardiology Department provides world-class cardiovascular care with a focus on prevention, early detection, and advanced treatment. Our cardiologists collaborate with cardiac surgeons for comprehensive heart and vascular services.",
    services: [
      {
        icon: "bi bi-heart-pulse",
        title: "Heart Monitoring",
        description:
          "24-hour Holter monitoring, event recorders, and implantable loop recorders for continuous cardiac rhythm assessment.",
      },
      {
        icon: "bi bi-graph-up-arrow",
        title: "ECG Analysis",
        description:
          "Resting and stress electrocardiography with advanced interpretation for detecting ischemia, arrhythmias, and structural abnormalities.",
      },
      {
        icon: "bi bi-droplet",
        title: "Blood Tests",
        description:
          "Comprehensive cardiac biomarker panels including troponin, BNP, lipid profiles, and inflammatory markers for risk stratification.",
      },
      {
        icon: "bi bi-shield-heart",
        title: "Preventive Care",
        description:
          "Cardiovascular risk assessment, lifestyle modification programs, and early intervention strategies for heart disease prevention.",
      },
    ],
  },
];

export interface DepartmentCard {
  id: string;
  name: string;
  icon: string;
  image: string;
  description: string;
}

export const departmentCards: DepartmentCard[] = [
  {
    id: "cardiology",
    name: "Cardiology",
    icon: "bi bi-heart-pulse",
    image: "/assets/img/health/cardiology-3.webp",
    description:
      "Comprehensive heart care with advanced diagnostic tools and expert cardiologists dedicated to your cardiovascular health.",
  },
  {
    id: "neurology",
    name: "Neurology",
    icon: "bi bi-cpu",
    image: "/assets/img/health/neurology-2.webp",
    description:
      "Advanced treatment for neurological disorders with cutting-edge technology and specialized neurological care teams.",
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    icon: "bi bi-bone",
    image: "/assets/img/health/orthopedics-4.webp",
    description:
      "Expert bone and joint care offering comprehensive treatment from sports injuries to complex reconstructive surgery.",
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    icon: "bi bi-person-heart",
    image: "/assets/img/health/pediatrics-3.webp",
    description:
      "Specialized medical care for infants, children, and adolescents with compassionate pediatric specialists.",
  },
  {
    id: "dermatology",
    name: "Dermatology",
    icon: "bi bi-droplet",
    image: "/assets/img/health/dermatology-4.webp",
    description:
      "Complete skin care services from medical dermatology to cosmetic procedures for healthy, beautiful skin.",
  },
  {
    id: "oncology",
    name: "Oncology",
    icon: "bi bi-ribbon",
    image: "/assets/img/health/oncology-2.webp",
    description:
      "Comprehensive cancer care with multidisciplinary approach and latest treatment options for all cancer types.",
  },
];

export default departments;
