import type { ReactNode } from "react";

export type Feature = {
  title: string;
  description: string;
  icon: ReactNode;
};

export type Dish = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
};

export type Amenity = {
  title: string;
  icon: ReactNode;
};

export type Review = {
  name: string;
  rating: number;
  text: string;
  date: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
};

export const CONTACT = {
  name: "Om Mannat Dhaba",
  address: "NH 58, Vill - Barla, Delhi Haridwar Road, Muzaffarnagar, Uttar Pradesh - 251307",
  phone: "+91 74970 96715",
  phoneHref: "tel:+917497096715",
  whatsapp: "917497096715",
  email: "skthakur333111@gmail.com",
  hours: "Always Open",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3495.1234567890123!2d77.73456789012345!3d29.473456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDI4JzI0LjQiTiA3N8KwNDQnMDQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Om+Mannat+Dhaba,NH+58,Vill+Barla,Muzaffarnagar,Uttar+Pradesh,251307",
};

export const DISHES: Dish[] = [
  {
    id: "dal-makhani",
    name: "Dal Makhani",
    price: 180,
    description: "Creamy black lentils slow-cooked overnight with butter, cream and aromatic spices.",
    image: "/images/dal-makhani.jpg",
  },
  {
    id: "butter-chicken",
    name: "Butter Chicken",
    price: 320,
    description: "Tandoori chicken simmered in a rich, velvety tomato-butter gravy.",
    image: "/images/butter-chicken.jpg",
  },
  {
    id: "shahi-paneer",
    name: "Shahi Paneer",
    price: 280,
    description: "Soft cottage cheese cubes in a royal creamy saffron and cashew gravy.",
    image: "/images/shahi-paneer.jpg",
  },
  {
    id: "kadhai-paneer",
    name: "Kadhai Paneer",
    price: 260,
    description: "Paneer tossed with crunchy bell peppers and onions in a spicy kadhai masala.",
    image: "/images/kadhai-paneer.jpg",
  },
  {
    id: "mix-veg",
    name: "Mix Veg",
    price: 200,
    description: "Seasonal garden vegetables cooked in a fragrant, mildly spiced curry.",
    image: "/images/mix-veg.jpg",
  },
  {
    id: "tandoori-roti",
    name: "Tandoori Roti",
    price: 20,
    description: "Whole wheat flatbread baked in a traditional clay tandoor, served hot.",
    image: "/images/tandoori-roti.jpg",
  },
  {
    id: "naan",
    name: "Naan",
    price: 60,
    description: "Soft, fluffy leavened bread brushed with butter and fresh coriander.",
    image: "/images/naan.jpg",
  },
  {
    id: "lassi",
    name: "Lassi",
    price: 90,
    description: "Churned yogurt drink, sweetened and served ice-cold in a clay glass.",
    image: "/images/lassi.jpg",
  },
  {
    id: "tea",
    name: "Tea",
    price: 30,
    description: "Aromatic Indian masala chai brewed with ginger, cardamom and love.",
    image: "/images/tea.jpg",
  },
];

export const REVIEWS: Review[] = [
  {
    name: "Rahul Sharma",
    rating: 5,
    date: "2 weeks ago",
    text: "Best highway dhaba on NH 58. Dal makhani and butter chicken were outstanding. Clean washrooms and ample parking.",
  },
  {
    name: "Priya Verma",
    rating: 5,
    date: "1 month ago",
    text: "A perfect family stop. Food is hygienic, service is quick and the lassi is to die for. Highly recommended!",
  },
  {
    name: "Amit Khanna",
    rating: 4,
    date: "2 months ago",
    text: "Great taste, authentic North Indian flavours and very reasonable prices. The tandoori rotis are freshly made.",
  },
  {
    name: "Sneha Patel",
    rating: 5,
    date: "3 months ago",
    text: "We stop here every time we travel to Haridwar. The AC hall is comfortable and the staff is very courteous.",
  },
];

export const GALLERY: GalleryItem[] = [
  { src: "/images/hero.jpg", alt: "North Indian feast at Om Mannat Dhaba" },
  { src: "/images/butter-chicken.jpg", alt: "Creamy Butter Chicken" },
  { src: "/images/shahi-paneer.jpg", alt: "Royal Shahi Paneer" },
  { src: "/images/dal-makhani.jpg", alt: "Rich Dal Makhani" },
  { src: "/images/kadhai-paneer.jpg", alt: "Spicy Kadhai Paneer" },
  { src: "/images/naan.jpg", alt: "Buttery Naan" },
  { src: "/images/lassi.jpg", alt: "Chilled Lassi in kulhad" },
  { src: "/images/tandoori-roti.jpg", alt: "Tandoori Roti" },
  { src: "/images/mix-veg.jpg", alt: "Colorful Mix Veg" },
  { src: "/images/tea.jpg", alt: "Hot Masala Chai" },
  {
    src: "https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=800&q=80",
    alt: "Traditional Indian dhaba ambiance",
  },
  {
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    alt: "Family dining at highway restaurant",
  },
];
