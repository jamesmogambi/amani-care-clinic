export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  subSpecialty?: string;
  experience: number;
  qualification: string;
  licenseNumber: string;
  hospital: string;
  location: string;
  county: string;
  phone: string;
  email: string;
  rating: number;
  reviewCount: number;
  image: string;
  status: "available" | "busy" | "offline";
  languages: string[];
  consultationFee: number;
  availableDays: string[];
}

export const doctors: Doctor[] = [
  {
    id: "dr-wanjiku-kamau",
    name: "Dr. Wanjiku Kamau",
    specialty: "Cardiology",
    subSpecialty: "Interventional Cardiology",
    experience: 14,
    qualification: "MBChB, MMed (Cardiology), University of Nairobi",
    licenseNumber: "KMPDC/CRD/1245",
    hospital: "Nairobi Hospital",
    location: "Nairobi",
    county: "Nairobi",
    phone: "+254 722 123456",
    email: "w.kamau@nairobihospital.co.ke",
    rating: 4.9,
    reviewCount: 127,
    image: "/assets/img/health/staff-2.webp",
    status: "available",
    languages: ["English", "Swahili", "Kikuyu"],
    consultationFee: 5000,
    availableDays: ["Monday", "Wednesday", "Friday"],
  },
  {
    id: "dr-kenedict-otieno",
    name: "Dr. Benedict Otieno",
    specialty: "Neurology",
    subSpecialty: "Clinical Neurology",
    experience: 16,
    qualification: "MBChB, MMed (Neurology), Moi University",
    licenseNumber: "KMPDC/NEU/0892",
    hospital: "Kenyatta National Hospital",
    location: "Nairobi",
    county: "Nairobi",
    phone: "+254 733 987654",
    email: "b.otieno@knh.or.ke",
    rating: 4.8,
    reviewCount: 89,
    image: "/assets/img/health/staff-6.webp",
    status: "busy",
    languages: ["English", "Swahili", "Luo"],
    consultationFee: 4500,
    availableDays: ["Tuesday", "Thursday", "Saturday"],
  },
  {
    id: "dr-faith-nyambura",
    name: "Dr. Faith Nyambura",
    specialty: "Pediatrics",
    subSpecialty: "Neonatology",
    experience: 11,
    qualification: "MBChB, MMed (Pediatrics), University of Nairobi",
    licenseNumber: "KMPDC/PED/2103",
    hospital: "Gertrude's Children's Hospital",
    location: "Nairobi",
    county: "Nairobi",
    phone: "+254 715 445566",
    email: "f.nyambura@gertrudes.co.ke",
    rating: 5.0,
    reviewCount: 203,
    image: "/assets/img/health/staff-4.webp",
    status: "available",
    languages: ["English", "Swahili"],
    consultationFee: 4000,
    availableDays: ["Monday", "Tuesday", "Thursday"],
  },
  {
    id: "dr-charles-mutua",
    name: "Dr. Charles Mutua",
    specialty: "Orthopedic Surgery",
    subSpecialty: "Joint Replacement",
    experience: 22,
    qualification: "MBChB, MMed (Orthopedics), University of Nairobi",
    licenseNumber: "KMPDC/ORTH/0567",
    hospital: "Aga Khan University Hospital",
    location: "Nairobi",
    county: "Nairobi",
    phone: "+254 720 334455",
    email: "c.mutua@aku.edu",
    rating: 4.7,
    reviewCount: 156,
    image: "/assets/img/health/staff-8.webp",
    status: "offline",
    languages: ["English", "Swahili", "Kamba"],
    consultationFee: 6000,
    availableDays: ["Wednesday", "Friday"],
  },
  {
    id: "dr-amina-hassan",
    name: "Dr. Amina Hassan",
    specialty: "Dermatology",
    subSpecialty: "Cosmetic Dermatology",
    experience: 9,
    qualification: "MBChB, MMed (Dermatology), Moi University",
    licenseNumber: "KMPDC/DERM/1789",
    hospital: "MP Shah Hospital",
    location: "Nairobi",
    county: "Nairobi",
    phone: "+254 725 778899",
    email: "a.hassan@mpshah.co.ke",
    rating: 4.5,
    reviewCount: 74,
    image: "/assets/img/health/staff-11.webp",
    status: "available",
    languages: ["English", "Swahili", "Somali"],
    consultationFee: 3500,
    availableDays: ["Tuesday", "Thursday"],
  },
  {
    id: "dr-david-wainaina",
    name: "Dr. David Wainaina",
    specialty: "Oncology",
    subSpecialty: "Medical Oncology",
    experience: 19,
    qualification: "MBChB, MMed (Internal Medicine), Fellowship in Oncology",
    licenseNumber: "KMPDC/ONC/0432",
    hospital: "Texas Cancer Center",
    location: "Nairobi",
    county: "Nairobi",
    phone: "+254 701 223344",
    email: "d.wainaina@texascancer.co.ke",
    rating: 4.9,
    reviewCount: 194,
    image: "/assets/img/health/staff-14.webp",
    status: "available",
    languages: ["English", "Swahili"],
    consultationFee: 5500,
    availableDays: ["Monday", "Wednesday", "Friday"],
  },
  {
    id: "dr-rose-achieng",
    name: "Dr. Rose Achieng",
    specialty: "General Practice",
    subSpecialty: "Family Medicine",
    experience: 8,
    qualification: "MBChB, University of Nairobi",
    licenseNumber: "KMPDC/GP/3210",
    hospital: "Aga Khan University Hospital, Kisumu",
    location: "Kisumu",
    county: "Kisumu",
    phone: "+254 728 556677",
    email: "r.achieng@akuh.co.ke",
    rating: 4.6,
    reviewCount: 63,
    image: "/assets/img/health/staff-3.webp",
    status: "available",
    languages: ["English", "Swahili", "Luo"],
    consultationFee: 3000,
    availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
  {
    id: "dr-peter-kinyua",
    name: "Dr. Peter Kinyua",
    specialty: "Obstetrics & Gynecology",
    subSpecialty: "Maternal-Fetal Medicine",
    experience: 13,
    qualification: "MBChB, MMed (Obs & Gyn), University of Nairobi",
    licenseNumber: "KMPDC/OBG/0987",
    hospital: "Maternity Hospital, Nairobi",
    location: "Nairobi",
    county: "Nairobi",
    phone: "+254 734 889900",
    email: "p.kinyua@maternity.co.ke",
    rating: 4.8,
    reviewCount: 142,
    image: "/assets/img/health/staff-5.webp",
    status: "available",
    languages: ["English", "Swahili", "Kikuyu"],
    consultationFee: 4500,
    availableDays: ["Tuesday", "Thursday", "Saturday"],
  },
  {
    id: "dr-linda-chepkorir",
    name: "Dr. Linda Chepkorir",
    specialty: "Ophthalmology",
    subSpecialty: "Cataract & Refractive Surgery",
    experience: 10,
    qualification: "MBChB, MMed (Ophthalmology), Moi University",
    licenseNumber: "KMPDC/OPTH/1543",
    hospital: "Lions SightFirst Eye Hospital",
    location: "Nairobi",
    county: "Nairobi",
    phone: "+254 729 112233",
    email: "l.chepkorir@lions.co.ke",
    rating: 4.7,
    reviewCount: 91,
    image: "/assets/img/health/staff-7.webp",
    status: "available",
    languages: ["English", "Swahili", "Kalenjin"],
    consultationFee: 4000,
    availableDays: ["Monday", "Wednesday", "Friday"],
  },
  {
    id: "dr-james-mwaura",
    name: "Dr. James Mwaura",
    specialty: "General Surgery",
    subSpecialty: "Laparoscopic Surgery",
    experience: 17,
    qualification: "MBChB, MMed (Surgery), University of Nairobi",
    licenseNumber: "KMPDC/SURG/0761",
    hospital: "Karen Hospital",
    location: "Nairobi",
    county: "Nairobi",
    phone: "+254 721 665544",
    email: "j.mwaura@karenhospital.co.ke",
    rating: 4.8,
    reviewCount: 118,
    image: "/assets/img/health/staff-9.webp",
    status: "busy",
    languages: ["English", "Swahili"],
    consultationFee: 5500,
    availableDays: ["Tuesday", "Thursday"],
  },
];

export const doctorsBySpecialty = doctors.reduce<Record<string, Doctor[]>>(
  (acc, doctor) => {
    if (!acc[doctor.specialty]) acc[doctor.specialty] = [];
    acc[doctor.specialty].push(doctor);
    return acc;
  },
  {}
);

export const doctorsByLocation = doctors.reduce<Record<string, Doctor[]>>(
  (acc, doctor) => {
    if (!acc[doctor.location]) acc[doctor.location] = [];
    acc[doctor.location].push(doctor);
    return acc;
  },
  {}
);

export const featuredDoctors = doctors.filter((d) => d.rating >= 4.8 && d.status === "available");

export default doctors;
