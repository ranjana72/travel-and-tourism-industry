// Dummy data for destinations, packages, reviews, and bookings
const destinations = [
  {
    id: 1,
    name: "Santorini, Greece",
    location: "Europe",
    category: "Beach",
    price: 850,
    rating: 4.8,
    days: 5,
    image:
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    name: "Kyoto, Japan",
    location: "Asia",
    category: "Culture",
    price: 920,
    rating: 4.7,
    days: 6,
    image:
      "https://images.unsplash.com/photo-1504788363733-507549153474?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    name: "Bali, Indonesia",
    location: "Asia",
    category: "Beach",
    price: 640,
    rating: 4.6,
    days: 7,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    name: "Banff, Canada",
    location: "America",
    category: "Adventure",
    price: 780,
    rating: 4.9,
    days: 5,
    image:
      "https://images.unsplash.com/photo-1508264165352-258859e62245?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    name: "Cappadocia, Turkey",
    location: "Europe",
    category: "Adventure",
    price: 710,
    rating: 4.7,
    days: 4,
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    name: "Maui, Hawaii",
    location: "America",
    category: "Beach",
    price: 980,
    rating: 4.8,
    days: 6,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 7,
    name: "Kathmandu, Nepal",
    location: "Asia",
    category: "Culture",
    price: 73150,
    currency: "NPR",
    rating: 4.6,
    days: 4,
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 8,
    name: "Pokhara, Nepal",
    location: "Asia",
    category: "Adventure",
    price: 90440,
    currency: "NPR",
    rating: 4.8,
    days: 5,
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 9,
    name: "Chitwan National Park, Nepal",
    location: "Asia",
    category: "Adventure",
    price: 82460,
    currency: "NPR",
    rating: 4.7,
    days: 3,
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 10,
    name: "Everest Base Camp, Nepal",
    location: "Asia",
    category: "Adventure",
    price: 159600,
    currency: "NPR",
    rating: 4.9,
    days: 14,
    image:
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 11,
    name: "Lumbini, Nepal",
    location: "Asia",
    category: "Culture",
    price: 63840,
    currency: "NPR",
    rating: 4.5,
    days: 2,
    image:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 12,
    name: "Annapurna Circuit, Nepal",
    location: "Asia",
    category: "Adventure",
    price: 146300,
    currency: "NPR",
    rating: 4.8,
    days: 12,
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
  },
];

const reviews = [
  {
    user: "Anita Sharma",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=60",
    rating: 5,
    comment: "Magical sunsets and seamless bookings. Highly recommend!",
  },
  {
    user: "Michael Chen",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=60",
    rating: 4,
    comment: "Great customer support and curated experiences.",
  },
  {
    user: "Sara Johnson",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=60",
    rating: 5,
    comment: "Loved the beach package—smooth from search to checkout.",
  },
  {
    user: "Rajesh Thapa",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=60",
    rating: 5,
    comment: "Visited Kathmandu and Pokhara - the ancient temples and mountain views were breathtaking! The local guides were knowledgeable and friendly.",
    destination: "Kathmandu, Nepal",
  },
  {
    user: "Emma Wilson",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=60",
    rating: 5,
    comment: "Everest Base Camp trek was a life-changing experience! The organization was perfect, and our guide ensured our safety throughout the journey. Highly recommend!",
    destination: "Everest Base Camp, Nepal",
  },
  {
    user: "David Kumar",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=60",
    rating: 4,
    comment: "Pokhara was amazing! The paragliding over Phewa Lake and sunrise views of Annapurna range were unforgettable. Great value for money in NPR!",
    destination: "Pokhara, Nepal",
  },
  {
    user: "Priya Shrestha",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=60",
    rating: 5,
    comment: "Chitwan National Park safari was incredible! Saw rhinos, elephants, and even a tiger. The jungle walk and canoe ride were highlights. Worth every rupee!",
    destination: "Chitwan National Park, Nepal",
  },
  {
    user: "James Anderson",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=60",
    rating: 5,
    comment: "Annapurna Circuit trek exceeded all expectations! The diverse landscapes, from rice terraces to high-altitude deserts, were stunning. Best trek of my life!",
    destination: "Annapurna Circuit, Nepal",
  },
  {
    user: "Meera Gurung",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=60",
    rating: 4,
    comment: "Lumbini, the birthplace of Buddha, was a peaceful and spiritual experience. The monasteries from different countries were beautiful. A must-visit for culture lovers!",
    destination: "Lumbini, Nepal",
  },
  {
    user: "Tom Brown",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=60",
    rating: 5,
    comment: "Kathmandu's Durbar Square and Swayambhunath Stupa were incredible! The rich history and vibrant culture made this trip unforgettable. Great local food too!",
    destination: "Kathmandu, Nepal",
  },
];

const bookings = [
  {
    id: "BK-1024",
    destination: "Bali, Indonesia",
    date: "2025-02-12",
    status: "Upcoming",
    guests: 2,
  },
  {
    id: "BK-1025",
    destination: "Kyoto, Japan",
    date: "2024-12-20",
    status: "Completed",
    guests: 1,
  },
  {
    id: "BK-1026",
    destination: "Banff, Canada",
    date: "2025-01-05",
    status: "Cancelled",
    guests: 3,
  },
];

const notifications = [
  { title: "System Update", detail: "New reporting tools deployed." },
  { title: "Promo", detail: "Winter wonderland deals are live." },
  { title: "Alert", detail: "Verify supplier contracts for Q1." },
];

