import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronDown,
  Clock,
  Coffee,
  Facebook,
  GraduationCap,
  Heart,
  Instagram,
  MapPin,
  Menu,
  Mic2,
  Music,
  Phone,
  Twitter,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ── Types ──────────────────────────────────────────────────────────────
interface ReservationForm {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: string;
  requests: string;
}

// ── Data ───────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#events" },
  { label: "Reservations", href: "#reservations" },
  { label: "Contact", href: "#contact" },
];

const MENU_ITEMS = {
  chai: [
    {
      name: "Masala Chai",
      price: "₹60",
      desc: "Classic spiced tea with ginger, cardamom, and cinnamon",
    },
    {
      name: "Cutting Chai",
      price: "₹30",
      desc: "Strong, bold half-cup — Mumbai street style",
    },
    {
      name: "Adrak Chai",
      price: "₹50",
      desc: "Ginger-forward brew, warming and sharp",
    },
    {
      name: "Elaichi Chai",
      price: "₹55",
      desc: "Delicate cardamom chai with frothy milk",
    },
    {
      name: "Irani Chai",
      price: "₹70",
      desc: "Hyderabadi slow-boiled chai with condensed milk",
    },
    {
      name: "Kashmiri Kahwa",
      price: "₹90",
      desc: "Saffron, almonds, cinnamon — a Kashmiri ritual",
    },
  ],
  espresso: [
    {
      name: "Noir Espresso",
      price: "₹80",
      desc: "Double shot, velvety and intense",
    },
    {
      name: "Americano",
      price: "₹100",
      desc: "Espresso with hot water, clean and bold",
    },
    {
      name: "Flat White",
      price: "₹140",
      desc: "Ristretto with silky microfoam",
    },
    {
      name: "Cortado",
      price: "₹130",
      desc: "Equal parts espresso and steamed milk",
    },
    {
      name: "Cappuccino",
      price: "₹150",
      desc: "Classic thirds of espresso, steam, foam",
    },
    {
      name: "Latte",
      price: "₹160",
      desc: "Espresso with velvety steamed milk",
    },
  ],
  cold: [
    {
      name: "Classic Cold Brew",
      price: "₹160",
      desc: "24-hour steeped, smooth and mellow",
    },
    {
      name: "Nitro Cold Brew",
      price: "₹200",
      desc: "Nitrogen-infused, creamy cascade",
    },
    {
      name: "Vanilla Cold Brew",
      price: "₹180",
      desc: "House cold brew with vanilla bean",
    },
    {
      name: "Cold Brew Tonic",
      price: "₹210",
      desc: "Cold brew over sparkling tonic water",
    },
  ],
  teas: [
    {
      name: "Noir Earl Grey",
      price: "₹110",
      desc: "Bergamot-forward with a dark finish",
    },
    {
      name: "Matcha Latte",
      price: "₹160",
      desc: "Ceremonial grade with oat milk",
    },
    {
      name: "Hot Chocolate",
      price: "₹130",
      desc: "70% dark chocolate, sea salt finish",
    },
    {
      name: "Turmeric Latte",
      price: "₹120",
      desc: "Golden milk with black pepper and honey",
    },
  ],
  bites: [
    {
      name: "Masala Toast",
      price: "₹80",
      desc: "Spiced potato filling on buttered toast, Mumbai style",
    },
    {
      name: "Samosa (2 pcs)",
      price: "₹60",
      desc: "Crispy pastry with spiced potato, served with chutney",
    },
    {
      name: "Vada Pav",
      price: "₹50",
      desc: "Mumbai's favourite — spiced potato fritter in a pav",
    },
    {
      name: "Kachori",
      price: "₹70",
      desc: "Flaky pastry stuffed with lentils, served with tamarind dip",
    },
    {
      name: "Chocolate Noir Cake",
      price: "₹180",
      desc: "Dark chocolate ganache slice",
    },
    {
      name: "Paneer Sandwich",
      price: "₹120",
      desc: "Grilled paneer with mint chutney on multigrain bread",
    },
  ],
};

const EVENTS = [
  {
    icon: Music,
    title: "Ghazal & Noir Night",
    schedule: "Every Friday · 8PM",
    desc: "Live ghazal performances under dim lights. Let the poetry of Urdu wash over you with a cup in hand.",
    tag: "Weekly",
    color: "text-amber-400",
  },
  {
    icon: Coffee,
    title: "Chai Art Workshop",
    schedule: "Saturdays · 10AM",
    desc: "Learn to brew the perfect masala chai from scratch — the spice ratios, the pour, the froth.",
    tag: "Workshop",
    color: "text-amber-400",
  },
  {
    icon: Mic2,
    title: "Adrak Chai & Poetry",
    schedule: "Last Sunday · Monthly",
    desc: "Open mic poetry in Hindi and Urdu. Share your shayari over ginger chai and candlelight.",
    tag: "Monthly",
    color: "text-amber-400",
  },
  {
    icon: GraduationCap,
    title: "Sufi Evening",
    schedule: "Monthly",
    desc: "An evening of Sufi music and storytelling. Experience the mystical tradition of devotional song.",
    tag: "Special",
    color: "text-amber-400",
  },
];

const GALLERY_IMAGES = [
  {
    src: "/assets/generated/hero-cafe.dim_1600x900.jpg",
    alt: "Noir Brewing House interior",
    wide: true,
  },
  {
    src: "/assets/generated/coffee-feature.dim_800x800.jpg",
    alt: "Signature espresso",
  },
  {
    src: "/assets/generated/cold-brew.dim_800x800.jpg",
    alt: "Cold brew craft",
  },
  { src: "/assets/generated/cafe-bar.dim_800x800.jpg", alt: "The bar" },
  { src: "/assets/generated/latte-art.dim_800x800.jpg", alt: "Latte art" },
  {
    src: "/assets/generated/jazz-night.dim_800x800.jpg",
    alt: "Jazz & Noir Night",
    wide: true,
  },
];

const TIMES = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
  "9:00 PM",
  "10:00 PM",
];

// ── Scroll helper ──────────────────────────────────────────────────────
function scrollTo(id: string) {
  const el = document.getElementById(id.replace("#", ""));
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ── Nav component ──────────────────────────────────────────────────────
function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) =>
      document.getElementById(l.href.replace("#", "")),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { threshold: 0.35 },
    );
    for (const s of sections) {
      if (s) observer.observe(s);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "nav-blur shadow-noir-deep border-b border-noir-border/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("#home")}
          className="flex items-center gap-2.5 group"
          data-ocid="nav.link"
        >
          <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center group-hover:border-gold/80 transition-all duration-300">
            <Coffee className="w-4 h-4 text-gold" />
          </div>
          <span className="font-display text-lg tracking-wide text-foreground group-hover:text-gold transition-colors duration-300">
            Noir<span className="text-gold">.</span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => scrollTo(link.href)}
              data-ocid="nav.link"
              className={`text-sm tracking-wider uppercase transition-all duration-300 relative group ${
                active === link.href.replace("#", "")
                  ? "text-gold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300 ${
                  active === link.href.replace("#", "")
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Reserve CTA */}
        <button
          type="button"
          onClick={() => scrollTo("#reservations")}
          data-ocid="nav.primary_button"
          className="hidden md:flex items-center gap-2 px-5 py-2.5 text-sm tracking-wider uppercase border border-gold/60 text-gold hover:bg-gold/10 btn-gold-glow transition-all duration-300 rounded"
        >
          Reserve
        </button>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          data-ocid="nav.toggle"
          className="md:hidden text-foreground hover:text-gold transition-colors duration-200 p-1"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden nav-blur border-t border-noir-border/30 overflow-hidden"
          >
            <nav className="px-6 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => {
                    scrollTo(link.href);
                    setOpen(false);
                  }}
                  data-ocid="nav.link"
                  className="text-left text-sm tracking-wider uppercase text-muted-foreground hover:text-gold transition-colors duration-200 py-2 border-b border-noir-border/20"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  scrollTo("#reservations");
                  setOpen(false);
                }}
                data-ocid="nav.primary_button"
                className="mt-2 w-full py-3 text-sm tracking-wider uppercase border border-gold/60 text-gold hover:bg-gold/10 transition-all duration-300 rounded"
              >
                Reserve a Table
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ── Section wrapper ────────────────────────────────────────────────────
function Section({
  id,
  className = "",
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`relative py-24 ${className}`}>
      {children}
    </section>
  );
}

// ── Gold divider ───────────────────────────────────────────────────────
function GoldLine() {
  return <div className="gold-divider my-0" />;
}

// ── Section label ──────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-gold text-xs tracking-[0.25em] uppercase font-sans mb-3">
      {children}
    </p>
  );
}

// ── Fade-up motion wrapper ─────────────────────────────────────────────
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0, 0, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── HERO ───────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[700px] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-cafe.dim_1600x900.jpg')",
        }}
      />
      {/* Multi-layer dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-noir/90 via-noir/70 to-noir/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-noir/60 via-transparent to-noir/60" />
      {/* Grain */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-gold text-xs tracking-[0.35em] uppercase mb-6 font-sans">
            Est. 2019 · India
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.25, 0, 0, 1] }}
          className="font-display text-6xl md:text-8xl lg:text-9xl leading-none tracking-tight mb-6"
        >
          <span className="text-foreground">Noir</span>
          <br />
          <span className="text-gold-gradient gold-glow">Brewing</span>
          <br />
          <span className="text-foreground">House</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-muted-foreground text-lg md:text-xl tracking-wide mb-10 font-light max-w-xl mx-auto"
        >
          Where Every Cup Tells a Story
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            type="button"
            onClick={() => scrollTo("#reservations")}
            data-ocid="hero.primary_button"
            className="px-8 py-4 bg-gold text-noir font-sans font-semibold text-sm tracking-widest uppercase btn-gold-glow transition-all duration-300 hover:bg-gold-bright rounded"
          >
            Reserve a Table
          </button>
          <button
            type="button"
            onClick={() => scrollTo("#menu")}
            data-ocid="hero.secondary_button"
            className="px-8 py-4 border border-foreground/30 text-foreground hover:border-gold/60 hover:text-gold text-sm tracking-widest uppercase transition-all duration-300 rounded"
          >
            View Menu
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8 }}
        >
          <ChevronDown className="w-4 h-4 text-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ── ABOUT ──────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <Section id="about" className="section-mid">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <div>
            <FadeUp>
              <SectionLabel>Our Story</SectionLabel>
              <h2 className="font-display text-5xl md:text-6xl leading-tight text-foreground mb-8">
                Dark Roasts &<br />
                <span className="text-gold-gradient">Darker Nights</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Born from a love of dark roasts, strong chai, and darker nights,
                Noir Brewing House is where the city's restless souls find
                solace. Est. 2019, right in the heart of India.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We source single-origin beans and hand-picked tea leaves from
                across India and the world — Nilgiri highlands, Darjeeling
                slopes, and mist-covered Assam valleys. Every chai, every cup is
                a journey.
              </p>
            </FadeUp>

            {/* Stats */}
            <FadeUp delay={0.2}>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-noir-border/30">
                {[
                  { n: "5+", label: "Years" },
                  { n: "12+", label: "Chai Blends" },
                  { n: "4.9", label: "Rating" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-display text-3xl text-gold mb-1">
                      {s.n}
                    </div>
                    <div className="text-xs tracking-widest uppercase text-muted-foreground">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Image */}
          <FadeUp delay={0.15} className="relative">
            <div className="relative">
              <img
                src="/assets/generated/coffee-feature.dim_800x800.jpg"
                alt="Signature espresso at Noir Brewing House"
                className="w-full aspect-square object-cover rounded shadow-noir-deep"
                loading="lazy"
              />
              {/* Decorative border */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/20 rounded pointer-events-none" />
              {/* Gold accent dot */}
              <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full border border-gold/60 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-gold" />
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </Section>
  );
}

// ── MENU ───────────────────────────────────────────────────────────────
function MenuSection() {
  return (
    <Section id="menu" className="section-dark">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-16">
          <SectionLabel>What We Serve</SectionLabel>
          <h2 className="font-display text-5xl md:text-6xl text-foreground">
            The <span className="text-gold-gradient">Menu</span>
          </h2>
        </FadeUp>

        <Tabs defaultValue="chai" className="w-full" data-ocid="menu.tab">
          <FadeUp>
            <TabsList className="flex flex-wrap justify-center gap-1 bg-noir-surface border border-noir-border/30 p-1 rounded mb-12 w-full max-w-3xl mx-auto">
              {[
                { value: "chai", label: "Chai" },
                { value: "espresso", label: "Espresso" },
                { value: "cold", label: "Cold Brews" },
                { value: "teas", label: "Teas" },
                { value: "bites", label: "Bites" },
              ].map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  data-ocid="menu.tab"
                  className="flex-1 min-w-[80px] text-xs tracking-widest uppercase data-[state=active]:bg-gold data-[state=active]:text-noir data-[state=active]:shadow-gold-sm rounded transition-all duration-300"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </FadeUp>

          {/* Chai */}
          <TabsContent value="chai">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {MENU_ITEMS.chai.map((item, i) => (
                <FadeUp key={item.name} delay={i * 0.06}>
                  <MenuCard item={item} index={i} />
                </FadeUp>
              ))}
            </div>
          </TabsContent>

          {/* Espresso */}
          <TabsContent value="espresso">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {MENU_ITEMS.espresso.map((item, i) => (
                <FadeUp key={item.name} delay={i * 0.06}>
                  <MenuCard item={item} index={i} />
                </FadeUp>
              ))}
            </div>
          </TabsContent>

          {/* Cold Brews */}
          <TabsContent value="cold">
            <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
              {MENU_ITEMS.cold.map((item, i) => (
                <FadeUp key={item.name} delay={i * 0.06}>
                  <MenuCard item={item} index={i} />
                </FadeUp>
              ))}
            </div>
            <FadeUp delay={0.3} className="mt-10">
              <img
                src="/assets/generated/cold-brew.dim_800x800.jpg"
                alt="Cold brew"
                className="w-full max-w-2xl mx-auto h-64 object-cover rounded shadow-noir-deep"
                loading="lazy"
              />
            </FadeUp>
          </TabsContent>

          {/* Teas */}
          <TabsContent value="teas">
            <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
              {MENU_ITEMS.teas.map((item, i) => (
                <FadeUp key={item.name} delay={i * 0.06}>
                  <MenuCard item={item} index={i} />
                </FadeUp>
              ))}
            </div>
          </TabsContent>

          {/* Bites */}
          <TabsContent value="bites">
            <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
              {MENU_ITEMS.bites.map((item, i) => (
                <FadeUp key={item.name} delay={i * 0.06}>
                  <MenuCard item={item} index={i} />
                </FadeUp>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Section>
  );
}

function MenuCard({
  item,
}: { item: { name: string; price: string; desc: string }; index: number }) {
  return (
    <div className="card-noir p-6 rounded group hover:border-gold/30 transition-all duration-300 hover:shadow-gold-sm">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display text-lg text-foreground group-hover:text-gold transition-colors duration-300">
          {item.name}
        </h3>
        <span className="text-gold font-sans font-semibold text-sm whitespace-nowrap">
          {item.price}
        </span>
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {item.desc}
      </p>
    </div>
  );
}

// ── GALLERY ────────────────────────────────────────────────────────────
function GallerySection() {
  return (
    <Section id="gallery" className="section-mid">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-16">
          <SectionLabel>Atmosphere</SectionLabel>
          <h2 className="font-display text-5xl md:text-6xl text-foreground">
            The <span className="text-gold-gradient">Space</span>
          </h2>
        </FadeUp>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[220px]">
          {GALLERY_IMAGES.map((img, i) => (
            <FadeUp
              key={img.src}
              delay={i * 0.07}
              className={img.wide ? "col-span-2" : "col-span-1"}
            >
              <div
                className="relative h-full overflow-hidden rounded group cursor-pointer"
                data-ocid={`gallery.item.${i + 1}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-noir/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-4">
                  <span className="text-foreground text-sm font-sans tracking-wider translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {img.alt}
                  </span>
                </div>
                <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/20 transition-all duration-500 rounded" />
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ── EVENTS ─────────────────────────────────────────────────────────────
function EventsSection() {
  return (
    <Section id="events" className="section-dark">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-16">
          <SectionLabel>Happening Here</SectionLabel>
          <h2 className="font-display text-5xl md:text-6xl text-foreground">
            <span className="text-gold-gradient">Events</span> &<br />
            Experiences
          </h2>
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EVENTS.map((ev, i) => {
            const Icon = ev.icon;
            return (
              <FadeUp key={ev.title} delay={i * 0.1}>
                <div
                  className="card-noir rounded p-7 group hover:border-gold/30 transition-all duration-400 hover:shadow-gold-sm h-full flex flex-col"
                  data-ocid={`events.item.${i + 1}`}
                >
                  <div className="w-11 h-11 rounded-full border border-gold/30 flex items-center justify-center mb-5 group-hover:border-gold/70 group-hover:shadow-gold-sm transition-all duration-300">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-gold text-xs tracking-widest uppercase mb-3 font-sans">
                    {ev.tag}
                  </span>
                  <h3 className="font-display text-xl text-foreground mb-2 group-hover:text-gold transition-colors duration-300">
                    {ev.title}
                  </h3>
                  <p className="text-gold-dim text-xs tracking-wider uppercase mb-3">
                    {ev.schedule}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {ev.desc}
                  </p>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

// ── RESERVATIONS ───────────────────────────────────────────────────────
function ReservationsSection() {
  const [form, setForm] = useState<ReservationForm>({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    partySize: "",
    requests: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name ||
      !form.email ||
      !form.date ||
      !form.time ||
      !form.partySize
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitted(true);
    toast.success("Reservation received! We'll confirm by email.", {
      description: `${form.name} · ${form.date} at ${form.time} · Party of ${form.partySize}`,
      duration: 6000,
    });
  };

  const update =
    (field: keyof ReservationForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((p) => ({ ...p, [field]: e.target.value }));

  return (
    <Section id="reservations" className="section-mid">
      <div className="max-w-4xl mx-auto px-6">
        <FadeUp className="text-center mb-16">
          <SectionLabel>Book Your Visit</SectionLabel>
          <h2 className="font-display text-5xl md:text-6xl text-foreground">
            Reserve a <span className="text-gold-gradient">Table</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Join us for an evening of exceptional coffee and atmosphere. We'll
            hold your table.
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-noir rounded p-12 text-center"
                data-ocid="reservation.success_state"
              >
                <div className="w-16 h-16 rounded-full border border-gold/50 flex items-center justify-center mx-auto mb-6 shadow-gold-sm">
                  <Heart className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-display text-3xl text-foreground mb-3">
                  You're Confirmed
                </h3>
                <p className="text-muted-foreground mb-2">
                  We've received your reservation for{" "}
                  <span className="text-gold">{form.date}</span> at{" "}
                  <span className="text-gold">{form.time}</span>.
                </p>
                <p className="text-muted-foreground text-sm mb-8">
                  A confirmation will be sent to{" "}
                  <span className="text-foreground">{form.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      date: "",
                      time: "",
                      partySize: "",
                      requests: "",
                    });
                  }}
                  data-ocid="reservation.secondary_button"
                  className="px-6 py-3 border border-gold/40 text-gold hover:bg-gold/10 text-sm tracking-wider uppercase transition-all duration-300 rounded"
                >
                  Make Another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit}
                className="card-noir rounded p-8 md:p-12"
                data-ocid="reservation.dialog"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="res-name"
                      className="text-xs tracking-widest uppercase text-muted-foreground"
                    >
                      Name <span className="text-gold">*</span>
                    </Label>
                    <Input
                      id="res-name"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Your full name"
                      required
                      data-ocid="reservation.input"
                      className="bg-noir-surface2 border-noir-border/50 focus:border-gold/50 focus:ring-gold/20 text-foreground placeholder:text-muted-foreground rounded"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="res-email"
                      className="text-xs tracking-widest uppercase text-muted-foreground"
                    >
                      Email <span className="text-gold">*</span>
                    </Label>
                    <Input
                      id="res-email"
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      placeholder="your@email.com"
                      required
                      data-ocid="reservation.input"
                      className="bg-noir-surface2 border-noir-border/50 focus:border-gold/50 focus:ring-gold/20 text-foreground placeholder:text-muted-foreground rounded"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="res-phone"
                      className="text-xs tracking-widest uppercase text-muted-foreground"
                    >
                      Phone
                    </Label>
                    <Input
                      id="res-phone"
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      placeholder="+91 XXXXX XXXXX"
                      data-ocid="reservation.input"
                      className="bg-noir-surface2 border-noir-border/50 focus:border-gold/50 focus:ring-gold/20 text-foreground placeholder:text-muted-foreground rounded"
                    />
                  </div>

                  {/* Date */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="res-date"
                      className="text-xs tracking-widest uppercase text-muted-foreground"
                    >
                      Date <span className="text-gold">*</span>
                    </Label>
                    <Input
                      id="res-date"
                      type="date"
                      value={form.date}
                      onChange={update("date")}
                      required
                      data-ocid="reservation.input"
                      className="bg-noir-surface2 border-noir-border/50 focus:border-gold/50 focus:ring-gold/20 text-foreground placeholder:text-muted-foreground rounded [color-scheme:dark]"
                    />
                  </div>

                  {/* Time */}
                  <div className="space-y-2">
                    <Label className="text-xs tracking-widest uppercase text-muted-foreground">
                      Time <span className="text-gold">*</span>
                    </Label>
                    <Select
                      value={form.time}
                      onValueChange={(v) => setForm((p) => ({ ...p, time: v }))}
                    >
                      <SelectTrigger
                        data-ocid="reservation.select"
                        className="bg-noir-surface2 border-noir-border/50 focus:border-gold/50 text-foreground rounded"
                      >
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent className="bg-noir-surface border-noir-border/50">
                        {TIMES.map((t) => (
                          <SelectItem
                            key={t}
                            value={t}
                            className="text-foreground focus:bg-gold/10 focus:text-gold"
                          >
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Party size */}
                  <div className="space-y-2">
                    <Label className="text-xs tracking-widest uppercase text-muted-foreground">
                      Party Size <span className="text-gold">*</span>
                    </Label>
                    <Select
                      value={form.partySize}
                      onValueChange={(v) =>
                        setForm((p) => ({ ...p, partySize: v }))
                      }
                    >
                      <SelectTrigger
                        data-ocid="reservation.select"
                        className="bg-noir-surface2 border-noir-border/50 focus:border-gold/50 text-foreground rounded"
                      >
                        <SelectValue placeholder="Guests" />
                      </SelectTrigger>
                      <SelectContent className="bg-noir-surface border-noir-border/50">
                        {Array.from({ length: 10 }, (_, i) =>
                          String(i + 1),
                        ).map((n) => (
                          <SelectItem
                            key={n}
                            value={n}
                            className="text-foreground focus:bg-gold/10 focus:text-gold"
                          >
                            {n} {Number.parseInt(n) === 1 ? "Guest" : "Guests"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Special requests */}
                  <div className="space-y-2 md:col-span-2">
                    <Label
                      htmlFor="res-requests"
                      className="text-xs tracking-widest uppercase text-muted-foreground"
                    >
                      Special Requests
                    </Label>
                    <Textarea
                      id="res-requests"
                      value={form.requests}
                      onChange={update("requests")}
                      placeholder="Dietary requirements, occasion, seating preference..."
                      rows={4}
                      data-ocid="reservation.textarea"
                      className="bg-noir-surface2 border-noir-border/50 focus:border-gold/50 focus:ring-gold/20 text-foreground placeholder:text-muted-foreground rounded resize-none"
                    />
                  </div>
                </div>

                <div className="mt-8 flex justify-center">
                  <button
                    type="submit"
                    data-ocid="reservation.submit_button"
                    className="px-12 py-4 bg-gold text-noir font-sans font-semibold text-sm tracking-widest uppercase btn-gold-glow hover:bg-gold-bright transition-all duration-300 rounded"
                  >
                    Confirm Reservation
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </FadeUp>
      </div>
    </Section>
  );
}

// ── CONTACT ────────────────────────────────────────────────────────────
function ContactSection() {
  return (
    <Section id="contact" className="section-dark">
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-16">
          <SectionLabel>Find Us</SectionLabel>
          <h2 className="font-display text-5xl md:text-6xl text-foreground">
            Get in <span className="text-gold-gradient">Touch</span>
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Address */}
          <FadeUp delay={0.05}>
            <div
              className="card-noir rounded p-8 text-center"
              data-ocid="contact.card"
            >
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mx-auto mb-5">
                <MapPin className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-display text-xl text-foreground mb-4">
                Location
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                123 Noir Street
                <br />
                Downtown
                <br />
                City 400001
              </p>
            </div>
          </FadeUp>

          {/* Hours */}
          <FadeUp delay={0.1}>
            <div
              className="card-noir rounded p-8 text-center"
              data-ocid="contact.card"
            >
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mx-auto mb-5">
                <Clock className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-display text-xl text-foreground mb-4">
                Hours
              </h3>
              <div className="text-muted-foreground text-sm leading-relaxed space-y-1">
                <p>
                  <span className="text-foreground">Mon – Fri</span> · 7AM –
                  11PM
                </p>
                <p>
                  <span className="text-foreground">Sat – Sun</span> · 8AM –
                  12AM
                </p>
                <p className="text-gold text-xs tracking-widest uppercase mt-3 pt-3 border-t border-noir-border/20">
                  Kitchen closes 1hr before
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Contact */}
          <FadeUp delay={0.15}>
            <div
              className="card-noir rounded p-8 text-center"
              data-ocid="contact.card"
            >
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mx-auto mb-5">
                <Phone className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-display text-xl text-foreground mb-4">
                Contact
              </h3>
              <div className="text-muted-foreground text-sm leading-relaxed space-y-2">
                <p className="text-foreground font-medium">Abhishek Sharma</p>
                <a
                  href="tel:7014807178"
                  data-ocid="contact.link"
                  className="block text-gold hover:text-gold-bright transition-colors duration-200"
                >
                  +91 70148 07178
                </a>
                <a
                  href="mailto:abhishek@noirbrewing.in"
                  data-ocid="contact.link"
                  className="block text-muted-foreground hover:text-gold transition-colors duration-200 text-xs"
                >
                  abhishek@noirbrewing.in
                </a>
              </div>
            </div>
          </FadeUp>
        </div>

        {/* Map placeholder */}
        <FadeUp delay={0.2}>
          <div
            className="w-full h-64 rounded border border-noir-border/30 bg-noir-surface flex flex-col items-center justify-center gap-3 relative overflow-hidden"
            data-ocid="contact.map_marker"
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 50%, oklch(0.72 0.14 72) 0%, transparent 60%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(oklch(0.20 0.015 65 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.20 0.015 65 / 0.3) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center shadow-gold animate-float">
                <MapPin className="w-5 h-5 text-noir" />
              </div>
              <p className="text-foreground font-display text-lg">
                Noir Brewing House
              </p>
              <p className="text-muted-foreground text-sm">
                123 Noir Street, Downtown · City 400001
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </Section>
  );
}

// ── FOOTER ─────────────────────────────────────────────────────────────
function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-dark border-t border-noir-border/30">
      <GoldLine />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full border border-gold/40 flex items-center justify-center">
                <Coffee className="w-4 h-4 text-gold" />
              </div>
              <span className="font-display text-xl text-foreground">
                Noir<span className="text-gold">.</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Where Every Cup Tells a Story. The city's most intimate coffee
              experience.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-5">
              Explore
            </h4>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((l) => (
                <button
                  type="button"
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  data-ocid="footer.link"
                  className="text-left text-sm text-muted-foreground hover:text-gold transition-colors duration-200"
                >
                  {l.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Social + info */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-5">
              Follow Us
            </h4>
            <div className="flex gap-4 mb-6">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Facebook, label: "Facebook" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="https://noirbrewinghouse.in"
                  aria-label={label}
                  data-ocid="footer.link"
                  className="w-9 h-9 rounded-full border border-noir-border/50 flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/40 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <div className="text-muted-foreground text-sm space-y-1">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                123 Noir Street, Downtown
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold shrink-0" />
                +91 70148 07178
              </p>
            </div>
          </div>
        </div>

        <GoldLine />

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs tracking-wide">
            © {year} Noir Brewing House. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Built with <Heart className="inline w-3 h-3 text-gold mx-0.5" />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined"
                  ? window.location.hostname
                  : "noir-brewing",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-bright transition-colors duration-200 underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── Main export ────────────────────────────────────────────────────────
export default function CafePage() {
  return (
    <div className="min-h-screen bg-background text-foreground smooth-scroll">
      <NavBar />

      <main>
        <HeroSection />
        <GoldLine />
        <AboutSection />
        <GoldLine />
        <MenuSection />
        <GoldLine />
        <GallerySection />
        <GoldLine />
        <EventsSection />
        <GoldLine />
        <ReservationsSection />
        <GoldLine />
        <ContactSection />
      </main>

      <FooterSection />
    </div>
  );
}
