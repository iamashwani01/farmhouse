
import hero1 from "./images/hero1.jpg";
import hero2 from "./images/hero2.jpg";
import hero3 from "./images/hero3.jpg";

export const heroCards = [
  {
    id: "interior",
    title: "Crafting Your Dream Space",
    subtitle: "Transforming interiors with elegance and precision.",
    button: "Explore Services",
    image: hero1,
    link: "/interior",
  },
  {
    id: "construction",
    title: "Building Excellence, Brick by Brick",
    subtitle: "Strong foundations for your dream projects.",
    button: "Learn More",
    image: hero2,
    link: "/construction",
  },
  {
    id: "furniture",
    title: "Furnishing Your Style, Defining Your Comfort",
    subtitle: "Furniture that blends style and functionality.",
    button: "Shop Furniture",
    image: hero3,
    link: "/furniture",
  },
];

export const navbarData = {
  logo: "HomeCraft",
  links: [
    { name: "Interior Design", href: "#interior" },
    { name: "Civil Construction", href: "#construction" },
    { name: "Furniture", href: "#furniture" },
    { name: "Plumbing And Electrician", href: "#services" },
  ],
  cta: {
    text: "Get a Quote",
    href: "#quote", 
  },
};


export const servicesData = {
  title: "Reliable Plumbing & Electrician Services",
  subtitle:
    "Our skilled plumbers and electricians provide top-notch services for installations, repairs, and maintenance. We ensure safety and efficiency in every task.",
  cta: {
    text: "Book a Service",
    href: "#contact",
  },
  cards: [
    {
      id: "plumbing",
      icon: "🚰",
      title: "Plumbing Solutions",
      description:
        "From leaky faucets to pipe installations, we handle all your plumbing needs with precision and care.",
    },
    {
      id: "electrical",
      icon: "💡",
      title: "Electrical Expertise",
      description:
        "Our certified electricians offer a wide range of services, from wiring to lighting, ensuring your home's electrical system is safe and up to code.",
    },
  ],
};
