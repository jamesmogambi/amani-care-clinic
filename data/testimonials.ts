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
    text: "Proin iaculis purus consequat sem cure digni ssim donec porttitora entum suscipit rhoncus. Accusantium quam, ultricies eget id, aliquam eget nibh et. Maecen aliquam, risus at semper.",
    image: "/assets/img/person/person-m-9.webp",
    name: "Marcus Chen",
    handle: "@marcuschen",
  },
  {
    id: 2,
    stars: 5,
    text: "Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla quem veniam duis minim tempor labore quem eram duis noster aute amet eram fore quis sint minim.",
    image: "/assets/img/person/person-f-5.webp",
    name: "Sarah Mitchell",
    handle: "@sarahmitch",
  },
  {
    id: 3,
    stars: 5,
    text: "Fugiat enim eram quae cillum dolore dolor amet nulla culpa multos export minim fugiat minim velit minim dolor enim duis veniam ipsum anim magna sunt elit fore quem dolore labore.",
    image: "/assets/img/person/person-f-12.webp",
    name: "James Wilson",
    handle: "@jwilson",
  },
  {
    id: 4,
    stars: 5,
    text: "Quis quorum aliqua sint quem legam fore sunt eram irure aliqua veniam tempor noster veniam enim culpa labore duis sunt culpa nulla illum cillum fugiat legam esse veniam culpa.",
    image: "/assets/img/person/person-m-12.webp",
    name: "Emma Rodriguez",
    handle: "@emmarod",
  },
  {
    id: 5,
    stars: 5,
    text: "Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid cillum eram malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.",
    image: "/assets/img/person/person-m-13.webp",
    name: "David Kumar",
    handle: "@davidkumar",
  },
  {
    id: 6,
    stars: 5,
    text: "Texit tempor illum tamen malis malis eram quae irure esse labore quem cillum quid cillum eram malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.",
    image: "/assets/img/person/person-f-13.webp",
    name: "Sophia Lee",
    handle: "@sophialee",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    stars: 5,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce posuere metus vitae arcu imperdiet, id aliquet ante scelerisque. Sed sit amet sem vitae urna fringilla tempus.",
    image: "/assets/img/person/person-m-3.webp",
    name: "Michael Anderson",
    role: "Software Developer",
  },
  {
    id: 2,
    stars: 5,
    text: "Cras fermentum odio eu feugiat lide par naso tierra. Justo eget nada terra videa magna derita valies darta donna mare fermentum iaculis eu non diam phasellus.",
    image: "/assets/img/person/person-f-5.webp",
    name: "Sophia Martinez",
    role: "Marketing Specialist",
  },
  {
    id: 3,
    stars: 5,
    text: "Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum.",
    image: "/assets/img/person/person-m-7.webp",
    name: "David Wilson",
    role: "Graphic Designer",
  },
  {
    id: 4,
    stars: 5,
    text: "Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis.",
    image: "/assets/img/person/person-f-9.webp",
    name: "Emily Johnson",
    role: "UX Designer",
  },
  {
    id: 5,
    stars: 5,
    text: "Praesent nonummy mi in odio. Nullam accumsan lorem in dui. Cras ultricies mi eu turpis hendrerit fringilla. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices.",
    image: "/assets/img/person/person-f-11.webp",
    name: "Olivia Thompson",
    role: "Entrepreneur",
  },
  {
    id: 6,
    stars: 5,
    text: "Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium.",
    image: "/assets/img/person/person-m-12.webp",
    name: "James Taylor",
    role: "Financial Analyst",
  },
];