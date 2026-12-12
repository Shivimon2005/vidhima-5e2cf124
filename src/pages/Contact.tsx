import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import LeadForm from "@/components/LeadForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const officeMaps = {
  hp: {
    label: "Palampur, HP (HQ)",
    title: "Vidhima Construction office location — Palampur, Kangra, HP",
    src: "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s32.1160157,76.5254!6i17",
    externalUrl: "https://www.google.com/maps/search/?api=1&query=32.1160157,76.5254",
  },
  jk: {
    label: "Chenani, Udhampur (J&K)",
    title: "Vidhima Construction branch office — Anthal Chowk, Chenani, Udhampur, J&K",
    src: "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sAnthal+Chowk+Chenani+Udhampur+182141!6i15",
    externalUrl: "https://www.google.com/maps/search/?api=1&query=Anthal+Chowk+Chenani+Udhampur+182141",
  },
} as const;

const Contact = () => {
  const [activeMap, setActiveMap] = useState<keyof typeof officeMaps>("hp");
  const currentMap = officeMaps[activeMap];

  return (
  <main className="pt-20">
    <section className="py-20 bg-forest-gradient text-primary-foreground">
      <div className="container">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-widest text-accent mb-3 block">Contact</span>
          <h1 className="font-serif text-4xl md:text-5xl mb-4">Get Your Free Construction Estimate</h1>
          <p className="opacity-80 text-lg">Fill in your details below and we'll call you within 24 hours with a rough cost estimate — no obligation, no pressure.</p>
        </div>
      </div>
    </section>

    <section className="py-20">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          <div className="lg:col-span-3 bg-card rounded-xl p-6 md:p-10 shadow-card">
            <h2 className="font-serif text-2xl mb-6">Tell Us About Your Project</h2>
            <LeadForm />
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="font-serif text-xl mb-4">Get in Touch Directly</h3>
              <div className="space-y-4">
                <a href="tel:+918091366650" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Call us</span>
                    <p className="font-medium">+91 80913 66650</p>
                  </div>
                </a>
                <a href="https://wa.me/918091366650" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-[hsl(142,70%,40%)]/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[hsl(142,70%,40%)]" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">WhatsApp</span>
                    <p className="font-medium">+91 80913 66650</p>
                  </div>
                </a>
                <a href="mailto:contact@vidhimaconstruction.com" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">Email</span>
                    <p className="font-medium">contact@vidhimaconstruction.com</p>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-xl mb-4">Office Locations</h3>
              <div className="space-y-4 mb-5">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-0.5">
                      Himachal Pradesh (Head Office)
                    </span>
                    <span className="text-muted-foreground">
                      Near SSB Chowk, Palampur,<br />Kangra, Himachal Pradesh 176061
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary block mb-0.5">
                      Jammu &amp; Kashmir (Branch Office)
                    </span>
                    <span className="text-muted-foreground">
                      Anthal Chowk, Chenani, Teh. Chenani,<br />Distt. Udhampur, J&amp;K – 182141
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 text-muted-foreground text-sm">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p>Mon – Sat: 9:00 AM – 6:00 PM</p>
                  <p>Sunday: By appointment</p>
                  <p className="mt-1 text-xs">We typically respond within 4 hours during business hours.</p>
                </div>
              </div>
            </div>

            <div className="bg-muted rounded-xl p-6">
              <h4 className="font-serif text-lg mb-2">Service Area</h4>
              <p className="text-sm text-muted-foreground">We serve Palampur, Kangra district, clients across Himachal Pradesh, and Jammu. Site visits are arranged throughout both regions, and are free within 20 km of our Palampur office.</p>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                <h3 className="font-serif text-xl">Find Us on Map</h3>
                <div className="inline-flex rounded-lg border border-border p-0.5 bg-muted/50 text-xs">
                  {(Object.keys(officeMaps) as (keyof typeof officeMaps)[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveMap(key)}
                      className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                        activeMap === key
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {officeMaps[key].label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-border" style={{ height: "260px" }}>
                <iframe
                  title={currentMap.title}
                  src={currentMap.src}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={currentMap.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-xs text-primary hover:underline font-medium"
              >
                Open {currentMap.label} in Google Maps ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
  );
};

export default Contact;
