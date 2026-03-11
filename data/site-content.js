export const siteMeta = {
  name: "WokiWok",
  title: "WokiWok Asian Food",
  description:
    "A modern Next.js rebuild of the WokiWok restaurant site for Paralimni, Cyprus.",
  location: "Paralimni, Cyprus",
  address: "WokiWok Asian Food, 1st April 103, Paralimni 5280, Cyprus",
  hours: "Tue - Sun | 12:00 - 15:00 and 18:00 - 23:00",
  phoneLabel: "+357 23 102810",
  phoneLink: "tel:+35723102810",
  emailLabel: "orders@wokiwok.eu",
  emailLink: "mailto:orders@wokiwok.eu",
  facebook:
    "https://www.facebook.com/wokiwokAsianFoodTakeAway",
  instagram:
    "https://www.instagram.com/explore/locations/1027315517/wokiwok-asian-food/",
  foody:
    "https://www.foody.com.cy/delivery/paralimni/wokiwok-asian-food",
  wolt:
    "https://wolt.com/en/cyp/ammochostos/restaurant/wokiwok",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6533.542348325458!2d33.978076592590334!3d35.037454026299315!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14dfc5832ddd3b27%3A0x19733f59df9037c!2sWokiwok%20Asian%20Food!5e0!3m2!1sen!2sus!4v1732975200070!5m2!1sen!2sus",
};

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Wok Menu", href: "/wok-menu" },
  { label: "Sushi Menu", href: "/sushi-menu" },
  { label: "Contact", href: "/#contact" },
  { label: "Privacy", href: "/privacy-policy" },
];

export const heroSlides = [
  "/image/Food/wPT_Crispy%20aromatic%20Duck.jpg",
  "/image/Food/wPT_Mixed%20seafood%20noodles.jpg",
  "/image/Food/wPT_Pad%20Thai%20noodles%20chicken.jpg",
];

export const deliveryPartners = [
  {
    name: "Foody",
    href: siteMeta.foody,
    logo: "/image/FoodieWolt/foody_logo.png",
  },
  {
    name: "Wolt",
    href: siteMeta.wolt,
    logo: "/image/FoodieWolt/wolt-logo.png",
  },
];

export const aboutStory = {
  eyebrow: "About us",
  title: "Asian comfort food with a bold WokiWok edge.",
  description:
    "At WokiWok, we bring the timeless allure of Asian flavors with a refined twist. Our mission in culinary artistry is to make each dish an unforgettable experience, offering a journey through the richness of Asian tradition.",
  image: "/image/Food/wPT_Pork%20katsu%20curry%20.jpg",
  accents: ["/image/union.png", "/image/garbage.png"],
};

export const menuHighlights = [
  {
    title: "Wok menu",
    description:
      "Explore soups, starters, curries, noodles, rice dishes, seafood, and more in one organized menu.",
    actionLabel: "Browse full menu",
    actionHref: "/wok-menu",
    image: "/image/Food/wPT_Crispy%20aromatic%20Duck.jpg",
  },
  {
    title: "Sushi menu",
    description:
      "Browse nigiri, uramaki, sashimi, hosomaki, and signature rolls in the full sushi menu.",
    actionLabel: "Browse sushi menu",
    actionHref: "/sushi-menu",
    image: "/image/sushi/sushi/sushi%20photos%202025-18-min.png",
  },
];

export const specialItems = [
  {
    title: "Freshly Made Nigiri",
    description:
      "We always make sure our products are the best quality there is before they get to you. Visit us and pick your favorite.",
    image: "/image/sushi.jpg",
  },
  {
    title: "Korean Chicken",
    description:
      "One of the house favorites: crispy tempura-fried chicken cubes with a spicy Korean sauce and sesame finish.",
    image: "/image/udon.jpg",
  },
  {
    title: "Pad Thai Noodles with Prawns",
    description:
      "A spicy crowd-pleaser layered with prawns, vegetables, and the full WokiWok flavor hit.",
    image: "/image/tempura.jpg",
  },
];

export const galleryImages = [
  "/image/image_slide1.jpg",
  "/image/image_slide2.jpg",
  "/image/image_slide3.jpg",
  "/image/image_slide4.jpg",
];

export const visitCards = [
  {
    title: "Our restaurant",
    value: siteMeta.address,
  },
  {
    title: "Opening hours",
    value: siteMeta.hours,
  },
  {
    title: "For orders",
    value: `${siteMeta.phoneLabel} | ${siteMeta.emailLabel}`,
  },
];


