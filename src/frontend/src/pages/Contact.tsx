import { CheckCircle, Clock, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiInstagram } from "react-icons/si";
import GoldDivider from "../components/GoldDivider";
import { useActor } from "../hooks/useActor";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function Contact() {
  const { actor } = useActor();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const heroRef = useScrollAnimation(0.05);
  const infoRef = useScrollAnimation();
  const formRef = useScrollAnimation();

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.phone.trim()) errs.phone = "Phone is required";
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s+/g, "")))
      errs.phone = "Enter a valid 10-digit Indian mobile number";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      if (actor) {
        await actor.saveContactForm(form.name, form.phone, form.message);
      }
      setSuccess(true);
      setForm({ name: "", phone: "", message: "" });
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const infoCards = [
    {
      icon: <MapPin className="w-6 h-6 text-gold" />,
      title: "Address",
      content: "Shop No. 12, Vesu Main Road\nSurat, Gujarat 395007",
      red: false,
    },
    {
      icon: <Phone className="w-6 h-6 text-gold" />,
      title: "Phone",
      content: "+91 98765 43210",
      red: false,
    },
    {
      icon: <Clock className="w-6 h-6 text-gold" />,
      title: "Opening Hours",
      content: "Monday – Sunday\n8:00 AM – 11:00 PM",
      red: false,
    },
    {
      icon: <span className="text-2xl">🚫</span>,
      title: "Delivery Policy",
      content: "No Home Delivery\nDine-in & Takeaway Only",
      red: true,
    },
  ];

  return (
    <main>
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ height: "40vh" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1463797221720-6b07e6426c24?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-espresso/70" />
        <div
          ref={heroRef.ref}
          className={`${heroRef.className} relative z-10 text-center px-4`}
        >
          <p className="font-script text-gold text-2xl mb-3">Come Visit Us</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Visit Us
          </h1>
          <p className="font-sans text-white/70">
            We'd love to see you at MVP Cafe
          </p>
        </div>
      </section>

      <GoldDivider />

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div
            ref={infoRef.ref}
            className={`${infoRef.className} grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16`}
          >
            {infoCards.map((card, i) => (
              <div
                key={card.title}
                className={`rounded-2xl p-6 shadow-card border text-center ${
                  card.red
                    ? "bg-red-50 border-red-200"
                    : "bg-white border-cafe-border"
                }`}
                style={{ transitionDelay: `${i * 0.1}s` }}
                data-ocid={`contact.card.${i + 1}`}
              >
                <div className="flex justify-center mb-3">{card.icon}</div>
                <h3
                  className={`font-serif text-lg font-semibold mb-2 ${card.red ? "text-red-700" : "text-cafe-text"}`}
                >
                  {card.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed whitespace-pre-line ${
                    card.red ? "text-red-600 font-semibold" : "text-cafe-muted"
                  }`}
                >
                  {card.content}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden shadow-card border border-cafe-border mb-16">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119067.71959968426!2d72.7679!3d21.1702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MVP Cafe Location - Surat, Gujarat"
            />
          </div>

          <div
            ref={formRef.ref}
            className={`${formRef.className} grid md:grid-cols-2 gap-12 items-start`}
          >
            <div>
              <p className="font-script text-gold text-xl mb-2">Get In Touch</p>
              <h2 className="font-serif text-3xl font-bold text-cafe-text mb-6">
                Send Us a Message
              </h2>

              {success ? (
                <div
                  className="flex flex-col items-center justify-center py-16 gap-4"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 animate-fade-in" />
                  <p className="font-serif text-2xl text-cafe-text">
                    Message Sent!
                  </p>
                  <p className="text-cafe-muted text-center">
                    Thank you for reaching out. We'll get back to you soon!
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="btn-gold mt-2"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  data-ocid="contact.modal"
                >
                  <div className="mb-5">
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-cafe-text mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your name"
                      data-ocid="contact.input"
                      className="w-full border border-cafe-border rounded-lg px-4 py-3 text-cafe-text bg-white focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                    />
                    {errors.name && (
                      <p
                        className="text-red-500 text-sm mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div className="mb-5">
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-cafe-text mb-1"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="10-digit mobile number"
                      data-ocid="contact.input"
                      className="w-full border border-cafe-border rounded-lg px-4 py-3 text-cafe-text bg-white focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all"
                    />
                    {errors.phone && (
                      <p
                        className="text-red-500 text-sm mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-cafe-text mb-1"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Write your message..."
                      data-ocid="contact.textarea"
                      className="w-full border border-cafe-border rounded-lg px-4 py-3 text-cafe-text bg-white focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all resize-none"
                    />
                    {errors.message && (
                      <p
                        className="text-red-500 text-sm mt-1"
                        data-ocid="contact.error_state"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    data-ocid="contact.submit_button"
                    className="btn-gold w-full disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>

            <div className="pt-8 md:pt-12">
              <p className="font-script text-gold text-xl mb-2">
                Find Us Online
              </p>
              <h3 className="font-serif text-2xl font-bold text-cafe-text mb-6">
                Follow MVP Cafe
              </h3>
              <div className="flex flex-col gap-4">
                <a
                  href="https://instagram.com/mvpcafe"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-cafe-border bg-white hover:border-gold hover:shadow-card transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <SiInstagram className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-cafe-text group-hover:text-gold transition-colors">
                      Instagram
                    </p>
                    <p className="text-cafe-muted text-sm">@mvpcafe</p>
                  </div>
                </a>
                <a
                  href="https://facebook.com/mvpcafe"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-cafe-border bg-white hover:border-gold hover:shadow-card transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                    <SiFacebook className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-cafe-text group-hover:text-gold transition-colors">
                      Facebook
                    </p>
                    <p className="text-cafe-muted text-sm">MVP Cafe</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
