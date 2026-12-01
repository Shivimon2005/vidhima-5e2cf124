import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Careers from "@/pages/Careers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";

vi.mock("sonner", () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}));

describe("Careers Job Openings & Navigation", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    Element.prototype.scrollIntoView = vi.fn();
    fetchMock.mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders Digital Marketing Associate and Business Development Manager openings with all details and accessible CTAs", () => {
    render(
      <MemoryRouter>
        <Careers />
      </MemoryRouter>
    );

    const viewOpeningsLink = screen.getByRole("link", { name: /View Open Positions \(2\)/i });
    expect(viewOpeningsLink).toHaveAttribute("href", "#openings");
    expect(viewOpeningsLink.querySelector("button")).toBeNull();

    // Digital Marketing Associate
    expect(screen.getByText("Digital Marketing Associate")).toBeInTheDocument();
    expect(screen.getByText(/Now Hiring · Full-time, on-site/)).toBeInTheDocument();
    expect(screen.getByText(/Vidhima Construction Pvt\. Ltd\. & Vidhima Design Studio \| Palampur, Himachal Pradesh/)).toBeInTheDocument();
    expect(screen.getByText(/Experience: 1\+ year/)).toBeInTheDocument();
    expect(screen.getByText("Key Responsibilities")).toBeInTheDocument();
    expect(screen.getByText("Manage company websites, Google Business Profiles and social media channels.")).toBeInTheDocument();
    expect(screen.getByText("Create ad creatives, graphics, reels and promotional content.")).toBeInTheDocument();
    expect(screen.getByText("Set up, manage and optimise Meta Ads campaigns.")).toBeInTheDocument();
    expect(screen.getByText("Plan and execute monthly content calendars.")).toBeInTheDocument();
    expect(screen.getByText("Capture and edit project photographs and videos.")).toBeInTheDocument();
    expect(screen.getByText("Implement basic SEO and generate qualified business leads.")).toBeInTheDocument();
    expect(screen.getByText("Conduct competitor research and track marketing performance.")).toBeInTheDocument();
    expect(screen.getByText("Utilise AI tools to improve marketing productivity.")).toBeInTheDocument();

    expect(screen.getByText("Requirements")).toBeInTheDocument();
    expect(screen.getByText("Minimum 1 year of digital marketing experience.")).toBeInTheDocument();
    expect(screen.getByText("Proficiency in Canva or similar design tools.")).toBeInTheDocument();
    expect(screen.getByText("Practical knowledge of Meta Ads Manager.")).toBeInTheDocument();
    expect(screen.getByText("Photography, videography and video editing skills.")).toBeInTheDocument();
    expect(screen.getByText("Basic knowledge of SEO and website management.")).toBeInTheDocument();
    expect(screen.getByText("Strong creativity, communication and content creation skills.")).toBeInTheDocument();
    expect(screen.getByText("Knowledge of Google Ads and Analytics is preferred.")).toBeInTheDocument();
    expect(screen.getByText(/submit their updated CV and portfolio on WhatsApp/)).toBeInTheDocument();

    // Business Development Manager (Marketing & Tendering)
    expect(screen.getByText("Business Development Manager (Marketing & Tendering)")).toBeInTheDocument();
    expect(screen.getByText(/Experience: 2\+ years/)).toBeInTheDocument();
    expect(screen.getByText(/Dharamshala–Bir–Palampur belt/)).toBeInTheDocument();
    expect(screen.getByText(/Government tendering\./)).toBeInTheDocument();

    // WhatsApp apply links (no nested button inside <a>)
    const waLinks = screen.getAllByRole("link", { name: /WhatsApp|\+91 80913 66650/i });
    expect(waLinks.length).toBeGreaterThanOrEqual(6);
    for (const link of waLinks) {
      expect(link.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/918091366650\?text=/);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.querySelector("button")).toBeNull();
    }
  });

  it("pre-fills the role input and focuses name on 'Apply via Form', validates phone, and submits to CRM webhook", async () => {
    render(
      <MemoryRouter>
        <Careers />
      </MemoryRouter>
    );

    const applyButtons = screen.getAllByRole("button", { name: /Apply via Form/i });
    expect(applyButtons).toHaveLength(2);

    // Click first card's Apply via Form -> Digital Marketing Associate
    fireEvent.click(applyButtons[0]);

    const nameInput = screen.getByLabelText(/Full Name \*/i) as HTMLInputElement;
    const phoneInput = screen.getByLabelText(/Phone Number \*/i) as HTMLInputElement;
    const roleInput = screen.getByLabelText(/Role Applying For \*/i) as HTMLInputElement;
    expect(roleInput.value).toBe("Digital Marketing Associate");
    expect(document.activeElement).toBe(nameInput);

    // Submit without name/phone -> validation error, no fetch
    const submitBtn = screen.getByRole("button", { name: /Submit Application/i });
    fireEvent.click(submitBtn);
    expect(toast.error).toHaveBeenCalledWith("Please fill in name, phone, and the role you're applying for.");
    expect(fetchMock).not.toHaveBeenCalled();

    // Invalid phone number -> validation error, no fetch
    fireEvent.change(nameInput, { target: { value: "Test Candidate" } });
    fireEvent.change(phoneInput, { target: { value: "12345" } });
    fireEvent.click(submitBtn);
    expect(toast.error).toHaveBeenCalledWith("Please enter a valid 10-digit Indian mobile number.");
    expect(fetchMock).not.toHaveBeenCalled();

    // Valid phone and portfolio note -> calls CRM webhook and resets form
    fireEvent.change(phoneInput, { target: { value: "9876543210" } });
    fireEvent.change(screen.getByLabelText(/Short Note \/ Portfolio Link/i), {
      target: { value: "Portfolio: https://example.com/portfolio" },
    });

    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toContain("script.google.com/macros/s/");
    expect(options.method).toBe("POST");
    const body = JSON.parse(options.body as string);
    expect(body).toMatchObject({
      name: "Test Candidate",
      phone: "9876543210",
      role: "Digital Marketing Associate",
      message: "Portfolio: https://example.com/portfolio",
      wing: "careers",
      source: "vidhimaconstruction.com",
    });

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith("Application received! We'll be in touch within 5 business days.");
    });

    expect(nameInput.value).toBe("");
    expect(phoneInput.value).toBe("");
  });

  it("shows an error toast and preserves form values when submission fails", async () => {
    fetchMock.mockRejectedValueOnce(new Error("Network error"));

    render(
      <MemoryRouter>
        <Careers />
      </MemoryRouter>
    );

    const nameInput = screen.getByLabelText(/Full Name \*/i) as HTMLInputElement;
    const phoneInput = screen.getByLabelText(/Phone Number \*/i) as HTMLInputElement;
    const roleInput = screen.getByLabelText(/Role Applying For \*/i) as HTMLInputElement;

    fireEvent.change(nameInput, { target: { value: "Asha Devi" } });
    fireEvent.change(phoneInput, { target: { value: "9876543210" } });
    fireEvent.change(roleInput, { target: { value: "Digital Marketing Associate" } });

    fireEvent.click(screen.getByRole("button", { name: /Submit Application/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Something went wrong. Please WhatsApp us at +91 80913 66650.");
    });

    expect(nameInput.value).toBe("Asha Devi");
    expect(phoneInput.value).toBe("9876543210");
  });

  it("shows Hiring badge on Careers in Navbar desktop dropdown, mobile accordion, and Footer", () => {
    render(
      <MemoryRouter>
        <Navbar />
        <Footer />
      </MemoryRouter>
    );

    // Desktop Company dropdown
    const companyBtn = screen.getByRole("button", { name: /Company/i });
    fireEvent.mouseEnter(companyBtn.parentElement!);

    expect(screen.getByText("Now hiring: Marketing & Business Dev roles")).toBeInTheDocument();

    // Mobile menu Company accordion
    const mobileMenuToggle = screen.getByRole("button", { name: /Open menu/i });
    fireEvent.click(mobileMenuToggle);
    const companyButtons = screen.getAllByRole("button", { name: /Company/i });
    fireEvent.click(companyButtons[companyButtons.length - 1]);

    // Desktop dropdown + Mobile accordion + Footer = 3 Hiring badges
    const hiringBadges = screen.getAllByText("Hiring");
    expect(hiringBadges.length).toBeGreaterThanOrEqual(3);
  });
});
