import { Calendar, Clock, MapPin } from "lucide-react";
import GoldDivider from "../components/GoldDivider";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const upcomingEvents = [
  {
    name: "Coffee Tasting Evening",
    date: "April 15, 2026",
    time: "6:00 PM – 9:00 PM",
    description:
      "An intimate evening exploring single-origin coffees from around the world. Led by our head barista, this guided tasting will transform how you experience coffee.",
    img: "photo-1511920170033-f8396924c348",
    tag: "Premium Experience",
  },
  {
    name: "Live Acoustic Night",
    date: "May 3, 2026",
    time: "7:00 PM – 10:00 PM",
    description:
      "Unwind to the soothing sounds of live acoustic music paired with your favorite coffee. A perfect evening to relax with friends in our cozy ambiance.",
    img: "photo-1415886916929-1a36e6c7a0dc",
    tag: "Live Music",
  },
];

const pastEvents = [
  {
    name: "Jazz & Coffee Morning",
    date: "March 2026",
    img: "photo-1511920170033-f8396924c348",
  },
  {
    name: "Valentine's Coffee Special",
    date: "February 2026",
    img: "photo-1495474472287-4d71bcdd2085",
  },
  {
    name: "New Year Brunch",
    date: "January 2026",
    img: "photo-1442512595331-e89e73853f31",
  },
];

function EventCard({
  event,
  index,
}: { event: (typeof upcomingEvents)[0]; index: number }) {
  const { ref, className } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`${className} menu-card bg-white rounded-2xl overflow-hidden shadow-card border border-cafe-border`}
      style={{ transitionDelay: `${index * 0.15}s` }}
      data-ocid={`events.item.${index + 1}`}
    >
      <div className="relative overflow-hidden h-56">
        <img
          src={`https://images.unsplash.com/${event.img}?w=600&h=400&fit=crop&q=80`}
          alt={event.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <span className="absolute top-4 left-4 bg-gold text-espresso text-xs font-bold px-3 py-1 rounded-full">
          {event.tag}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-serif text-2xl font-bold text-cafe-text mb-3">
          {event.name}
        </h3>
        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-center gap-2 text-cafe-muted text-sm">
            <Calendar className="w-4 h-4 text-gold" />
            {event.date}
          </div>
          <div className="flex items-center gap-2 text-cafe-muted text-sm">
            <Clock className="w-4 h-4 text-gold" />
            {event.time}
          </div>
          <div className="flex items-center gap-2 text-cafe-muted text-sm">
            <MapPin className="w-4 h-4 text-gold" />
            MVP Cafe, Surat
          </div>
        </div>
        <p className="text-cafe-muted text-sm leading-relaxed mb-6">
          {event.description}
        </p>
        <button
          type="button"
          className="btn-gold w-full text-center text-sm"
          data-ocid={`events.primary_button.${index + 1}`}
        >
          Reserve Spot
        </button>
      </div>
    </div>
  );
}

export default function Events() {
  const heroRef = useScrollAnimation(0.05);
  const pastRef = useScrollAnimation();

  return (
    <main>
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ height: "50vh" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center animate-ken-burns"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-espresso/65" />
        <div
          ref={heroRef.ref}
          className={`${heroRef.className} relative z-10 text-center px-4`}
        >
          <p className="font-script text-gold text-2xl mb-3">MVP Cafe</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            What's Happening
          </h1>
          <p className="font-sans text-white/70 text-lg">
            Events, experiences &amp; evenings to remember
          </p>
        </div>
      </section>

      <GoldDivider />

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-script text-gold text-xl mb-2">
              Mark Your Calendar
            </p>
            <h2 className="font-serif text-4xl font-bold text-cafe-text">
              Upcoming Events
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {upcomingEvents.map((event, i) => (
              <EventCard key={event.name} event={event} index={i} />
            ))}
          </div>
        </div>
      </section>

      <GoldDivider />

      <section className="py-16 px-4 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div
            ref={pastRef.ref}
            className={`${pastRef.className} text-center mb-12`}
          >
            <p className="font-script text-gold text-xl mb-2">Memories</p>
            <h2 className="font-serif text-4xl font-bold text-cafe-text">
              Past Events
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {pastEvents.map((event, i) => (
              <div
                key={event.name}
                className="rounded-2xl overflow-hidden shadow-card border border-cafe-border opacity-80"
                data-ocid={`events.past.item.${i + 1}`}
              >
                <div className="relative h-44 grayscale">
                  <img
                    src={`https://images.unsplash.com/${event.img}?w=400&h=300&fit=crop&q=70`}
                    alt={event.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-espresso/30" />
                </div>
                <div className="p-4 bg-white">
                  <h3 className="font-serif text-lg font-semibold text-cafe-text">
                    {event.name}
                  </h3>
                  <p className="text-cafe-muted text-sm mt-1">{event.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
