import breakfastImg from "../../assets/images/breakfast.jpg";
import lunchImg from "../../assets/images/lunch.jpg";
import dinnerImg from "../../assets/images/dinner.jpg";
import snacksImg from "../../assets/images/snacks.jpg";
import fruitsImg from "../../assets/images/fruits.jpg";
import proteinImg from "../../assets/images/protein.jpg";

export const FEATURES = [
  {
    title: "Smart Nutrition",
    desc: "Get accurate nutritional information for thousands of foods.",
    badge: "5,000+ Foods",
    cta: "Search database",
    bg: "linear-gradient(145deg, #ffffff 0%, #f0fdf4 100%)",
    border: "rgba(22, 163, 74, 0.16)",
    iconBg: "#dcfce7",
    color: "#16a34a",
    icon: "leaf",
  },
  {
    title: "Track Progress",
    desc: "Track your meals, calories and macros with ease.",
    badge: "Live Macros",
    cta: "Log a meal",
    bg: "linear-gradient(145deg, #ffffff 0%, #eff6ff 100%)",
    border: "rgba(2, 132, 199, 0.16)",
    iconBg: "#dbeafe",
    color: "#0284c7",
    icon: "chart",
  },
  {
    title: "Personalized Meals",
    desc: "Get meal plans tailored to your goals and lifestyle.",
    badge: "Tailored Plans",
    cta: "Browse plans",
    bg: "linear-gradient(145deg, #ffffff 0%, #fff7ed 100%)",
    border: "rgba(234, 88, 12, 0.16)",
    iconBg: "#ffedd5",
    color: "#ea580c",
    icon: "utensils",
  },
  {
    title: "Healthier Choices",
    desc: "Discover better food options and build lasting habits.",
    badge: "Smart Swaps",
    cta: "Explore tips",
    bg: "linear-gradient(145deg, #ffffff 0%, #f5f3ff 100%)",
    border: "rgba(124, 58, 237, 0.16)",
    iconBg: "#ede9fe",
    color: "#7c3aed",
    icon: "heart",
  },
];

export const STEPS = [
  {
    num: 1,
    title: "Create Profile",
    desc: "Tell us about yourself, your goals and lifestyle.",
    icon: "user",
    tag: "30 sec setup",
    detail:
      "Add your campus schedule, dietary preferences, and activity level to personalize HealthLens.",
  },
  {
    num: 2,
    title: "Set Goals",
    desc: "Choose your health and nutrition goals.",
    icon: "target",
    tag: "Custom macros",
    detail:
      "Pick daily calorie, protein, and hydration targets tailored for energy, focus, or fitness.",
  },
  {
    num: 3,
    title: "Get Recommendations",
    desc: "Receive personalized meal plans and food suggestions.",
    icon: "list",
    tag: "Smart meals",
    detail:
      "Discover balanced breakfast, lunch, and snack ideas that fit your budget and dorm routine.",
  },
  {
    num: 4,
    title: "Track Progress",
    desc: "Log your meals and track your improvements.",
    icon: "chart",
    tag: "Daily insights",
    detail:
      "Watch your health score climb with effortless meal logging, streak reminders, and weekly trends.",
  },
];

export const CATEGORIES = [
  {
    id: "breakfast",
    title: "Breakfast",
    sub: "Healthy start to your day",
    tag: "320 kcal",
    img: breakfastImg,
    sample: "Oatmeal Bowl with Berries & Chia (320 kcal • 14g Protein)",
  },
  {
    id: "lunch",
    title: "Lunch",
    sub: "Balanced & energizing",
    tag: "38g Protein",
    img: lunchImg,
    sample: "Grilled Chicken Quinoa Bowl (450 kcal • 38g Protein)",
  },
  {
    id: "dinner",
    title: "Dinner",
    sub: "Nutritious & satisfying",
    tag: "490 kcal",
    img: dinnerImg,
    sample: "Herb-Glazed Salmon & Greens (490 kcal • 40g Protein)",
  },
  {
    id: "snacks",
    title: "Snacks",
    sub: "Smart & healthy bites",
    tag: "190 kcal",
    img: snacksImg,
    sample: "Roasted Almonds & Energy Bites (190 kcal • 7g Protein)",
  },
  {
    id: "fruits",
    title: "Fruits",
    sub: "Nature's goodness",
    tag: "High Fiber",
    img: fruitsImg,
    sample: "Berry & Kiwi Antioxidant Cup (110 kcal • High Fiber)",
  },
  {
    id: "protein",
    title: "Protein",
    sub: "Build stronger you",
    tag: "42g Protein",
    img: proteinImg,
    sample: "Chicken & Soft-Boiled Egg Plate (380 kcal • 42g Protein)",
  },
];

export const FOODS = [
  { name: "Oatmeal Bowl", kcal: 320, protein: "14g", tag: "High Fiber" },
  { name: "Grilled Chicken Salad", kcal: 450, protein: "38g", tag: "Balanced" },
  { name: "Green Matcha Smoothie", kcal: 210, protein: "12g", tag: "Antioxidants" },
  { name: "Herb Salmon & Broccoli", kcal: 490, protein: "40g", tag: "Omega-3" },
];

export const NAV_ITEMS = ["Home", "Explore", "Nutrition", "How It Works", "About"];
