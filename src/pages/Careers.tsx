import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SectionHeading from "@/components/SectionHeading";
import { toast } from "sonner";
import { CheckCircle2, BriefcaseBusiness, MapPin, Clock, MessageCircle, ArrowRight } from "lucide-react";

const CRM_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxKCv3-E1n2Ow8hMB2r0wLeZkbZX9F6LsKfFyoTezCMEjLhQ0G9ieysW_SmDprnPArO/exec";

const WHATSAPP_NUMBER = "918091366650";

interface ResponsibilityItem {
  lead?: string;
  text: string;
}

interface JobOpening {
  id: string;
  title: string;
  badge: string;
  companyAndLocation: string;
  experience: string;
  overview?: string;
  responsibilitiesHeading: string;
  responsibilities: ResponsibilityItem[];
  requirementsHeading: string;
  requirements: string[];
  applyNotePrefix: string;
  applyPromptText: string;
}

const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const jobOpenings: JobOpening[] = [
  {
    id: "digital-marketing-associate",
    title: "Digital Marketing Associate",
    badge: "Now Hiring · Full-time, on-site",
    companyAndLocation: "Vidhima Construction Pvt. Ltd. & Vidhima Design Studio | Palampur, Himachal Pradesh",
    experience: "Experience: 1+ year",
    responsibilitiesHeading: "Key Responsibilities",
    responsibilities: [
      { text: "Manage company websites, Google Business Profiles and social media channels." },
      { text: "Create ad creatives, graphics, reels and promotional content." },
      { text: "Set up, manage and optimise Meta Ads campaigns." },
      { text: "Plan and execute monthly content calendars." },
      { text: "Capture and edit project photographs and videos." },
      { text: "Implement basic SEO and generate qualified business leads." },
      { text: "Conduct competitor research and track marketing performance." },
      { text: "Utilise AI tools to improve marketing productivity." },
    ],
    requirementsHeading: "Requirements",
    requirements: [
      "Minimum 1 year of digital marketing experience.",
      "Proficiency in Canva or similar design tools.",
      "Practical knowledge of Meta Ads Manager.",
      "Photography, videography and video editing skills.",
      "Basic knowledge of SEO and website management.",
      "Strong creativity, communication and content creation skills.",
      "Knowledge of Google Ads and Analytics is preferred.",
    ],
    applyNotePrefix: "Interested candidates should submit their updated CV and portfolio on WhatsApp",
    applyPromptText:
      "Hi Vidhima Construction, I would like to apply for the Digital Marketing Associate role. Please find my updated CV and portfolio attached.",
  },
  {
    id: "business-development-manager",
    title: "Business Development Manager (Marketing & Tendering)",
    badge: "Now Hiring · Full-Time",
    companyAndLocation: "Vidhima Construction Pvt. Ltd. | Palampur, Himachal Pradesh",
    experience: "Experience: 2+ years",
    overview:
      "Vidhima Construction delivers residential and commercial projects across the Dharamshala–Bir–Palampur belt and undertakes government works. Vidhima Design Studio is our interior design arm. We’re hiring someone to manage our government tender pipeline and bring private construction and interiors enquiries through to closure.",
    responsibilitiesHeading: "What you’ll do",
    responsibilities: [
      {
        lead: "Government tendering.",
        text: "Track opportunities across CPWD, PMGSY, NHPC, IREPS, NHAI and HP PWD. Review eligibility, coordinate bid documents and submissions, and track deadlines and outcomes. Identify departments the company can expand into.",
      },
      {
        lead: "Digital marketing.",
        text: "Manage the VCPL website and Google Business Profile. Create ad creatives, set up and run Meta campaigns, and manage social media for VCPL and Vidhima Design Studio.",
      },
      {
        lead: "Client development.",
        text: "Handle enquiries and WhatsApp Business follow-ups through to closure. Track lead sources, qualified enquiries and conversions.",
      },
      {
        lead: "Planning and coordination.",
        text: "Prepare the annual business development plan and track progress. Coordinate contractors working with Vidhima Design Studio and work with the project team on applicable RERA and municipal requirements.",
      },
    ],
    requirementsHeading: "What we’re looking for",
    requirements: [
      "2+ years in business development, marketing or sales. Construction or real estate experience is preferred.",
      "Hands-on experience with Meta Ads Manager, Google Business Profile and WhatsApp Business.",
      "Familiarity with government e-tendering portals or the ability to learn them quickly.",
      "Strong written communication in English and Hindi.",
      "Based in Palampur, able to commute, or willing to relocate.",
      "Knowledge of RERA, website content management or Canva is a plus.",
    ],
    applyNotePrefix: "Send your CV and a short note about one campaign, deal or tender you worked on to WhatsApp",
    applyPromptText:
      "Hi Vidhima Construction, I would like to apply for the Business Development Manager (Marketing & Tendering) role. Please find my CV and a short note attached.",
  },
];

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

  const handleApplyViaForm = (roleTitle: string) => {
    setForm((f) => ({ ...f, role: roleTitle }));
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
            <p className="opacity-80 text-lg">We're a growing construction company operating across Himachal Pradesh and Jammu. We hire people who take pride in their craft and hold themselves accountable.</p>
            <div className="mt-6">
              <Button asChild variant="hero" size="lg">
                <a href="#openings">
                  View Open Positions ({jobOpenings.length})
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
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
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
          <div className="mt-12 max-w-4xl mx-auto space-y-8">
            {jobOpenings.map((job) => {
              const whatsappUrl = buildWhatsAppUrl(job.applyPromptText);
              return (
                <article key={job.id} id={job.id} className="bg-card rounded-2xl border border-border shadow-card p-6 sm:p-10 space-y-8">
                  {/* Role Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-border">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
                        <BriefcaseBusiness className="w-3.5 h-3.5" aria-hidden="true" />
                        {job.badge}
                      </div>
                      <h3 className="font-serif text-2xl md:text-3xl text-foreground">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground mt-3">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                          {job.companyAndLocation}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                          {job.experience}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                      <Button asChild variant="whatsapp" size="lg" className="w-full">
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                          Apply on WhatsApp
                        </a>
                      </Button>
                      <Button variant="outline" size="lg" onClick={() => handleApplyViaForm(job.title)} className="w-full">
                        Apply via Form
                      </Button>
                    </div>
                  </div>

                  {/* Overview */}
                  {job.overview && (
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {job.overview}
                    </p>
                  )}

                  {/* Responsibilities & Requirements */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="font-serif text-xl text-foreground">{job.responsibilitiesHeading}</h4>
                      <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                        {job.responsibilities.map((item) => (
                          <li key={item.text} className={item.lead ? undefined : "flex items-start gap-2.5"}>
                            {!item.lead && <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />}
                            <span>
                              {item.lead && <strong className="text-foreground">{item.lead} </strong>}
                              {item.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-serif text-xl text-foreground">{job.requirementsHeading}</h4>
                      <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                        {job.requirements.map((req) => (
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
                      <strong>To apply:</strong> {job.applyNotePrefix}{" "}
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                        +91 80913 66650
                      </a>
                      .
                    </p>
                    <Button asChild variant="whatsapp" className="shrink-0">
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                        WhatsApp +91 80913 66650
                      </a>
                    </Button>
                  </div>
                </article>
              );
            })}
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
                placeholder="e.g. Digital Marketing Associate"
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                className="mt-1"
                required
                aria-required="true"
              />
            </div>
            <div>
              <Label htmlFor="c-msg">Short Note / Portfolio Link</Label>
              <Textarea
                id="c-msg"
                placeholder="Share your portfolio link, experience, or a campaign, deal, or tender you worked on…"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="mt-1"
                rows={4}
              />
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
