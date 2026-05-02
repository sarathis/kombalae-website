const properties = [

{
  id: 1,
  title: "3BHK Premium Villa in Ooty",
  description: "Spacious 3BHK villa with stunning valley view, located in a peaceful residential area.",
  price: 12000000,
  priceLabel: "₹1.2 Cr",
  type: "Villa",
  category: "Residential",
  status: "For Sale",
  location: {
    area: "Ooty",
    locality: "Lovedale",
    district: "Nilgiris",
    state: "Tamil Nadu"
  },
  propertyDetails: {
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    parking: "2 Cars",
    area: "1800 sqft",
    landArea: "2200 sqft",
    facing: "North"
  },
  amenities: ["Hill View", "Garden", "24/7 Water", "Parking"],
  legal: {
    approval: "DTCP Approved",
    ownership: "Clear Title",
    loanAvailable: true
  },
  contact: {
    name: "Kombalae & Co.",
    phone: "+91 XXXXX XXXXX",
    whatsapp: "+91 XXXXX XXXXX"
  },
  media: {
    thumbnail: "https://via.placeholder.com/300",
    images: ["https://via.placeholder.com/300"]
  },
  postedDate: "2026-05-01",
  featured: true
},

{
  id: 2,
  title: "Residential Land in Kotagiri",
  description: "DTCP approved residential plot suitable for villa construction with good road access.",
  price: 3500000,
  priceLabel: "₹35 Lakhs",
  type: "Land",
  category: "Residential",
  status: "For Sale",
  location: {
    area: "Kotagiri",
    locality: "Aravenu",
    district: "Nilgiris",
    state: "Tamil Nadu"
  },
  propertyDetails: {
    bedrooms: null,
    bathrooms: null,
    balconies: null,
    parking: null,
    area: null,
    landArea: "2400 sqft",
    facing: "East"
  },
  amenities: ["Road Access", "Water Source"],
  legal: {
    approval: "DTCP Approved",
    ownership: "Clear Title",
    loanAvailable: true
  },
  contact: {
    name: "Kombalae & Co.",
    phone: "+91 XXXXX XXXXX",
    whatsapp: "+91 XXXXX XXXXX"
  },
  media: {
    thumbnail: "https://via.placeholder.com/300",
    images: []
  },
  postedDate: "2026-05-02",
  featured: false
},

{
  id: 3,
  title: "Tea Estate with Bungalow",
  description: "Well-maintained tea estate with small bungalow and excellent road connectivity.",
  price: 45000000,
  priceLabel: "₹4.5 Cr",
  type: "Tea Estate",
  category: "Commercial",
  status: "For Sale",
  location: {
    area: "Coonoor",
    locality: "Sim’s Park",
    district: "Nilgiris",
    state: "Tamil Nadu"
  },
  propertyDetails: {
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    parking: "2 Cars",
    area: "1500 sqft",
    landArea: "5 Acres",
    facing: "South"
  },
  amenities: ["Estate View", "Water Stream", "Worker Quarters"],
  legal: {
    approval: "Patta",
    ownership: "Clear Title",
    loanAvailable: false
  },
  contact: {
    name: "Kombalae & Co.",
    phone: "+91 XXXXX XXXXX",
    whatsapp: "+91 XXXXX XXXXX"
  },
  media: {
    thumbnail: "https://via.placeholder.com/300",
    images: []
  },
  postedDate: "2026-04-28",
  featured: true
},

{
  id: 4,
  title: "Farmhouse in Gudalur",
  description: "Peaceful farmhouse surrounded by greenery, ideal for weekend getaway.",
  price: 9000000,
  priceLabel: "₹90 Lakhs",
  type: "Farmhouse",
  category: "Residential",
  status: "For Sale",
  location: {
    area: "Gudalur",
    locality: "Pandalur",
    district: "Nilgiris",
    state: "Tamil Nadu"
  },
  propertyDetails: {
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    parking: "1 Car",
    area: "1100 sqft",
    landArea: "1 Acre",
    facing: "West"
  },
  amenities: ["Garden", "Private Land", "Water Supply"],
  legal: {
    approval: "Patta",
    ownership: "Clear Title",
    loanAvailable: false
  },
  contact: {
    name: "Kombalae & Co.",
    phone: "+91 XXXXX XXXXX",
    whatsapp: "+91 XXXXX XXXXX"
  },
  media: {
    thumbnail: "https://via.placeholder.com/300",
    images: []
  },
  postedDate: "2026-05-02",
  featured: false
},

{
  id: 5,
  title: "2BHK Budget Villa",
  description: "Affordable villa with basic amenities, suitable for small family.",
  price: 5500000,
  priceLabel: "₹55 Lakhs",
  type: "Villa",
  category: "Residential",
  status: "For Sale",
  location: {
    area: "Ooty",
    locality: "Ketti",
    district: "Nilgiris",
    state: "Tamil Nadu"
  },
  propertyDetails: {
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    parking: "1 Car",
    area: "1000 sqft",
    landArea: "1200 sqft",
    facing: "East"
  },
  amenities: ["Parking", "Water Supply"],
  legal: {
    approval: "DTCP Approved",
    ownership: "Clear Title",
    loanAvailable: true
  },
  contact: {
    name: "Kombalae & Co.",
    phone: "+91 XXXXX XXXXX",
    whatsapp: "+91 XXXXX XXXXX"
  },
  media: {
    thumbnail: "https://via.placeholder.com/300",
    images: []
  },
  postedDate: "2026-05-02",
  featured: false
},

{
  id: 6,
  title: "Commercial Land near Highway",
  description: "Prime commercial land located near highway, suitable for shops or hotel.",
  price: 20000000,
  priceLabel: "₹2 Cr",
  type: "Land",
  category: "Commercial",
  status: "For Sale",
  location: {
    area: "Coonoor",
    locality: "Mettupalayam Road",
    district: "Nilgiris",
    state: "Tamil Nadu"
  },
  propertyDetails: {
    bedrooms: null,
    bathrooms: null,
    balconies: null,
    parking: null,
    area: null,
    landArea: "5000 sqft",
    facing: "North"
  },
  amenities: ["Highway Access"],
  legal: {
    approval: "Commercial Approved",
    ownership: "Clear Title",
    loanAvailable: true
  },
  contact: {
    name: "Kombalae & Co.",
    phone: "+91 XXXXX XXXXX",
    whatsapp: "+91 XXXXX XXXXX"
  },
  media: {
    thumbnail: "https://via.placeholder.com/300",
    images: []
  },
  postedDate: "2026-04-30",
  featured: true
},

{
  id: 7,
  title: "Luxury Tea Estate",
  description: "Large tea estate with scenic beauty and investment potential.",
  price: 60000000,
  priceLabel: "₹6 Cr",
  type: "Tea Estate",
  category: "Commercial",
  status: "For Sale",
  location: {
    area: "Kotagiri",
    locality: "Longwood",
    district: "Nilgiris",
    state: "Tamil Nadu"
  },
  propertyDetails: {
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    parking: "3 Cars",
    area: "2000 sqft",
    landArea: "8 Acres",
    facing: "East"
  },
  amenities: ["Estate View", "Worker Quarters"],
  legal: {
    approval: "Patta",
    ownership: "Clear Title",
    loanAvailable: false
  },
  contact: {
    name: "Kombalae & Co.",
    phone: "+91 XXXXX XXXXX",
    whatsapp: "+91 XXXXX XXXXX"
  },
  media: {
    thumbnail: "https://via.placeholder.com/300",
    images: []
  },
  postedDate: "2026-05-01",
  featured: true
},

{
  id: 8,
  title: "1BHK Small Farmhouse",
  description: "Compact farmhouse ideal for peaceful living in nature.",
  price: 4000000,
  priceLabel: "₹40 Lakhs",
  type: "Farmhouse",
  category: "Residential",
  status: "For Sale",
  location: {
    area: "Gudalur",
    locality: "Devala",
    district: "Nilgiris",
    state: "Tamil Nadu"
  },
  propertyDetails: {
    bedrooms: 1,
    bathrooms: 1,
    balconies: 1,
    parking: "1 Car",
    area: "800 sqft",
    landArea: "0.5 Acre",
    facing: "South"
  },
  amenities: ["Nature View"],
  legal: {
    approval: "Patta",
    ownership: "Clear Title",
    loanAvailable: false
  },
  contact: {
    name: "Kombalae & Co.",
    phone: "+91 XXXXX XXXXX",
    whatsapp: "+91 XXXXX XXXXX"
  },
  media: {
    thumbnail: "https://via.placeholder.com/300",
    images: []
  },
  postedDate: "2026-05-02",
  featured: false
},

{
  id: 9,
  title: "Modern Villa in Coonoor",
  description: "Stylish villa with modern interiors and scenic view.",
  price: 14000000,
  priceLabel: "₹1.4 Cr",
  type: "Villa",
  category: "Residential",
  status: "For Sale",
  location: {
    area: "Coonoor",
    locality: "Wellington",
    district: "Nilgiris",
    state: "Tamil Nadu"
  },
  propertyDetails: {
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    parking: "2 Cars",
    area: "1600 sqft",
    landArea: "2000 sqft",
    facing: "North"
  },
  amenities: ["Modern Design", "Parking"],
  legal: {
    approval: "DTCP Approved",
    ownership: "Clear Title",
    loanAvailable: true
  },
  contact: {
    name: "Kombalae & Co.",
    phone: "+91 XXXXX XXXXX",
    whatsapp: "+91 XXXXX XXXXX"
  },
  media: {
    thumbnail: "https://via.placeholder.com/300",
    images: []
  },
  postedDate: "2026-05-02",
  featured: true
},

{
  id: 10,
  title: "Budget Plot in Ooty",
  description: "Affordable land suitable for small house construction.",
  price: 2500000,
  priceLabel: "₹25 Lakhs",
  type: "Land",
  category: "Residential",
  status: "For Sale",
  location: {
    area: "Ooty",
    locality: "Thalayathimund",
    district: "Nilgiris",
    state: "Tamil Nadu"
  },
  propertyDetails: {
    bedrooms: null,
    bathrooms: null,
    balconies: null,
    parking: null,
    area: null,
    landArea: "1800 sqft",
    facing: "East"
  },
  amenities: ["Road Access"],
  legal: {
    approval: "DTCP Approved",
    ownership: "Clear Title",
    loanAvailable: true
  },
  contact: {
    name: "Kombalae & Co.",
    phone: "+91 XXXXX XXXXX",
    whatsapp: "+91 XXXXX XXXXX"
  },
  media: {
    thumbnail: "https://via.placeholder.com/300",
    images: []
  },
  postedDate: "2026-05-02",
  featured: false
}

];

export default properties;