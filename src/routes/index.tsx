import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sprout, Camera, Bell, Mail, SprayCan, History, ShieldCheck,
  Smartphone, Apple, Leaf, AlertTriangle, CheckCircle2, ArrowRight,
  Bird, Rabbit, Squirrel, TreePine, Users, BarChart3, Lightbulb, Clock3,
} from "lucide-react";
import heroBg from "@/assets/hero.png";
import deviceImg from "@/assets/device.jpg";
import appDashboard from "@/assets/app-dashboard.jpg";
import detectionImg from "@/assets/detection.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kshetrajiva – Smart Wildlife Crop Protection" },
      { name: "description", content: "AI-powered animal detection, instant farmer alerts, and organic repellent spraying to protect crops." },
      { property: "og:title", content: "Kshetrajiva – Smart Wildlife Crop Protection" },
      { property: "og:description", content: "AI-powered animal detection, instant farmer alerts, and organic repellent spraying to protect crops." },
    ],
  }),
  component: Index,
});

export default Index;

const animals = [
  { name: "Deer", icon: Rabbit },
  { name: "Wild Pigs", icon: Squirrel },
  { name: "Monkeys", icon: Squirrel },
  { name: "Bears", icon: TreePine },
  { name: "Foxes", icon: Rabbit },
  { name: "Birds", icon: Bird },
  { name: "Elephants", icon: TreePine },
];

const steps = [
  { icon: Camera, title: "Detect Animal", desc: "AI camera continuously scans the field perimeter." },
  { icon: Bell, title: "Sound Alarm", desc: "A loud alarm scares the animal away instantly." },
  { icon: Mail, title: "Send Email Alert", desc: "Farmer receives a real-time email with details." },
  { icon: SprayCan, title: "Spray Organic Repellent", desc: "Safe, eco-friendly repellent is auto-released." },
  { icon: History, title: "Save History", desc: "Every detection is logged in the mobile app." },
];

const capabilities = [
  { icon: Camera, title: "AI Animal Detection", desc: "Computer-vision models identify wildlife day or night." },
  { icon: SprayCan, title: "Organic Repellent Spray", desc: "Plant-based formula keeps animals away without harm." },
  { icon: Bell, title: "Alarm Alert", desc: "Adaptive sound patterns deter different species." },
  { icon: Mail, title: "Email Notification", desc: "Instant alerts with snapshot and timestamp." },
  { icon: Smartphone, title: "App Dashboard", desc: "Live status, controls and analytics in one place." },
  { icon: History, title: "Detection History", desc: "Searchable log of every intrusion event." },
];

function Index() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-white border-b border-border">
        <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between relative">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid place-items-center h-10 w-10 rounded-full bg-[#14532d] text-white">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-gray-900">Kshetrajiva</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-800 absolute left-1/2 transform -translate-x-1/2">
            <a href="#problem" className="hover:text-[#0b3a23]">Problem</a>
            <a href="#solution" className="hover:text-[#0b3a23]">Solution</a>
            <a href="#how" className="hover:text-[#0b3a23]">How it works</a>
            <a href="#device" className="hover:text-[#0b3a23]">Device</a>
            <a href="#research" className="hover:text-[#0b3a23]">Research</a>
            <a href="#contact" className="hover:text-[#0b3a23]">Contact</a>
            <Link to="/dashboard" className="hover:text-[#0b3a23]">Dashboard</Link>
          </nav>

          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[#14532d] text-white px-4 py-2 text-sm font-medium shadow-sm hover:opacity-95 transition">
            Request Demo <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="top"
        className="relative overflow-hidden min-h-[640px] md:min-h-[800px] mt-20"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(3, 40, 18, 0.92) 0%, rgba(3, 40, 18, 0.78) 35%, rgba(3, 40, 18, 0.35) 65%, rgba(3, 40, 18, 0.08) 100%), url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center right",
        }}
      >
        <div className="absolute inset-0 bg-black/0" />

        <div className="mx-auto max-w-7xl h-full px-6 md:px-0">
          <div className="h-full flex items-center pt-16 md:pt-20 pb-32 md:pb-40">
            <div className="max-w-[780px] pl-0 md:pl-20">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0b3a23cc] px-3 py-1 text-xs font-medium text-[#7ee3a6]">
                <Sprout className="h-3.5 w-3.5 text-[#7ee3a6]" /> AgriTech Internship Project
              </span>

              <h1 className="mt-6 text-[42px] md:text-[68px] font-semibold leading-[1.05] font-display text-white">
                <span className="text-[#7ee3a6]">Kshetrajiva</span>
                <span className="text-white"> — Smart Wildlife Crop Protection</span>
              </h1>

              <p className="mt-6 text-[18px] md:text-[22px] text-gray-100 max-w-[700px]">
                AI-powered animal detection, instant farmer alerts, and organic repellent spraying to protect crops.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[#14532d] grid place-items-center text-white">
                    <Camera className="h-5 w-5" />
                  </div>
                  <div className="text-white font-medium">AI Animal Detection</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[#14532d] grid place-items-center text-white">
                    <Bell className="h-5 w-5" />
                  </div>
                  <div className="text-white font-medium">Instant Alerts</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[#14532d] grid place-items-center text-white">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <div className="text-white font-medium">Organic Repellent</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-[#14532d] grid place-items-center text-white">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <div className="text-white font-medium">History Tracking</div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[#14532d] text-white px-6 py-3 font-medium shadow-lg hover:opacity-95">
                  Request a Demo <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#device" className="inline-flex items-center gap-2 rounded-full border border-white/50 text-white px-6 py-3 font-medium hover:bg-white/10">
                  Explore Device <span className="ml-1">▶</span>
                </a>
              </div>
            </div>
          </div>

          <div
            className="absolute left-1/2 w-[90%] md:w-3/4 max-w-5xl"
            style={{
              transform: "translateX(-50%)",
              bottom: "-20px",
            }}
          >
            <div className="bg-white rounded-3xl shadow-lg p-5 md:p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                <div className="flex items-start gap-3">
                  <div className="h-12 w-12 rounded-full bg-green-100 grid place-items-center text-green-700 flex-shrink-0">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-semibold text-[#14532d]">94.4%</div>
                    <div className="text-xs md:text-sm text-gray-700">Farmers face animal intervention</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-12 w-12 rounded-full bg-amber-100 grid place-items-center text-amber-700 flex-shrink-0">
                    <BarChart3 className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-semibold text-[#14532d]">73.7%</div>
                    <div className="text-xs md:text-sm text-gray-700">Support technology for protection</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-12 w-12 rounded-full bg-blue-100 grid place-items-center text-blue-700 flex-shrink-0">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-semibold text-[#14532d]">100%</div>
                    <div className="text-xs md:text-sm text-gray-700">Organic & eco-friendly repellent</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-12 w-12 rounded-full bg-purple-100 grid place-items-center text-purple-700 flex-shrink-0">
                    <Clock3 className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-semibold text-[#14532d]">24/7</div>
                    <div className="text-xs md:text-sm text-gray-700">Continuous farm protection</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="problem" className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-earth">
              <AlertTriangle className="h-4 w-4" /> The Problem
            </span>
            <h2 className="mt-3 text-4xl md:text-5xl font-semibold">Wild animals destroy a season's work in a single night.</h2>
            <p className="mt-5 text-gray-700 text-lg leading-relaxed">
              Across rural India, farmers lose significant portions of their harvest to wildlife intrusions. Animals like deer, wild pigs, monkeys, bears, foxes, birds, and even elephants damage standing crops, leaving families with reduced income and seasons of wasted effort.
            </p>
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {animals.map((a) => (
                <div key={a.name} className="rounded-2xl border border-border bg-card p-4 text-center">
                  <a.icon className="h-6 w-6 mx-auto text-earth" />
                  <div className="mt-2 text-sm font-medium">{a.name}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src={detectionImg} alt="AI detecting a deer near a crop field at night" width={1280} height={896} loading="lazy" className="rounded-3xl shadow-[var(--shadow-card)] w-full" />
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-card border border-border p-4 shadow-[var(--shadow-card)]">
              <div className="text-xs text-gray-700">Live detection</div>
              <div className="text-sm font-semibold mt-1 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> Deer · 02:14 AM
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section id="solution" className="py-24" style={{ background: "var(--gradient-soft)" }}>
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <img src={deviceImg} alt="Kshetrajiva smart crop protection device in field" width={1280} height={1280} loading="lazy" className="rounded-3xl shadow-[var(--shadow-glow)] w-full" />
          </div>
          <div className="order-1 md:order-2">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
              <ShieldCheck className="h-4 w-4" /> The Solution
            </span>
            <h2 className="mt-3 text-4xl md:text-5xl font-semibold">A guardian that watches over your farm — automatically.</h2>
            <p className="mt-5 text-gray-700 text-lg leading-relaxed">
              Kshetrajiva combines a smart camera, on-device AI, an alarm, an organic repellent sprayer, and a mobile app — all working together to keep wildlife out of your fields without harming them.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Runs day & night with minimal power",
                "Eco-friendly, plant-based repellent",
                "Real-time email alerts to the farmer",
                "All events stored in the mobile app",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-gray-700">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="text-sm font-medium text-primary">Process</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-semibold">How it works</h2>
            <p className="mt-4 text-gray-700 text-lg">From detection to defense in seconds.</p>
          </div>

          <ol className="mt-14 grid md:grid-cols-5 gap-6 relative">
            <div className="hidden md:block absolute left-0 right-0 top-8 h-px bg-border" />
            {steps.map((s, i) => (
              <li key={s.title} className="relative bg-card border border-border rounded-2xl p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-3">
                  <span className="grid place-items-center h-10 w-10 rounded-xl bg-primary text-primary-foreground font-display font-semibold">
                    {i + 1}
                  </span>
                  <s.icon className="h-5 w-5 text-primary-deep" />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-700">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="device" className="py-24" style={{ background: "var(--gradient-soft)" }}>
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="text-sm font-medium text-primary">Capabilities</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-semibold">Everything the device can do</h2>
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((c) => (
              <div key={c.title} className="group rounded-3xl bg-card border border-border p-7 shadow-[var(--shadow-card)] hover:-translate-y-1 transition">
                <div className="grid place-items-center h-12 w-12 rounded-2xl bg-primary-soft text-primary-deep">
                  <c.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APP DOWNLOAD */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-medium text-primary">Mobile App</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-semibold">Your farm, in your pocket.</h2>
            <p className="mt-5 text-gray-700 text-lg">
              Live device status, detection history, alert settings, and analytics — all from one app.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#" className="inline-flex items-center gap-3 rounded-2xl bg-foreground text-background px-6 py-4 hover:opacity-90">
                <Smartphone className="h-6 w-6" />
                <span className="text-left">
                  <span className="block text-[10px] opacity-70 uppercase tracking-wider">Download for</span>
                  <span className="block font-semibold">Android App</span>
                </span>
              </a>
              <button disabled className="inline-flex items-center gap-3 rounded-2xl bg-muted text-gray-500 px-6 py-4 cursor-not-allowed">
                <Apple className="h-6 w-6" />
                <span className="text-left">
                  <span className="block text-[10px] uppercase tracking-wider">Coming Soon</span>
                  <span className="block font-semibold">on iOS</span>
                </span>
              </button>
            </div>
          </div>
          <div className="relative grid place-items-center">
            <div className="absolute inset-10 rounded-[3rem] bg-primary-soft -z-10" />
            <img src={appDashboard} alt="Kshetrajiva mobile app dashboard" width={1024} height={1280} loading="lazy" className="max-h-[560px] w-auto drop-shadow-2xl" />
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="py-24 bg-primary-deep text-primary-foreground relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-2 text-sm font-medium text-accent">
            <BarChart3 className="h-4 w-4" /> Research Validation
          </div>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold max-w-3xl">Validated by farmers, built for farmers.</h2>
          <p className="mt-4 text-white max-w-2xl">
            We surveyed farmers to understand the scale of the problem and their openness to a technology-driven solution.
          </p>

            <div className="mt-14 grid md:grid-cols-3 gap-6">
            {[
              { k: "38", v: "Farmer survey responses", icon: Users },
              { k: "94.4%", v: "Reported animal or human intervention", icon: AlertTriangle },
              { k: "73.7%", v: "Support a technological system", icon: Lightbulb },
            ].map((s) => (
              <div key={s.v} className="rounded-3xl bg-white p-8 ring-1 ring-gray-200">
                <s.icon className="h-7 w-7 text-[#14532d]" />
                <div className="mt-6 font-display text-5xl font-semibold text-[#14532d]">{s.k}</div>
                <div className="mt-2 text-gray-700">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-background">
        <div className="mx-auto max-w-3xl px-6">
          <div className="text-center">
            <span className="text-sm font-medium text-primary">Get in touch</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-semibold">Request a Demo</h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Tell us about your farm and we'll get back to you within 2 working days.
            </p>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="mt-12 rounded-3xl bg-card border border-border p-8 shadow-[var(--shadow-card)] space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" name="name" placeholder="Your full name" required />
              <Field label="Phone" name="phone" placeholder="+91 ..." required />
            </div>
            <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
            <Field label="Farm Location" name="location" placeholder="Village, District, State" required />
            <div>
              <label className="text-sm font-medium">Message</label>
              <textarea
                rows={4}
                required
                placeholder="Tell us about your farm and which animals trouble you most"
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex justify-center items-center gap-2 rounded-xl bg-primary text-primary-foreground px-6 py-3.5 font-medium hover:opacity-90"
            >
              {submitted ? "Thank you! We'll reach out soon." : <>Request Demo <ArrowRight className="h-4 w-4" /></>}
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-10 bg-background">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center h-7 w-7 rounded-lg bg-primary text-primary-foreground">
              <Leaf className="h-4 w-4" />
            </span>
            <span className="font-display font-semibold text-foreground">Kshetrajiva</span>
          </div>
          <div>© {new Date().getFullYear()} Kshetrajiva · AgriTech Internship Project</div>
        </div>
      </footer>
    </div>
  );
}

function Field({ label, name, type = "text", placeholder, required }: {
  label: string; name: string; type?: string; placeholder?: string; required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">{label}</label>
      <input
        id={name} name={name} type={type} placeholder={placeholder} required={required}
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}
