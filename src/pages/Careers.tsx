import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SectionHeading from "@/components/SectionHeading";
import { toast } from "sonner";
import { CheckCircle2, BriefcaseBusiness, MapPin, Clock, MessageCircle, ArrowRight } from "lucide-react";

const WHATSAPP_APPLY_URL =
  "https://wa.me/918091366650?text=" +
  encodeURIComponent(
    "Hi Vidhima Construction, I would like to apply for the Business Development Manager (Marketing & Tendering) role. Please find my CV and a short note attached."
  );

const JOB_ROLE_TITLE = "Business Development Manager (Marketing & Tendering)";

const CRM_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxKCv3-E1n2Ow8hMB2r0wLeZkbZX9F6LsKfFyoTezCMEjLhQ0G9ieysW_SmDprnPArO/exec";

const perks = [
  "Competitive salary — reviewed annually",
  "Performance bonus tied to project milestones",
  "Fuel allowance for site travel",
  "EPF & ESI from day one",
  "Paid leave: 12 casual + 12 earned days",
  "Direct mentorship from senior engineers",
];


const Careers = () => {
  const [form, setForm] = useState({ name: "", phone: "", role: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.role.trim()) {
      toast.error("Please fill in name, phone, and the role you're applying for.");
      return;
    }
    const cleanPhone = form.phone.replace(/\s/g, "");
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      toast.error("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setSubmitting(true);
    try {
      await fetch(CRM_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: cleanPhone,
          role: form.role.trim(),
          message: form.message.trim(),
          wing: "careers",
          source: "vidhimaconstruction.com",
          page: typeof window !== "undefined" ? window.location.pathname : "",
          submittedAt: new Date().toISOString(),
        }),
      });
      toast.success("Application received! We'll be in touch within 5 business days.");
      setForm({ name: "", phone: "", role: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please WhatsApp us at +91 80913 66650.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleApplyViaForm = () => {
    setForm((f) => ({ ...f, role: JOB_ROLE_TITLE }));
    const el = document.getElementById("apply");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    document.getElementById("c-name")?.focus({ preventScroll: true });
  };

  return (
    <main className="pt-20">
      <section className="py-20 bg-forest-gradient text-primary-foreground">
        <div className="container">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-accent mb-3 block">Careers — We're Hiring</span>
            <h1 className="font-serif text-4xl md:text-5xl mb-4">Build Your Career in the Hills</h1>
            <p className="opacity-80 text-lg">We're a growing construction company in Himachal Pradesh. We hire people who take pride in their craft and hold themselves accountable.</p>
            <div className="mt-6">
              <Button asChild variant="hero" size="lg">
                <a href="#openings">
                  View Open Position (1)
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionHeading label="Why Vidhima" title="Why Engineers Choose Us" center={false} />
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed mt-6">
                <p>We're not a large contractor where you'll be one of hundreds. At Vidhima, every engineer and manager directly shapes how projects are executed. Your decisions matter, and they're visible.</p>
                <p>We operate in challenging terrain — slopes, rock cuts, seismically active zones. That means you'll solve real engineering problems, not just execute repetitive procedures.</p>
                <p>We grow from within. Our Head of Project Management joined as a site coordinator. If you perform, we invest in you.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
                {perks.map((p) => (
                  <div key={p} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{p}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {[
                { value: "6+", label: "Years in business", color: "text-primary" },
                { value: "25+", label: "Projects delivered", color: "text-primary" },
                { value: "35+", label: "Team members", color: "text-primary" },
                { value: "4.9★", label: "Avg. client rating", color: "text-accent" },
              ].map((s) => (
                <div key={s.label} className="bg-card rounded-xl p-6 text-center border border-border/60 shadow-card">
                  <span className={`font-serif text-3xl font-bold block mb-1 ${s.color}`}>{s.value}</span>
                  <span className="text-xs text-muted-foreground">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="openings" className="py-20 bg-muted/30">
        <div className="container">
          <SectionHeading
            label="Open Positions"
            title="Current Openings"
          />
          <div className="mt-12 max-w-4xl mx-auto">
            <article className="bg-card rounded-2xl border border-border shadow-card p-6 sm:p-10 space-y-8">
              {/* Role Header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-border">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
                    <BriefcaseBusiness className="w-3.5 h-3.5" aria-hidden="true" />
                    Now Hiring · Full-Time
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl text-foreground">
                    {JOB_ROLE_TITLE}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground mt-3">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                      Vidhima Construction Pvt. Ltd. | Palampur, Himachal Pradesh
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                      Experience: 2+ years
                    </span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                  <Button asChild variant="whatsapp" size="lg" className="w-full">
                    <a href={WHATSAPP_APPLY_URL} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                      Apply on WhatsApp
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" onClick={handleApplyViaForm} className="w-full">
                    Apply via Form
                  </Button>
                </div>
              </div>

              {/* Overview */}
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Vidhima Construction delivers residential and commercial projects across the Dharamshala–Bir–Palampur belt and undertakes government works. Vidhima Design Studio is our interior design arm. We’re hiring someone to manage our government tender pipeline and bring private construction and interiors enquiries through to closure.
              </p>

              {/* Responsibilities & Requirements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-serif text-xl text-foreground">What you’ll do</h4>
                  <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                    <li>
                      <strong className="text-foreground">Government tendering.</strong> Track opportunities across CPWD, PMGSY, NHPC, IREPS, NHAI and HP PWD. Review eligibility, coordinate bid documents and submissions, and track deadlines and outcomes. Identify departments the company can expand into.
                    </li>
                    <li>
                      <strong className="text-foreground">Digital marketing.</strong> Manage the VCPL website and Google Business Profile. Create ad creatives, set up and run Meta campaigns, and manage social media for VCPL and Vidhima Design Studio.
                    </li>
                    <li>
                      <strong className="text-foreground">Client development.</strong> Handle enquiries and WhatsApp Business follow-ups through to closure. Track lead sources, qualified enquiries and conversions.
                    </li>
                    <li>
                      <strong className="text-foreground">Planning and coordination.</strong> Prepare the annual business development plan and track progress. Coordinate contractors working with Vidhima Design Studio and work with the project team on applicable RERA and municipal requirements.
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-serif text-xl text-foreground">What we’re looking for</h4>
                  <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                    {[
                      "2+ years in business development, marketing or sales. Construction or real estate experience is preferred.",
                      "Hands-on experience with Meta Ads Manager, Google Business Profile and WhatsApp Business.",
                      "Familiarity with government e-tendering portals or the ability to learn them quickly.",
                      "Strong written communication in English and Hindi.",
                      "Based in Palampur, able to commute, or willing to relocate.",
                      "Knowledge of RERA, website content management or Canva is a plus.",
                    ].map((req) => (
                      <li key={req} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* How to Apply Callout */}
              <div className="rounded-xl bg-primary/5 border border-primary/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-foreground leading-relaxed">
                  <strong>To apply:</strong> Send your CV and a short note about one campaign, deal or tender you worked on to WhatsApp{" "}
                  <a href={WHATSAPP_APPLY_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                    +91 80913 66650
                  </a>
                  .
                </p>
                <Button asChild variant="whatsapp" className="shrink-0">
                  <a href={WHATSAPP_APPLY_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                    WhatsApp +91 80913 66650
                  </a>
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="apply" className="py-20">
        <div className="container max-w-2xl">
          <SectionHeading
            label="Apply"
            title="Send Us Your Application"
            description="Prefer applying via form? Fill in your details below or message us directly on WhatsApp +91 80913 66650."
          />
          <form onSubmit={handleSubmit} className="bg-card rounded-xl border border-border shadow-card p-8 mt-10 space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <Label htmlFor="c-name">Full Name *</Label>
                <Input
                  id="c-name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="mt-1"
                  required
                  aria-required="true"
                  autoComplete="name"
                />
              </div>
              <div>
                <Label htmlFor="c-phone">Phone Number *</Label>
                <Input
                  id="c-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="10-digit mobile"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className="mt-1"
                  required
                  aria-required="true"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="c-role">Role Applying For *</Label>
              <Input
                id="c-role"
                placeholder={`e.g. ${JOB_ROLE_TITLE}`}
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                className="mt-1"
                required
                aria-required="true"
              />
            </div>
            <div>
              <Label htmlFor="c-msg">Short Note (Campaign, Deal, or Tender Worked On)</Label>
              <Textarea id="c-msg" placeholder="Tell us about your experience and one campaign, deal, or tender you worked on…" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} className="mt-1" rows={4} />
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Sending…" : "Submit Application"}
            </Button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Careers;
