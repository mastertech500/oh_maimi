"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Bath,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Ear,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Menu,
  PawPrint,
  Phone,
  Plus,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  X
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const slides = [
  {
    badge: "Trusted Companions",
    headline: "All You Need Is a Friend",
    subtext: "Find your perfect dog, raised with care and love",
    primary: "Adopt a Pet",
    secondary: "View Puppies",
    video: "/media/videos/dogs-hero.mp4"
  },
  {
    badge: "Premium Pet Care",
    headline: "Luxury Grooming Experience",
    subtext: "Care, style, and comfort for your pets",
    primary: "Book Grooming",
    secondary: "View Services",
    video: "/media/videos/grooming-hero.mp4"
  }
];

const pets = [
  { image: "/media/images/pet-1.jpeg", breed: "Toy Poodle", age: "10 weeks", price: "$1,850" },
  { image: "/media/images/pet-2.jpeg", breed: "Maltipoo", age: "12 weeks", price: "$1,650" },
  { image: "/media/images/pet-3.jpeg", breed: "French Bulldog", age: "11 weeks", price: "$2,400" },
  { image: "/media/images/pet-5.jpeg", breed: "Cavapoo", age: "9 weeks", price: "$1,950" }
];

const gallery = [
  "/media/images/pet-4.jpeg",
  "/media/images/pet-6.jpeg",
  "/media/images/pet-7.jpeg",
  "/media/images/pet-8.jpeg",
  "/media/images/pet-9.jpeg",
  "/media/images/pet-10.jpeg"
];

const faqs = [
  {
    q: "Are all pets vet-checked?",
    a: "Yes. Every pet is reviewed for health, temperament, and readiness before being listed for reservation."
  },
  {
    q: "Can I reserve a puppy before visiting?",
    a: "Yes. We offer a secure reservation process so your chosen companion is held while we finalize details."
  },
  {
    q: "Do you groom all dog breeds?",
    a: "Our grooming team supports most breeds and coat types, with care plans tailored to each pet."
  },
  {
    q: "Is after-adoption care available?",
    a: "Yes. Westernlady Pets helps with grooming, care guidance, and transition support after adoption."
  }
];

const trustBadges: Array<[LucideIcon, string]> = [
  [Stethoscope, "Vet-checked pets"],
  [ShieldCheck, "Verified breeders"],
  [CheckCircle2, "Safe adoption process"],
  [Award, "Certified groomers"]
];

const groomingServices: Array<[LucideIcon, string]> = [
  [Bath, "Bath & Brush"],
  [Scissors, "Hair Styling"],
  [Ear, "Nail & Ear Care"]
];

const steps: Array<[LucideIcon, string, string]> = [
  [Heart, "Choose your pet", "Explore verified dogs and find the one that feels right."],
  [ShieldCheck, "Reserve securely", "Hold your companion through a clear and protected process."],
  [CalendarCheck, "Book grooming & care", "Schedule premium care before or after adoption."]
];

const contactDetails: Array<[LucideIcon, string]> = [
  [Phone, "+1 (305) 555-0188"],
  [Mail, "hello@westernladypets.com"],
  [MapPin, "Miami, Florida"]
];

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 }
};

function SectionIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-blue-pale">
        {eyebrow}
      </p>
      <h2 className="font-heading text-4xl font-bold text-ivory md:text-5xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-ivory/[0.68]">{copy}</p>
    </motion.div>
  );
}

function CTAButton({
  children,
  href,
  variant = "primary"
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
}) {
  return (
    <a
      href={href ?? (variant === "primary" ? "#contact" : "#pets")}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition duration-300 hover:-translate-y-1 ${
        variant === "primary"
          ? "bg-blue-luxe text-ivory shadow-luxe hover:bg-blue-glow"
          : "luxury-border bg-ivory/[0.07] text-ivory hover:bg-ivory/[0.14] hover:shadow-soft"
      }`}
    >
      {children}
      <ChevronRight size={17} />
    </a>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video) => {
      if (video) video.playbackRate = 0.72;
    });
  }, [activeSlide]);

  const navItems = useMemo(() => ["Home", "Pets", "Grooming", "Contact"], []);

  return (
    <main className="overflow-hidden bg-ink text-ivory">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-ivory/10 bg-ink/[0.38] backdrop-blur-xl">
        <nav className="section-shell flex h-20 items-center justify-between">
          <a href="#home" className="focus-ring flex items-center gap-3 rounded-full">
            <span className="grid size-11 place-items-center rounded-full bg-blue-luxe text-ivory shadow-luxe">
              <PawPrint size={20} />
            </span>
            <span className="font-heading text-lg font-bold tracking-wide">Westernlady Pets</span>
          </a>
          <div className="hidden items-center gap-9 md:flex">
            {navItems.map((item) => (
              <a key={item} className="text-sm font-bold text-ivory/[0.74] transition hover:text-cream" href={`#${item.toLowerCase()}`}>
                {item}
              </a>
            ))}
          </div>
          <a href="#contact" className="focus-ring hidden rounded-full bg-cream px-5 py-2.5 text-sm font-black text-ink transition hover:-translate-y-0.5 hover:shadow-soft md:inline-flex">
            Reserve Now
          </a>
          <button
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className="focus-ring grid size-11 place-items-center rounded-full bg-ivory/10 md:hidden"
          >
            <Menu />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-ink/[0.96] p-6 md:hidden">
            <div className="flex items-center justify-between">
              <span className="font-heading text-xl font-bold">Westernlady Pets</span>
              <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="grid size-11 place-items-center rounded-full bg-ivory/10">
                <X />
              </button>
            </div>
            <div className="mt-16 grid gap-7">
              {navItems.map((item) => (
                <a key={item} onClick={() => setMobileOpen(false)} className="font-heading text-3xl font-semibold text-ivory" href={`#${item.toLowerCase()}`}>
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="home" className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0">
          {slides.map((slide, index) => (
            <motion.video
              key={slide.video}
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              className="absolute inset-0 h-full w-full scale-105 object-cover"
              src={slide.video}
              autoPlay
              muted
              loop
              playsInline
              initial={false}
              animate={{ opacity: activeSlide === index ? 1 : 0 }}
              transition={{ duration: 1.15, ease: "easeInOut" }}
            />
          ))}
          <div className="absolute inset-0 bg-ink/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/[0.72] to-ink/15" />
        </div>

        <div className="section-shell relative z-10 flex min-h-screen items-center pb-20 pt-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, x: -24 }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
              }}
              className="max-w-3xl"
            >
              <motion.div variants={{ hidden: { opacity: 0, x: -42 }, visible: { opacity: 1, x: 0 } }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }} className="mb-7 inline-flex items-center gap-3 rounded-full border border-cream/20 bg-ivory/[0.08] px-4 py-2 text-sm font-bold text-cream backdrop-blur-md">
                <Sparkles size={17} />
                {slides[activeSlide].badge}
              </motion.div>
              <motion.h1 variants={{ hidden: { opacity: 0, x: -52 }, visible: { opacity: 1, x: 0 } }} transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }} className="font-heading text-5xl font-extrabold leading-[1.02] text-ivory md:text-7xl lg:text-8xl">
                {slides[activeSlide].headline}
              </motion.h1>
              <motion.p variants={{ hidden: { opacity: 0, x: -45 }, visible: { opacity: 1, x: 0 } }} transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }} className="mt-7 max-w-2xl text-xl leading-9 text-ivory/[0.76] md:text-2xl">
                {slides[activeSlide].subtext}
              </motion.p>
              <motion.div variants={{ hidden: { opacity: 0, x: -36 }, visible: { opacity: 1, x: 0 } }} transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }} className="mt-10 flex flex-col gap-4 sm:flex-row">
                <CTAButton href={activeSlide === 0 ? "#pets" : "#contact"}>{slides[activeSlide].primary}</CTAButton>
                <CTAButton href={activeSlide === 0 ? "#pets" : "#grooming"} variant="secondary">{slides[activeSlide].secondary}</CTAButton>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="border-y border-ivory/10 bg-charcoal/[0.82] py-7">
        <div className="section-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustBadges.map(([Icon, label]) => (
            <motion.div key={label} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex items-center gap-3 text-ivory/[0.84]">
              <span className="grid size-11 place-items-center rounded-full bg-blue-luxe/30 text-blue-pale">
                <Icon size={20} />
              </span>
              <span className="font-bold">{label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="pets" className="bg-radial-luxe py-24 md:py-32">
        <div className="section-shell">
          <SectionIntro eyebrow="Featured pets" title="Verified Companions, Beautifully Raised" copy="A curated selection of healthy, affectionate dogs from responsible care environments." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {pets.map((pet, index) => (
              <motion.article
                key={pet.breed}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.1, duration: 0.7 }}
                className="group flex min-h-[470px] flex-col overflow-hidden rounded-lg border border-ivory/[0.12] bg-ivory/[0.045] shadow-soft transition duration-300 hover:-translate-y-2 hover:border-blue-pale/[0.35]"
              >
                <div className="h-72 overflow-hidden">
                  <img src={pet.image} alt={pet.breed} className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-2xl font-bold">{pet.breed}</h3>
                  <p className="mt-2 text-ivory/[0.58]">{pet.age}</p>
                  <div className="mt-auto flex items-center justify-between pt-7">
                    <span className="font-heading text-xl font-bold text-cream">{pet.price}</span>
                    <a href="#contact" className="rounded-full bg-blue-luxe px-4 py-2 text-sm font-bold text-ivory transition hover:-translate-y-0.5 hover:bg-blue-glow">
                      Reserve
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="grooming" className="bg-charcoal py-24 md:py-32">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="overflow-hidden rounded-lg border border-ivory/[0.12] shadow-luxe">
            <video src="/media/videos/story.mp4" autoPlay muted loop playsInline className="aspect-[4/5] w-full object-cover md:aspect-[16/11]" />
          </motion.div>
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.75 }}>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.28em] text-blue-pale">Grooming services</p>
            <h2 className="mt-4 font-heading text-4xl font-bold md:text-6xl">Care that feels calm, polished, and personal.</h2>
            <p className="mt-6 text-lg leading-8 text-ivory/[0.68]">From soft coat care to refined styling, each appointment is shaped around comfort, cleanliness, and a premium finish.</p>
            <div className="mt-9 grid gap-4">
              {groomingServices.map(([Icon, label]) => (
                <div key={label} className="flex items-center gap-4 rounded-lg border border-ivory/10 bg-ink/[0.38] p-5">
                  <span className="grid size-12 place-items-center rounded-full bg-cream text-ink">
                    <Icon size={21} />
                  </span>
                  <span className="font-heading text-xl font-semibold">{label}</span>
                </div>
              ))}
            </div>
            <div className="mt-9">
              <CTAButton href="#contact">Book Appointment</CTAButton>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="section-shell grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:sticky lg:top-28">
            <img src="/media/images/pet-8.jpeg" alt="Westernlady Pets companion" className="aspect-[4/5] w-full rounded-lg object-cover shadow-luxe" />
          </motion.div>
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="py-4 lg:py-16">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.28em] text-blue-pale">Our story</p>
            <h2 className="mt-4 font-heading text-4xl font-bold md:text-6xl">Westernlady Pets is built around trust before transaction.</h2>
            <p className="mt-7 text-xl leading-9 text-ivory/[0.72]">A dog is not a listing. A grooming appointment is not a chore. We bring both sides together with a calm, careful experience that helps families meet healthy companions and keep them beautifully cared for.</p>
            <p className="mt-6 text-lg leading-8 text-ivory/[0.62]">Every detail is chosen to feel personal: verified pets, thoughtful guidance, comfortable grooming, and a process that respects the emotional weight of bringing a new friend home.</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-charcoal py-24 md:py-32">
        <div className="section-shell">
          <SectionIntro eyebrow="How it works" title="A Simple, Secure Path Home" copy="Three calm steps from first look to first cuddle, with care support built in." />
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map(([Icon, title, copy], index) => (
              <motion.div key={title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="rounded-lg border border-ivory/[0.12] bg-ink/[0.42] p-8">
                <span className="grid size-14 place-items-center rounded-full bg-blue-luxe text-ivory shadow-luxe">
                  <Icon size={23} />
                </span>
                <h3 className="mt-8 font-heading text-2xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-ivory/[0.62]">{copy}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="section-shell">
          <SectionIntro eyebrow="Client stories" title="Loved by Families, Trusted by Pets" copy="Real moments from families who found companionship and care through Westernlady Pets." />
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              ["Alicia Morgan", "Cavapoo", "9 weeks", "/media/images/pet-5.jpeg", "/media/images/pet-9.jpeg", "The whole experience felt warm and careful. Our puppy came home healthy, calm, and clearly loved."],
              ["Nathan Cole", "Toy Poodle", "10 weeks", "/media/images/pet-1.jpeg", "/media/images/pet-10.jpeg", "Their grooming team made our first appointment easy. Beautiful finish, gentle care, no stress."],
              ["Maya Ellis", "Maltipoo", "12 weeks", "/media/images/pet-2.jpeg", "/media/images/pet-4.jpeg", "Premium without feeling cold. We felt guided, protected, and genuinely excited at every step."]
            ].map(([name, breed, age, dog, person, review], index) => (
              <motion.article key={name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="rounded-lg border border-ivory/[0.12] bg-ivory/[0.045] p-6 shadow-soft">
                <div className="flex items-center gap-4">
                  <img src={person} alt={name} className="size-16 rounded-full object-cover" />
                  <div>
                    <h3 className="font-heading text-xl font-bold">{name}</h3>
                    <p className="text-sm text-ivory/[0.58]">{breed} - {age}</p>
                  </div>
                </div>
                <img src={dog} alt={breed} className="mt-6 aspect-[4/3] w-full rounded-lg object-cover" />
                <div className="mt-5 flex gap-1 text-cream">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star key={star} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-4 leading-7 text-ivory/[0.68]">"{review}"</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-24 md:py-32">
        <div className="section-shell">
          <SectionIntro eyebrow="Gallery" title="A Glimpse of Care and Companionship" copy="A refined look at the pets, coats, expressions, and moments that define the brand." />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {gallery.map((image, index) => (
              <motion.button key={image} onClick={() => setLightbox(image)} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.06 }} className="group overflow-hidden rounded-lg border border-ivory/10">
                <img src={image} alt="Westernlady Pets gallery" className="aspect-square w-full object-cover transition duration-700 group-hover:scale-105" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="section-shell max-w-4xl">
          <SectionIntro eyebrow="FAQ" title="Everything Important, Answered Clearly" copy="A few details families usually ask before reserving a pet or booking grooming." />
          <div className="grid gap-4">
            {faqs.map((faq, index) => (
              <motion.div key={faq.q} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-lg border border-ivory/[0.12] bg-ivory/[0.045]">
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-5 p-6 text-left">
                  <span className="font-heading text-lg font-bold">{faq.q}</span>
                  <Plus className={`shrink-0 transition duration-300 ${openFaq === index ? "rotate-45 text-blue-pale" : "text-cream"}`} />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === index && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }} className="overflow-hidden">
                      <p className="px-6 pb-6 leading-7 text-ivory/[0.64]">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-charcoal py-24 md:py-32">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.28em] text-blue-pale">Contact</p>
            <h2 className="mt-4 font-heading text-4xl font-bold md:text-6xl">Begin with confidence.</h2>
            <p className="mt-6 text-lg leading-8 text-ivory/[0.68]">Ask about available puppies, grooming appointments, or the safest next step for your family.</p>
            <div className="mt-10 grid gap-5">
              {contactDetails.map(([Icon, text]) => (
                <div key={text} className="flex items-center gap-4 text-ivory/[0.78]">
                  <span className="grid size-11 place-items-center rounded-full bg-blue-luxe/[0.35] text-blue-pale">
                    <Icon size={19} />
                  </span>
                  <span className="font-bold">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.form variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="rounded-lg border border-ivory/[0.12] bg-ink/[0.52] p-6 shadow-soft md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <input aria-label="Name" placeholder="Name" className="focus-ring rounded-lg border border-ivory/[0.12] bg-ivory/[0.07] px-5 py-4 text-ivory placeholder:text-ivory/[0.42]" />
              <input aria-label="Email" placeholder="Email" className="focus-ring rounded-lg border border-ivory/[0.12] bg-ivory/[0.07] px-5 py-4 text-ivory placeholder:text-ivory/[0.42]" />
            </div>
            <input aria-label="Interest" placeholder="Pet adoption or grooming?" className="focus-ring mt-5 w-full rounded-lg border border-ivory/[0.12] bg-ivory/[0.07] px-5 py-4 text-ivory placeholder:text-ivory/[0.42]" />
            <textarea aria-label="Message" placeholder="Tell us what you are looking for" rows={5} className="focus-ring mt-5 w-full resize-none rounded-lg border border-ivory/[0.12] bg-ivory/[0.07] px-5 py-4 text-ivory placeholder:text-ivory/[0.42]" />
            <button type="button" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream px-7 py-4 font-black text-ink transition hover:-translate-y-1 hover:shadow-soft md:w-auto">
              Send Inquiry
              <ChevronRight size={18} />
            </button>
          </motion.form>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 md:py-32">
        <img src="/media/images/pet-3.jpeg" alt="Perfect companion" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-ink/[0.78]" />
        <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="section-shell relative z-10 text-center">
          <h2 className="mx-auto max-w-4xl font-heading text-4xl font-extrabold md:text-7xl">Find Your Perfect Companion Today</h2>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <CTAButton href="#pets">Adopt a Pet</CTAButton>
            <CTAButton href="#contact" variant="secondary">Book Grooming</CTAButton>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-ivory/10 bg-ink py-12">
        <div className="section-shell grid gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3 font-heading text-xl font-bold">
              <span className="grid size-10 place-items-center rounded-full bg-blue-luxe"><PawPrint size={19} /></span>
              Westernlady Pets
            </div>
            <p className="mt-4 max-w-md leading-7 text-ivory/[0.58]">Premium dogs, professional grooming, and a calmer path into lifelong companionship.</p>
          </div>
          <div className="grid gap-3 text-sm text-ivory/[0.62]">
            <a href="#pets" className="transition hover:text-cream">Pets</a>
            <a href="#grooming" className="transition hover:text-cream">Grooming</a>
            <a href="#contact" className="transition hover:text-cream">Contact</a>
          </div>
          <div className="flex items-start gap-3 md:justify-end">
            <a aria-label="Instagram" href="#" className="grid size-10 place-items-center rounded-full border border-ivory/[0.12] text-ivory/70 transition hover:text-cream">
              <Instagram size={18} />
            </a>
            <a aria-label="Email" href="mailto:hello@westernladypets.com" className="grid size-10 place-items-center rounded-full border border-ivory/[0.12] text-ivory/70 transition hover:text-cream">
              <Mail size={18} />
            </a>
          </div>
        </div>
        <div className="section-shell mt-10 border-t border-ivory/10 pt-6 text-sm text-ivory/[0.42]">(c) 2026 Westernlady Pets. All rights reserved.</div>
      </footer>

      <AnimatePresence>
        {lightbox && (
          <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-ink/[0.92] p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}>
            <button aria-label="Close gallery image" className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-ivory/10">
              <X />
            </button>
            <motion.img src={lightbox} alt="Westernlady Pets enlarged gallery" initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.94, opacity: 0 }} className="max-h-[86vh] w-auto max-w-full rounded-lg object-contain shadow-luxe" />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
