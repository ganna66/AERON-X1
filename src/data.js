export const drone = {
  brand: "AERON",
  name: "AERON X1",

  images: {
    hero: " https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1200&q=85",
    camera:
      "https://images.unsplash.com/photo-1495811853829-7f743aca3770?auto=format&fit=crop&w=1200&q=85",
    flying:
      "https://images.unsplash.com/photo-1476933025333-7f84f8303a37?auto=format&fit=crop&w=1200&q=85",
    landscape:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
  },

  tagline: "See the World Differently.",

  hero: {
    label: "THE FUTURE OF AERIAL IMAGING",
    title: "Capture Beyond Boundaries.",
    description:
      "Meet AERON X1, the next generation of intelligent aerial photography. Experience breathtaking 8K visuals, intelligent flight control, and precision engineering designed to take your creativity further.",
    primaryButton: "Explore the Drone",
    secondaryButton: "Watch the Film",
  },

  stats: [
    { value: "8K", label: "Ultra HD Camera" },
    { value: "45 min", label: "Flight Time" },
    { value: "12 km", label: "Max Transmission" },
  ],
};

export const features = [
  {
    id: 1,
    icon: "camera",
    image: drone.images.camera,
    title: "8K Cinematic Camera",
    description:
      "Capture breathtaking details with advanced image stabilization and professional-grade imaging.",
  },
  {
    id: 2,
    icon: "radar",
    image: drone.images.flying,
    title: "Intelligent Flight",
    description:
      "Smart navigation and obstacle detection make every flight smoother and safer.",
  },
  {
    id: 3,
    icon: "fold-horizontal",
    image: drone.images.hero,
    title: "Foldable Design",
    description:
      "Lightweight engineering meets a compact design that travels wherever inspiration takes you.",
  },
  {
    id: 4,
    icon: "gamepad-2",
    image: drone.images.landscape,
    title: "Smart Control",
    description:
      "Enjoy precise flight controls and seamless live video transmission through an intuitive interface.",
  },
];

export const specifications = [
  { label: "Camera", value: "8K Ultra HD" },
  { label: "Flight Time", value: "Up to 45 minutes" },
  { label: "Transmission", value: "Up to 12 km" },
  { label: "Stabilization", value: "3-axis gimbal" },
  { label: "Obstacle Sensing", value: "Omnidirectional" },
  { label: "Maximum Speed", value: "72 km/h" },
  { label: "Weight", value: "720 g" },
  { label: "Connectivity", value: "Wi-Fi 6" },
];

export const testimonials = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Travel Photographer",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=12",
    quote:
      "The image quality is incredible. AERON X1 completely changed the way I capture travel memories.",
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Content Creator",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=47",
    quote:
      "Smooth controls, impressive stabilization, and a design that feels genuinely premium.",
  },
  {
    id: 3,
    name: "John William",
    role: "Photographer",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=13",
    quote:
      "The intelligent flight features make capturing complex shots easier than ever.",
  },
  {
    id: 4,
    name: "Michael Brown",
    role: "Tech Enthusiast",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=11",
    quote:
      "Incredible battery life, compact design, and outstanding performance. This drone exceeded all my expectations.",
  },
  {
    id: 5,
    name: "Cristine Miller",
    role: "Travel Blogger",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=24",
    quote:
      "I've taken this drone on every trip. Its portability and stunning image quality make it an absolute travel essential.",
  },
  {
    id: 6,
    name: "Olivia Martinez",
    role: "Professional Photographer",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=49",
    quote:
      "The level of detail in every shot is outstanding. It gives me the creative freedom to capture perspectives I never could before.",
  },
];

export const plans = [
  {
    id: 1,
    name: "Explorer",
    price: 799,
    description: "Everything you need to start exploring.",
    features: [
      "AERON X1 Drone",
      "Standard Controller",
      "1 Intelligent Battery",
      "Carrying Case",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "Fly More",
    price: 999,
    description: "Ultimate kit for creative professionals.",
    features: [
      "AERON X1 Drone",
      "Smart Controller",
      "3 Intelligent Batteries",
      "Professional Carrying Case",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "Creator Pro",
    price: 1299,
    description: "Your vision, without compromise.",
    features: [
      "Everything in Fly More",
      "ND filter set (ND8/16/32/64)",
      "Pro controller with 5.5' display",
      "12-month AERONE Care plan",
    ],
    popular: false,
  },
];
