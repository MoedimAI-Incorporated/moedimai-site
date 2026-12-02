const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");
const contactSubmit = contactForm.querySelector("button[type=submit]");
const contactFields = document.getElementById("contact-fields");
let contactRequestId;

contactForm.addEventListener("input", () => {
  contactRequestId = undefined;
  contactStatus.textContent = "";
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (contactFields.disabled) return;

  const fields = Object.fromEntries(new FormData(contactForm));
  contactFields.disabled = true;
  contactSubmit.disabled = true;
  contactForm.setAttribute("aria-busy", "true");
  contactStatus.textContent = "Sending…";
  try {
    contactRequestId ??= crypto.randomUUID();
    const response = await fetch("/api/interest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...fields,
        consent: fields.consent === "on",
        kind: "general",
        requestId: contactRequestId,
      }),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (!response.ok || result.sent !== true) {
      throw new Error("The enquiry service did not confirm delivery.");
    }
    contactForm.reset();
    contactRequestId = undefined;
    contactStatus.textContent = "Message sent. Vivian can reply at the email address you provided.";
  } catch {
    contactStatus.textContent = "Your message couldn’t be sent. Try again or email vivian@moedim.ai.";
  } finally {
    contactFields.disabled = false;
    contactSubmit.disabled = false;
    contactForm.removeAttribute("aria-busy");
  }
});
