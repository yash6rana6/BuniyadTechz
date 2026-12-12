class BuniyadContact extends HTMLElement {
  connectedCallback() {
    const config = JSON.parse(this.getAttribute("config") || "{}");
    const root = this.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = `*{box-sizing:border-box}form{font-family:Archivo,Arial,sans-serif;color:var(--contact-ink,#252820);padding-top:6px}label{display:block;margin-bottom:22px}label span{display:block;font-size:13px;font-weight:700;margin-bottom:9px}input,select,textarea{border:1px solid var(--contact-line,#a8b6a9);border-radius:3px;background:var(--contact-field-bg,transparent);width:100%;padding:14px;color:var(--contact-ink,#252820);font-size:16px;line-height:1.4;resize:vertical;outline-offset:3px}input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--contact-button-bg,#252820)}input::placeholder,textarea::placeholder{color:var(--contact-muted,#667064)}.pair{display:grid;grid-template-columns:1fr 1fr;gap:20px}button{background:var(--contact-button-bg,#252820);color:var(--contact-button-ink,white);border:0;border-radius:3px;display:inline-flex;align-items:center;justify-content:space-between;gap:30px;padding:16px 20px;min-width:180px;font-size:14px;font-weight:700;cursor:pointer;transition:background .2s}button:hover{background:var(--contact-button-hover,#b47b47)}button:disabled{opacity:.6;cursor:wait}.status{font-size:14px;line-height:1.5;min-height:1.5em}@media(max-width:620px){.pair{grid-template-columns:1fr;gap:0}}@media(prefers-reduced-motion:reduce){button{transition:none}}`;
    const form = document.createElement("form");
    const pair = document.createElement("div");
    pair.className = "pair";
    pair.append(
      this.field(
        config.labels?.name,
        "name",
        "text",
        config.placeholders?.name,
        true,
      ),
      this.field(
        config.labels?.email,
        "email",
        "email",
        config.placeholders?.email,
        true,
      ),
    );
    form.append(pair);
    const serviceLabel = document.createElement("label");
    const serviceTitle = document.createElement("span");
    serviceTitle.textContent = config.labels?.service || "";
    const select = document.createElement("select");
    select.name = "service";
    const empty = document.createElement("option");
    empty.value = "";
    empty.textContent = config.placeholders?.service || "";
    select.append(empty);
    for (const name of config.services || []) {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      select.append(option);
    }
    const requestedService = new URLSearchParams(window.location.search).get("service");
    if (requestedService) {
      const requestedSlug = requestedService.toLowerCase();
      const match = [...select.options].find((option) => option.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") === requestedSlug);
      if (match) select.value = match.value;
    }
    serviceLabel.append(serviceTitle, select);
    form.append(serviceLabel);
    const messageLabel = document.createElement("label");
    const messageTitle = document.createElement("span");
    messageTitle.textContent = config.labels?.message || "";
    const message = document.createElement("textarea");
    message.name = "message";
    message.rows = 3;
    message.required = true;
    message.placeholder = config.placeholders?.message || "";
    messageLabel.append(messageTitle, message);
    form.append(messageLabel);
    const website = document.createElement("input");
    website.name = "website";
    website.type = "text";
    website.tabIndex = -1;
    website.autocomplete = "off";
    website.setAttribute("aria-hidden", "true");
    website.style.cssText =
      "position:absolute;left:-9999px;width:1px;height:1px";
    form.append(website);
    const button = document.createElement("button");
    button.type = "submit";
    button.textContent = config.labels?.submit || "";
    const arrow = document.createElement("span");
    arrow.textContent = "↗";
    button.append(arrow);
    form.append(button);
    const status = document.createElement("p");
    status.className = "status";
    status.setAttribute("role", "status");
    form.append(status);
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const values = new FormData(form);
      if (config.endpoint) {
        button.disabled = true;
        status.textContent = config.sending || "";
        try {
          const response = await fetch(config.endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: values.get("name"),
              email: values.get("email"),
              service: values.get("service"),
              message: values.get("message"),
              website: values.get("website") || "",
            }),
          });
          if (!response.ok) throw new Error("Request failed");
          form.reset();
          status.textContent = config.success || "";
        } catch {
          status.textContent = config.error || "";
        } finally {
          button.disabled = false;
        }
        return;
      }
      const subject = encodeURIComponent(
        `${config.subject || "Project enquiry"}: ${values.get("service") || ""}`,
      );
      const body = encodeURIComponent(
        `Name: ${values.get("name")}\nEmail: ${values.get("email")}\nService: ${values.get("service")}\n\n${values.get("message")}`,
      );
      const link = document.createElement("a");
      link.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
      link.click();
      status.textContent = config.fallback || "";
    });
    root.append(style, form);
  }
  field(title, name, type, placeholder, required) {
    const label = document.createElement("label");
    const text = document.createElement("span");
    text.textContent = title || "";
    const input = document.createElement("input");
    input.name = name;
    input.type = type;
    input.placeholder = placeholder || "";
    input.required = required;
    input.autocomplete = name;
    label.append(text, input);
    return label;
  }
}
if (!customElements.get("btz-contact"))
  customElements.define("btz-contact", BuniyadContact);
