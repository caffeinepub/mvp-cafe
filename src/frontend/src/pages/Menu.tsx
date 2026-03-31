import { useState } from "react";
import GoldDivider from "../components/GoldDivider";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

type Category = "All" | "Coffee" | "Beverages" | "Snacks" | "Food";

interface MenuItem {
  name: string;
  description: string;
  price: number;
  category: "Coffee" | "Beverages" | "Snacks" | "Food";
  veg: boolean;
  img: string;
}

const menuItems: MenuItem[] = [
  {
    name: "Signature Espresso",
    description: "Single/double shot of our house blend, rich and velvety.",
    price: 180,
    category: "Coffee",
    veg: true,
    img: "photo-1510707577719-ae7c14805e3a",
  },
  {
    name: "Cappuccino",
    description: "Velvety micro-foam milk with a bold espresso base.",
    price: 200,
    category: "Coffee",
    veg: true,
    img: "photo-1572442388796-11668a67e53d",
  },
  {
    name: "Hazelnut Latte",
    description: "Creamy latte infused with our house hazelnut syrup.",
    price: 220,
    category: "Coffee",
    veg: true,
    img: "photo-1541167760496-1628856ab772",
  },
  {
    name: "Cold Brew",
    description: "18-hour cold-steeped smooth and refreshing brew.",
    price: 240,
    category: "Coffee",
    veg: true,
    img: "photo-1461023058943-07fcbe16d735",
  },
  {
    name: "Mocha Frappé",
    description: "Blended chocolate espresso topped with whipped cream.",
    price: 260,
    category: "Coffee",
    veg: true,
    img: "photo-1563889958749-625da6e3b2ff",
  },
  {
    name: "Mango Mojito",
    description: "Fresh mango with mint, lime and chilled soda.",
    price: 180,
    category: "Beverages",
    veg: true,
    img: "photo-1534353436294-0dbd4bdac845",
  },
  {
    name: "Blue Lagoon",
    description: "Refreshing blue curacao mocktail with citrus notes.",
    price: 200,
    category: "Beverages",
    veg: true,
    img: "photo-1544145945-f90425340c7e",
  },
  {
    name: "Masala Chai",
    description: "Classic Indian spiced milk tea — warm and comforting.",
    price: 80,
    category: "Beverages",
    veg: true,
    img: "photo-1556679343-c7306c1976bc",
  },
  {
    name: "Bruschetta",
    description:
      "Toasted ciabatta with tomato, basil and extra virgin olive oil.",
    price: 180,
    category: "Snacks",
    veg: true,
    img: "photo-1572695157366-5e585ab2b69f",
  },
  {
    name: "Paneer Tikka Slider",
    description: "Grilled paneer tikka in soft mini buns with mint chutney.",
    price: 220,
    category: "Snacks",
    veg: true,
    img: "photo-1568901346375-23c9450c58cd",
  },
  {
    name: "Chicken Tikka Slider",
    description: "Spicy grilled chicken tikka in mini buns with aioli.",
    price: 260,
    category: "Snacks",
    veg: false,
    img: "photo-1603360946369-dc9bb6258143",
  },
  {
    name: "Chicken Wings",
    description: "Crispy golden wings served with our signature dipping sauce.",
    price: 320,
    category: "Snacks",
    veg: false,
    img: "photo-1527477396000-e27163b481c2",
  },
  {
    name: "Margherita Pizza",
    description: "Classic fresh tomato sauce with mozzarella and basil.",
    price: 380,
    category: "Food",
    veg: true,
    img: "photo-1574071318508-1cdbab80d002",
  },
  {
    name: "Pasta Arabiata",
    description: "Spicy tomato pasta with garlic, chilli, and fresh herbs.",
    price: 320,
    category: "Food",
    veg: true,
    img: "photo-1551183053-bf91798d765f",
  },
  {
    name: "Chicken Club Sandwich",
    description:
      "Grilled chicken with lettuce, tomato and garlic aioli on sourdough.",
    price: 280,
    category: "Food",
    veg: false,
    img: "photo-1528735602780-2552fd46c7af",
  },
  {
    name: "BBQ Chicken Pizza",
    description: "Smoky BBQ sauce with tender grilled chicken and mozzarella.",
    price: 450,
    category: "Food",
    veg: false,
    img: "photo-1565299624946-b28f40a0ae38",
  },
];

const categories: Category[] = ["All", "Coffee", "Beverages", "Snacks", "Food"];

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const { ref, className } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`${className} menu-card bg-white rounded-2xl overflow-hidden shadow-card border border-cafe-border`}
      style={{ transitionDelay: `${(index % 4) * 0.1}s` }}
      data-ocid={`menu.item.${index + 1}`}
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={`https://images.unsplash.com/${item.img}?w=400&h=300&fit=crop&q=80`}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500"
        />
        <div
          className={`absolute top-3 left-3 w-4 h-4 rounded-sm border-2 ${
            item.veg
              ? "bg-green-600 border-green-600"
              : "bg-red-600 border-red-600"
          }`}
          title={item.veg ? "Vegetarian" : "Non-vegetarian"}
        />
      </div>
      <div className="p-5">
        <h3 className="font-serif text-lg font-semibold text-cafe-text mb-1">
          {item.name}
        </h3>
        <p className="text-cafe-muted text-sm mb-3 leading-relaxed">
          {item.description}
        </p>
        <p className="font-serif text-gold text-xl font-bold">₹{item.price}</p>
      </div>
    </div>
  );
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const heroRef = useScrollAnimation(0.05);

  const filtered =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <main>
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ height: "60vh" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center animate-ken-burns"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-espresso/70" />
        <div
          ref={heroRef.ref}
          className={`${heroRef.className} relative z-10 text-center px-4`}
        >
          <p className="font-script text-gold text-2xl mb-3">MVP Cafe</p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">
            Our Menu
          </h1>
          <p className="font-sans text-white/70 text-lg">
            Crafted with passion, served with love
          </p>
        </div>
      </section>

      <div className="bg-red-600 text-white text-center py-3 px-4 text-sm font-semibold">
        🚫 Dine-in &amp; Takeaway Only — We Do Not Offer Home Delivery
      </div>

      <div className="sticky top-[63px] md:top-[83px] z-40 bg-cream/95 backdrop-blur-sm border-b border-cafe-border shadow-xs">
        <div className="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto py-3">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              data-ocid="menu.tab"
              className={`px-5 py-2 rounded-full font-sans text-sm font-medium flex-shrink-0 transition-all ${
                activeCategory === cat
                  ? "bg-espresso text-gold"
                  : "text-cafe-muted hover:text-cafe-text hover:bg-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <GoldDivider />

      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item, i) => (
              <MenuCard key={item.name} item={item} index={i} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-20" data-ocid="menu.empty_state">
              <p className="font-serif text-cafe-muted text-xl">
                No items in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
