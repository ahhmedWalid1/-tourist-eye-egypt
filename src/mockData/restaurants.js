export const restaurants = [
  {
    id: "cairo-egyptian-taverna",
    name: "Egyptian Taverna",
    nameAr: "التافرنا المصرية",
    governorate: "Cairo",
    governorateId: "cairo",
    cuisine: "Egyptian",
    cuisineAr: "مطبخ مصري",
    rating: 4.5,
    cost: 200,
    photoUrl: "https://picsum.photos/seed/te-rest-cairo/960/640",
    gallery: [
      "https://picsum.photos/seed/te-rest-cairo-1/960/640",
      "https://picsum.photos/seed/te-rest-cairo-2/960/640",
    ],
    lat: 30.044,
    lng: 31.235,
    googleMapsUrl:
      "https://www.google.com/maps/place/Cairo+Egyptian+Taverna/",
    streetViewUrl:
      "https://www.google.com/maps/@30.044,31.235,3a,75y,90t/data=!3m8!1e1",
    description:
      "Casual spot serving koshari, grilled meats, and classic Egyptian comfort dishes.",
    descriptionAr:
      "مطعم بسيط يقدم الكشري والمشويات والأكلات المصرية التقليدية.",
    openingHours: "Daily 11:00–23:00",
    tags: ["Koshari", "Local", "Casual"],
    reviews: [
      {
        id: "r1",
        author: "Omar",
        rating: 5,
        date: "2024-02-05",
        text: "Authentic Egyptian flavors at a fair price.",
      },
    ],
  },
  {
    id: "giza-pyramid-view-diner",
    name: "Pyramid View Diner",
    nameAr: "مطعم إطلالة الأهرامات",
    governorate: "Giza",
    governorateId: "giza",
    cuisine: "Grill & Egyptian",
    cuisineAr: "مشويات ومصري",
    rating: 4.4,
    cost: 250,
    photoUrl: "https://picsum.photos/seed/te-rest-giza/960/640",
    gallery: [
      "https://picsum.photos/seed/te-rest-giza-1/960/640",
      "https://picsum.photos/seed/te-rest-giza-2/960/640",
    ],
    lat: 29.976,
    lng: 31.133,
    googleMapsUrl:
      "https://www.google.com/maps/place/Pyramid+View+Restaurant/",
    streetViewUrl:
      "https://www.google.com/maps/@29.976,31.133,3a,75y,90t/data=!3m8!1e1",
    description:
      "Rooftop restaurant with direct views of the pyramids and a menu of grills and mezze.",
    descriptionAr:
      "مطعم رووف بإطلالة مباشرة على الأهرامات يقدم المشويات والمقبلات.",
  },
  {
    id: "luxor-nile-terrace",
    name: "Luxor Nile Terrace",
    nameAr: "تراس النيل بالأقصر",
    governorate: "Luxor",
    governorateId: "luxor",
    cuisine: "Mediterranean & Egyptian",
    cuisineAr: "متوسطي ومصري",
    rating: 4.6,
    cost: 230,
    photoUrl: "https://picsum.photos/seed/te-rest-luxor/960/640",
    gallery: [
      "https://picsum.photos/seed/te-rest-luxor-1/960/640",
      "https://picsum.photos/seed/te-rest-luxor-2/960/640",
    ],
    lat: 25.701,
    lng: 32.643,
    googleMapsUrl:
      "https://www.google.com/maps/place/Luxor+Nile+Terrace/",
    streetViewUrl:
      "https://www.google.com/maps/@25.701,32.643,3a,75y,90t/data=!3m8!1e1",
    description:
      "Open-air terrace on the Nile serving fresh grilled fish, tagines, and mezze.",
    descriptionAr:
      "تراس مفتوح على النيل يقدم الأسماك المشوية والطواجن والمقبلات.",
  },
  {
    id: "aswan-nubian-kitchen",
    name: "Nubian Kitchen",
    nameAr: "مطبخ نوبي",
    governorate: "Aswan",
    governorateId: "aswan",
    cuisine: "Nubian & Egyptian",
    cuisineAr: "نوبي ومصري",
    rating: 4.7,
    cost: 190,
    photoUrl: "https://picsum.photos/seed/te-rest-aswan/960/640",
    gallery: [
      "https://picsum.photos/seed/te-rest-aswan-1/960/640",
      "https://picsum.photos/seed/te-rest-aswan-2/960/640",
    ],
    lat: 24.0885,
    lng: 32.8985,
    googleMapsUrl: "https://www.google.com/maps/place/Nubian+Kitchen/",
    streetViewUrl:
      "https://www.google.com/maps/@24.0885,32.8985,3a,75y,90t/data=!3m8!1e1",
    description:
      "Family-run restaurant serving traditional Nubian dishes with views of the Nile.",
    descriptionAr:
      "مطعم عائلي يقدم أطباق نوبية تقليدية مع إطلالة على النيل.",
  },
  {
    id: "hurghada-seafood-grill",
    name: "Hurghada Seafood Grill",
    nameAr: "مشويات بحرية الغردقة",
    governorate: "Red Sea",
    governorateId: "red-sea",
    cuisine: "Seafood",
    cuisineAr: "مأكولات بحرية",
    rating: 4.5,
    cost: 260,
    photoUrl: "https://picsum.photos/seed/te-rest-redsea/960/640",
    gallery: [
      "https://picsum.photos/seed/te-rest-redsea-1/960/640",
      "https://picsum.photos/seed/te-rest-redsea-2/960/640",
    ],
    lat: 27.214,
    lng: 33.842,
    googleMapsUrl:
      "https://www.google.com/maps/place/Hurghada+Seafood+Grill/",
    streetViewUrl:
      "https://www.google.com/maps/@27.214,33.842,3a,75y,90t/data=!3m8!1e1",
    description:
      "Fresh catch of the day grilled to order, steps from the Red Sea shore.",
    descriptionAr:
      "أسماك طازجة مشوية حسب الطلب على بعد خطوات من شاطئ البحر الأحمر.",
  },
  {
    id: "alex-fish-market",
    name: "Alexandria Fish Market",
    nameAr: "مطعم سوق السمك بالإسكندرية",
    governorate: "Alexandria",
    governorateId: "alexandria",
    cuisine: "Seafood",
    cuisineAr: "مأكولات بحرية",
    rating: 4.6,
    cost: 280,
    photoUrl: "https://picsum.photos/seed/te-rest-alex-1/960/640",
    gallery: [
      "https://picsum.photos/seed/te-rest-alex-1a/960/640",
      "https://picsum.photos/seed/te-rest-alex-1b/960/640",
    ],
    lat: 31.214,
    lng: 29.911,
    googleMapsUrl:
      "https://www.google.com/maps/place/Alexandria+Fish+Market/",
    streetViewUrl:
      "https://www.google.com/maps/@31.214,29.911,3a,75y,90t/data=!3m8!1e1",
    description:
      "Seafood restaurant overlooking the harbor, serving fresh daily catch.",
    descriptionAr:
      "مطعم مأكولات بحرية يطل على الميناء ويقدم أسماكاً طازجة من الصيد اليومي.",
    openingHours: "Daily 12:00–23:00",
    tags: ["Seafood", "Harbor view"],
    reviews: [
      {
        id: "r1",
        author: "Clara",
        rating: 4,
        date: "2023-10-21",
        text: "Fresh fish and a great view of the harbor.",
      },
    ],
  },
  {
    id: "alex-corniche-cafe",
    name: "Corniche Sea Breeze Café",
    nameAr: "كافيه نسيم الكورنيش",
    governorate: "Alexandria",
    governorateId: "alexandria",
    cuisine: "Café & Desserts",
    cuisineAr: "مقهى وحلويات",
    rating: 4.3,
    cost: 150,
    photoUrl: "https://picsum.photos/seed/te-rest-alex-2/960/640",
    gallery: [
      "https://picsum.photos/seed/te-rest-alex-2a/960/640",
      "https://picsum.photos/seed/te-rest-alex-2b/960/640",
    ],
    lat: 31.209,
    lng: 29.913,
    googleMapsUrl:
      "https://www.google.com/maps/place/Alexandria+Corniche+Cafe/",
    streetViewUrl:
      "https://www.google.com/maps/@31.209,29.913,3a,75y,90t/data=!3m8!1e1",
    description:
      "Corniche café with sea views, shisha, and Egyptian desserts.",
    descriptionAr:
      "كافيه على الكورنيش بإطلالة على البحر يقدم الشيشة والحلويات المصرية.",
  },
];


