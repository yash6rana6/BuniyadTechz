import { createElement } from "react";
import Script from "next/script";
import { site } from "@/data/site";
import { ui } from "@/data/ui";

export function ContactForm() {
  const config = {
    endpoint: "/api/contact/enquiries",
    email: site.contact.email,
    subject: ui.enquirySubject,
    labels: site.contact.form,
    placeholders: {
      name: ui.namePlaceholder,
      email: ui.emailPlaceholder,
      service: ui.selectService,
      message: ui.messagePlaceholder,
    },
    services: site.services.map((service) => service.title),
    success: site.contact.form.success,
    sending: site.contact.form.sending,
    error: site.contact.form.error,
    fallback: site.contact.form.fallback,
  };
  return (
    <>
      <Script src="/microfrontends/contact.js" strategy="afterInteractive" />
      {createElement("btz-contact", {
        config: JSON.stringify(config),
        className: "contact-widget",
      })}
    </>
  );
}
