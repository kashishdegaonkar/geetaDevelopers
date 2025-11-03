export type Project = {
  slug: string
  name: string
  category: "Residential" | "Commercial"
  status: "Ongoing" | "Upcoming"
  location: string
  summary?: string
  description?: string
  coverImage?: string
  gallery?: string[]
  amenities?: string[]
  landmarks?: string[]
  floorPlans?: { label: string; area?: string }[]
  brochureUrl?: string
}

export const projects: Project[] = [
  {
    slug: "golden-palms",
    name: "Golden Palms",
    category: "Residential",
    status: "Ongoing",
    location: "Pune",
    summary: "Premium residences inspired by nature with modern amenities.",
    description:
      "Golden Palms blends contemporary design with tranquil green spaces, offering excellent connectivity and everyday convenience.",
    coverImage: "/golden-palms-residential-tower-exterior.jpg",
    gallery: ["/lobby-interior.jpg", "/amenities-area.jpg", "/vast-mountain-valley.png"],
    amenities: ["Clubhouse", "Gym", "Kids Play Area", "Landscaped Garden"],
    landmarks: ["IT Parks within 15 mins", "Schools within 2 km"],
    floorPlans: [{ label: "1 BHK" }, { label: "2 BHK" }],
    brochureUrl: "#",
  },
  {
    slug: "wild-berrie",
    name: "Wild Berrie",
    category: "Residential",
    status: "Upcoming",
    location: "Pune",
    summary: "Nature-inspired community living, ~200 residential units.",
    coverImage: "/wild-berrie-exterior-rendering.jpg",
  },
  {
    slug: "velneshwar",
    name: "Velneshwar",
    category: "Residential",
    status: "Upcoming",
    location: "Velneshwar Beach, Ratnagiri",
    summary: "White sand beach destination living.",
    coverImage: "/velneshwar-beach-homes.jpg",
  },
  {
    slug: "bhukum-township",
    name: "Bhukum Township",
    category: "Residential",
    status: "Upcoming",
    location: "Bhukum",
    summary: "1 & 2 BHK • 500–900 sq.ft",
    coverImage: "/bhukum-township.jpg",
    floorPlans: [
      { label: "1 BHK", area: "500–650 sq.ft" },
      { label: "2 BHK", area: "700–900 sq.ft" },
    ],
  },
  {
    slug: "hivare-shikrapur",
    name: "Hivare/Shikrapur",
    category: "Residential",
    status: "Upcoming",
    location: "Shikrapur",
    summary: "1 BHK • 450–500 sq.ft • starting ₹8.5 Lacs+",
    coverImage: "/hivare-shikrapur-apartments.jpg",
  },
  {
    slug: "vadgaon-maval",
    name: "Vadgaon Maval",
    category: "Residential",
    status: "Upcoming",
    location: "Vadgaon Maval",
    summary: "1 & 2 BHK • 500–900 sq.ft",
    coverImage: "/vadgaon-maval-residences.jpg",
  },
  {
    slug: "rhythm-kharadi",
    name: "Rhythm at Kharadi",
    category: "Commercial",
    status: "Ongoing",
    location: "Kharadi, Pune",
    summary: "Modern commercial spaces in a prime business district.",
    coverImage: "/kharadi-commercial-building.jpg",
  },
]
