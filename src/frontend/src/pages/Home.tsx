import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiInstagram } from "react-icons/si";
import GoldDivider from "../components/GoldDivider";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const testimonials = [
  {
    name: "Priya Sharma",
    text: "The best coffee I've had in Surat! MVP Cafe has this magical warm ambiance that keeps me coming back every week.",
    stars: 5,
  },
  {
    name: "Rahul Desai",
    text: "Absolutely love their Hazelnut Latte. The staff is super friendly and the place feels like a second home.",
    stars: 5,
  },
  {
    name: "Aisha Patel",
    text: "MVP Cafe is my go-to spot for client meetings. The Chicken Club Sandwich is a must-try — phenomenal!",
    stars: 5,
  },
  {
    name: "Vikram Mehta",
    text: "Perfect blend of great coffee and cozy interiors. Their Cold Brew is the best in the city, no competition.",
    stars: 5,
  },
  {
    name: "Sneha Joshi",
    text: "Every visit feels special. The attention to detail in their coffee preparation is truly something else.",
    stars: 5,
  },
];

const stripPhotos = [
  { id: "photo-1495474472287-4d71bcdd2085", alt: "Cafe interior warm lights" },
  { id: "photo-1442512595331-e89e73853f31", alt: "Coffee being poured" },
  { id: "photo-1509042239860-f550ce710b93", alt: "Latte art" },
  { id: "photo-1611478296458-9a65f0b28028", alt: "Cafe ambiance" },
  { id: "photo-1463797221720-6b07e6426c24", alt: "Coffee shop corner" },
  { id: "photo-1556742049-0cfed4f6a45d", alt: "Specialty coffee" },
  { id: "photo-1525610553991-2bede1a236e2", alt: "Coffee beans" },
  { id: "photo-1501339847302-ac426a4a7cbb", alt: "Cozy cafe seating" },
];

const instagramPhotos = [
  { id: "photo-1495474472287-4d71bcdd2085", alt: "Cozy cafe corner" },
  { id: "photo-1509042239860-f550ce710b93", alt: "Latte art close-up" },
  { id: "photo-1442512595331-e89e73853f31", alt: "Coffee pour" },
  { id: "photo-1611478296458-9a65f0b28028", alt: "MVP Cafe ambiance" },
  { id: "photo-1510707577719-ae7c14805e3a", alt: "Espresso shot" },
  { id: "photo-1541167760496-1628856ab772", alt: "Hazelnut latte" },
];

function HeroWords() {
  const words = ["Welcome", "to", "MVP", "Cafe"];
  return (
    <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
      {words.map((word, i) => (
        <span
          key={word}
          className="inline-block mr-3 word-reveal"
          style={{ animationDelay: `${0.5 + i * 0.2}s` }}
        >
          {word}
        </span>
      ))}
    </h1>
  );
}

function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally omit next to avoid re-registering
  useEffect(() => {
    timerRef.current = setInterval(next, 4000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const t = testimonials[current];

  return (
    <div className="relative">
      <div className="bg-white rounded-2xl p-8 shadow-card text-center max-w-2xl mx-auto min-h-[200px] flex flex-col justify-center">
        <div className="flex justify-center gap-1 mb-4">
          {Array.from({ length: t.stars }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stars have no unique identity
            <Star key={i} className="w-5 h-5 fill-gold text-gold" />
          ))}
        </div>
        <p className="text-cafe-muted italic font-sans text-base leading-relaxed mb-4">
          "{t.text}"
        </p>
        <p className="font-script text-espresso text-xl">{t.name}</p>
      </div>
      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          type="button"
          onClick={prev}
          className="w-10 h-10 rounded-full border-2 border-gold text-gold flex items-center justify-center hover:bg-gold hover:text-espresso transition-colors"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              // biome-ignore lint/suspicious/noArrayIndexKey: stable dot navigation
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i === current ? "bg-gold" : "bg-cafe-border"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          className="w-10 h-10 rounded-full border-2 border-gold text-gold flex items-center justify-center hover:bg-gold hover:text-espresso transition-colors"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function FeaturedCard({
  img,
  name,
  desc,
  price,
  veg,
  delay,
}: {
  img: string;
  name: string;
  desc: string;
  price: string;
  veg: boolean;
  delay: number;
}) {
  const { ref, className } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`${className} menu-card bg-white rounded-2xl overflow-hidden shadow-card border border-cafe-border`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="relative overflow-hidden h-52">
        <img
          src={`https://images.unsplash.com/${img}?w=400&q=80`}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-serif text-lg font-semibold text-cafe-text">
            {name}
          </h3>
          <span
            className={`w-3 h-3 rounded-sm border-2 flex-shrink-0 ${
              veg
                ? "border-green-600 bg-green-600"
                : "border-red-600 bg-red-600"
            }`}
            title={veg ? "Vegetarian" : "Non-vegetarian"}
          />
        </div>
        <p className="text-cafe-muted text-sm mb-3 leading-relaxed">{desc}</p>
        <p className="font-serif text-gold text-xl font-bold">{price}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const aboutRef = useScrollAnimation();
  const aboutImgRef = useScrollAnimation();
  const featuredRef = useScrollAnimation();
  const testimonialRef = useScrollAnimation();
  const instaRef = useScrollAnimation();

  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden grain-overlay">
        <div
          className="absolute inset-0 bg-cover bg-center animate-ken-burns"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <span
            className="inline-flex items-center gap-2 bg-red-600/90 text-white text-xs font-semibold px-4 py-2 rounded-full mb-8 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            🚫 No Home Delivery — Dine-in & Takeaway Only
          </span>
          <HeroWords />
          <p
            className="font-script text-gold text-2xl md:text-3xl mb-3 word-reveal"
            style={{ animationDelay: "1.3s" }}
          >
            Your Perfect Coffee Moment
          </p>
          <p
            className="text-white/80 font-sans text-base md:text-lg mb-10 word-reveal"
            style={{ animationDelay: "1.5s" }}
          >
            Dine-in &amp; Takeaway&nbsp;&nbsp;|&nbsp;&nbsp;Surat, Gujarat
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center word-reveal"
            style={{ animationDelay: "1.7s" }}
          >
            <Link
              to="/menu"
              data-ocid="hero.primary_button"
              className="btn-gold text-center font-semibold"
            >
              Explore Menu
            </Link>
            <Link
              to="/contact"
              data-ocid="hero.secondary_button"
              className="btn-outline-gold text-center font-semibold"
            >
              Find Us
            </Link>
          </div>
        </div>
      </section>

      {/* Photo Strip */}
      <div className="bg-espresso py-4 overflow-hidden" aria-hidden="true">
        <div className="flex gap-4 photo-strip-inner">
          {[...stripPhotos, ...stripPhotos].map((photo, i) => (
            <img
              key={`${photo.id}-${i}`}
              src={`https://images.unsplash.com/${photo.id}?w=300&h=200&fit=crop&q=70`}
              alt={photo.alt}
              loading="lazy"
              className="w-[280px] h-[180px] object-cover rounded-lg flex-shrink-0"
            />
          ))}
        </div>
      </div>

      <GoldDivider />

      {/* About */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div ref={aboutRef.ref} className={aboutRef.className}>
            <p className="font-script text-gold text-xl mb-3">Our Story</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cafe-text mb-6 leading-tight">
              Born From a Love of Coffee
            </h2>
            <p className="text-cafe-muted leading-relaxed mb-4">
              MVP Cafe began with a simple dream — to create a space in Surat
              where every cup tells a story. We source the finest single-origin
              beans, roasted to perfection, and craft each beverage with care
              and precision.
            </p>
            <p className="text-cafe-muted leading-relaxed mb-6">
              From our hand-pulled espressos to our carefully curated menu,
              everything at MVP Cafe is designed to give you the perfect coffee
              moment. Whether you're catching up with friends or finding your
              morning rhythm, we're here for it.
            </p>
            <div className="flex gap-8">
              <div>
                <p className="font-serif text-3xl font-bold text-gold">5+</p>
                <p className="text-cafe-muted text-sm">Years of Excellence</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-gold">200+</p>
                <p className="text-cafe-muted text-sm">Happy Guests Daily</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-gold">30+</p>
                <p className="text-cafe-muted text-sm">Menu Items</p>
              </div>
            </div>
          </div>
          <div
            ref={aboutImgRef.ref}
            className={`${aboutImgRef.className} grid grid-cols-2 gap-4`}
          >
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=300&h=380&fit=crop&q=80"
              alt="MVP Cafe interior"
              loading="lazy"
              className="rounded-2xl object-cover w-full h-64 shadow-card"
            />
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=200&fit=crop&q=80"
              alt="Coffee being brewed"
              loading="lazy"
              className="rounded-2xl object-cover w-full h-36 shadow-card mt-8"
            />
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=200&fit=crop&q=80"
              alt="Latte art at MVP Cafe"
              loading="lazy"
              className="rounded-2xl object-cover w-full h-36 shadow-card -mt-4 col-span-1"
            />
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* Featured */}
      <section className="py-20 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div
            ref={featuredRef.ref}
            className={`${featuredRef.className} text-center mb-14`}
          >
            <p className="font-script text-gold text-xl mb-2">Must Try</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cafe-text">
              Our Bestsellers
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeaturedCard
              img="photo-1510707577719-ae7c14805e3a"
              name="Signature Espresso"
              desc="Single/double shot of our house blend, rich and velvety."
              price="₹180"
              veg={true}
              delay={0}
            />
            <FeaturedCard
              img="photo-1541167760496-1628856ab772"
              name="Hazelnut Latte"
              desc="Creamy latte infused with our house hazelnut syrup."
              price="₹220"
              veg={true}
              delay={0.1}
            />
            <FeaturedCard
              img="photo-1528735602780-2552fd46c7af"
              name="Chicken Club Sandwich"
              desc="Grilled chicken with fresh lettuce, tomato and garlic aioli."
              price="₹280"
              veg={false}
              delay={0.2}
            />
          </div>
          <div className="text-center mt-10">
            <Link
              to="/menu"
              data-ocid="featured.primary_button"
              className="btn-gold inline-block"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      <GoldDivider />

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div
            ref={testimonialRef.ref}
            className={`${testimonialRef.className} text-center mb-14`}
          >
            <p className="font-script text-gold text-xl mb-2">Reviews</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cafe-text">
              What Our Guests Say
            </h2>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      <GoldDivider />

      {/* Instagram Grid */}
      <section className="py-20 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div
            ref={instaRef.ref}
            className={`${instaRef.className} text-center mb-12`}
          >
            <p className="font-script text-gold text-xl mb-2">Social</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-cafe-text">
              Follow Our Story
            </h2>
            <p className="text-cafe-muted mt-2 flex items-center justify-center gap-2">
              <SiInstagram className="w-4 h-4 text-gold" />
              @mvpcafe
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {instagramPhotos.map((photo, i) => (
              <div
                key={photo.id}
                className="insta-item relative overflow-hidden rounded-xl aspect-square shadow-card"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <img
                  src={`https://images.unsplash.com/${photo.id}?w=400&h=400&fit=crop&q=80`}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="insta-overlay absolute inset-0 bg-espresso/60 flex items-center justify-center">
                  <SiInstagram className="w-8 h-8 text-gold" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
