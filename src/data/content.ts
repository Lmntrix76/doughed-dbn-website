export type MenuItem = {
  id: string;
  name: string;
  desc: string;
  price: number; // mock placeholder pricing — see README for real-price notes
  tags: string[];
  img: string;
  img2?: string;
};

export const MENU: Record<string, MenuItem[]> = {
  Pizza: [
    { id: "margherita", name: "Margherita", desc: "Fior di latte, San Marzano, basil", price: 145, tags: ["V"], img: "/images/margherita.jpg", img2: "/images/margherita-alt.jpg" },
    { id: "bianco", name: "Bianco al Tartufo", desc: "Potato, mushroom, truffle oil, garlic white base — Ishara's pick for something different", price: 185, tags: ["V"], img: "/images/bianco-tartufo.jpg" },
    { id: "burrata-basil", name: "Burrata & Basil", desc: "Fresh burrata, San Marzano, basil oil", price: 175, tags: ["V"], img: "/images/burrata-basil.jpg" },
    { id: "cavolo", name: "Cavolo Viola", desc: "Purple cabbage, seasonal special", price: 160, tags: ["V", "Seasonal"], img: "/images/cavolo-viola.jpg" },
    { id: "calzone", name: "Doughed Calzone-Style", desc: "Folded, ricotta-baked", price: 155, tags: [], img: "/images/calzone.jpg" },
    { id: "garden", name: "Garden Pizza", desc: "Rocket, roasted tomato", price: 150, tags: ["V"], img: "/images/garden-pizza.jpg" },
  ],
  Pasta: [
    { id: "truffle-pasta", name: "Truffle Mushroom Pappardelle", desc: "Wild mushroom, truffle cream, pappardelle", price: 195, tags: [], img: "/images/truffle-pappardelle.jpg" },
    { id: "cream-shells", name: "Cream & Parmesan Shells", desc: "House pasta, parmesan cream", price: 165, tags: ["V"], img: "/images/cream-shells.jpg" },
  ],
  Starters: [
    { id: "burrata-tom", name: "Burrata & Heirloom Tomato", desc: "Fresh burrata, heirloom tomato, basil oil", price: 130, tags: ["V", "GF"], img: "/images/burrata-tomato.jpg" },
    { id: "feta", name: "Whipped Feta, Roast Tomato & Oil", desc: "", price: 95, tags: ["V", "GF"], img: "/images/whipped-feta.jpg" },
    { id: "soup", name: "Tomato Soup, Sourdough", desc: "", price: 85, tags: ["V"], img: "/images/tomato-soup.jpg" },
    { id: "crostini", name: "Garlic Sourdough Crostini", desc: "", price: 65, tags: ["V"], img: "/images/crostini.jpg" },
  ],
  Dolci: [
    { id: "cannoli", name: "Pistachio Cannoli", desc: "", price: 55, tags: ["V"], img: "/images/cannoli.jpg" },
    { id: "tiramisu", name: "Tiramisu", desc: "", price: 85, tags: ["V"], img: "/images/tiramisu.jpg" },
    { id: "cake", name: "Doughed Chocolate Layer Cake", desc: "", price: 85, tags: ["V"], img: "/images/chocolate-cake.jpg" },
    { id: "affogato", name: "Affogato", desc: "", price: 65, tags: ["V"], img: "/images/affogato.jpg" },
    { id: "biscotti", name: "Biscotti", desc: "", price: 35, tags: ["V"], img: "/images/biscotti.jpg" },
  ],
  Drinks: [
    { id: "espresso", name: "Espresso / Cappuccino / Latte", desc: "", price: 38, tags: ["V"], img: "/images/espresso.jpg" },
    { id: "iced-coffee", name: "Iced Coffee", desc: "", price: 45, tags: ["V"], img: "/images/iced-coffee.jpg" },
    { id: "iced-tea", name: "Old School Lemon Iced Tea with Passionfruit", desc: "", price: 55, tags: ["V"], img: "/images/iced-tea.jpg" },
    { id: "mocktail", name: "Seasonal Mocktail", desc: "", price: 65, tags: ["V"], img: "/images/mocktail.jpg" },
  ],
};

export const ALL_ITEMS: MenuItem[] = Object.values(MENU).flat();

export const GALLERY: Record<string, string[]> = {
  Food: ["/images/margherita.jpg", "/images/bianco-tartufo.jpg", "/images/cavolo-viola.jpg", "/images/heart-pizza.jpg", "/images/calzone.jpg", "/images/chocolate-cake.jpg", "/images/tiramisu.jpg", "/images/cannoli.jpg"],
  "Space & Patio": ["/images/patio1.jpg", "/images/patio2.jpg", "/images/patio-evening.jpg", "/images/patio3.jpg", "/images/interior.jpg", "/images/patio4.jpg"],
  "Behind the Dough": ["/images/dough-hands.jpg", "/images/hero-oven.jpg", "/images/barista.jpg", "/images/crostini.jpg"],
};

export const HOURS = [
  { d: "Monday", h: "Closed" },
  { d: "Tuesday", h: "Closed" },
  { d: "Wednesday", h: "11:30 – 20:30" },
  { d: "Thursday", h: "11:30 – 20:30" },
  { d: "Friday", h: "11:30 – 22:00 (later if busy)" },
  { d: "Saturday", h: "11:30 – 22:00 (later if busy)" },
  { d: "Sunday", h: "11:30 – 20:30" },
];

export const OPEN_DAYS: Record<string, string[]> = {
  Wednesday: ["11:30", "12:00", "12:30", "13:00", "17:30", "18:00", "18:30", "19:00", "19:30"],
  Thursday: ["11:30", "12:00", "12:30", "13:00", "17:30", "18:00", "18:30", "19:00", "19:30"],
  Friday: ["11:30", "12:00", "12:30", "13:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"],
  Saturday: ["11:30", "12:00", "12:30", "13:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"],
  Sunday: ["11:30", "12:00", "12:30", "13:00", "17:30", "18:00", "18:30"],
};

export const STATS = [
  { value: 72, suffix: "hr", label: "Cold-Fermented Dough" },
  { value: 9, prefix: "#", label: "In the World, Parma 2025" },
  { value: 45, label: "Seats, Dining Room & Garden" },
  { value: 50, suffix: "+", label: "Countries at Worlds" },
];

export const ACCOLADES = [
  "9th in the World — Pizza Classica, Parma 2025",
  "72-Hour Sourdough",
  "Wood-Fired, Every Pie",
  "Booking Essential",
  "Made in Durban",
];

export const TESTIMONIALS = [
  { quote: "The three-cheese pizza and truffle pasta were incredible, and the service matched the food every step of the way.", name: "Google review" },
  { quote: "That 72-hour sourdough crust is something else — the burrata and tomato salad was just as good.", name: "Google review" },
  { quote: "New favourite pizza-and-pasta spot in the city, hands down.", name: "Google review" },
];
