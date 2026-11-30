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

describe("Careers Job Opening & Navigation", () => {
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

  it("renders Business Development Manager (Marketing & Tendering) with all required details and accessible CTAs", () => {
    render(
      <MemoryRouter>
        <Careers />
      </MemoryRouter>
    );

    const viewOpeningsLink = screen.getByRole("link", { name: /View Open Position \(1\)/i });
    expect(viewOpeningsLink).toHaveAttribute("href", "#openings");
    expect(viewOpeningsLink.querySelector("button")).toBeNull();

    expect(screen.getByText("Business Development Manager (Marketing & Tendering)")).toBeInTheDocument();
    expect(screen.getByText(/Vidhima Construction Pvt\. Ltd\. \| Palampur, Himachal Pradesh/)).toBeInTheDocument();
    expect(screen.getByText(/Experience: 2\+ years/)).toBeInTheDocument();

    // Overview
    expect(screen.getByText(/Dharamshala–Bir–Palampur belt/)).toBeInTheDocument();
    expect(screen.getByText(/manage our government tender pipeline/)).toBeInTheDocument();

    // What you'll do
    expect(screen.getByText(/Government tendering\./)).toBeInTheDocument();
    expect(screen.getByText(/CPWD, PMGSY, NHPC, IREPS, NHAI and HP PWD/)).toBeInTheDocument();
    expect(screen.getByText(/Digital marketing\./)).toBeInTheDocument();
    expect(screen.getByText(/Client development\./)).toBeInTheDocument();
    expect(screen.getByText(/Planning and coordination\./)).toBeInTheDocument();

    // What we're looking for
    expect(screen.getByText(/2\+ years in business development, marketing or sales/)).toBeInTheDocument();
    expect(screen.getByText(/Hands-on experience with Meta Ads Manager, Google Business Profile and WhatsApp Business\./)).toBeInTheDocument();
    expect(screen.getByText(/Familiarity with government e-tendering portals/)).toBeInTheDocument();
    expect(screen.getByText(/Strong written communication in English and Hindi\./)).toBeInTheDocument();
    expect(screen.getByText(/Based in Palampur, able to commute, or willing to relocate\./)).toBeInTheDocument();
    expect(screen.getByText(/Knowledge of RERA, website content management or Canva is a plus\./)).toBeInTheDocument();

    // WhatsApp apply links (no nested button inside <a>)
    const waLinks = screen.getAllByRole("link", { name: /WhatsApp|\+91 80913 66650/i });
    expect(waLinks.length).toBeGreaterThanOrEqual(3);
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

    const applyViaFormBtn = screen.getByRole("button", { name: /Apply via Form/i });
    fireEvent.click(applyViaFormBtn);

    const nameInput = screen.getByLabelText(/Full Name \*/i) as HTMLInputElement;
    const phoneInput = screen.getByLabelText(/Phone Number \*/i) as HTMLInputElement;
    const roleInput = screen.getByLabelText(/Role Applying For \*/i) as HTMLInputElement;
    expect(roleInput.value).toBe("Business Development Manager (Marketing & Tendering)");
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

    // Valid phone and short note -> calls CRM webhook and resets form
    fireEvent.change(phoneInput, { target: { value: "9876543210" } });
    fireEvent.change(screen.getByLabelText(/Short Note/i), {
      target: { value: "Managed HP PWD tenders and Meta Ads campaigns" },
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
      role: "Business Development Manager (Marketing & Tendering)",
      message: "Managed HP PWD tenders and Meta Ads campaigns",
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
    fireEvent.change(roleInput, { target: { value: "Business Development Manager (Marketing & Tendering)" } });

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

    expect(screen.getByText("Now hiring: BDM (Marketing & Tendering)")).toBeInTheDocument();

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
