import { Container } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { sectionTitle } from "./styles";

/** Shows whichever details are filled in under `contact` in src/config/site.ts. */
export function Contact() {
  const { phone, whatsapp, email, address } = siteConfig.contact;
  const links = [
    phone && { label: "Call", text: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    whatsapp && {
      label: "WhatsApp",
      text: whatsapp,
      href: `https://wa.me/${whatsapp.replace(/\D/g, "")}`,
    },
    email && { label: "Email", text: email, href: `mailto:${email}` },
  ].filter((link) => !!link);

  return (
    <div className="bg-accent text-accent-foreground">
      <Container className="py-16 sm:py-20 lg:py-28">
        <h2 className={sectionTitle}>What should we make for your home?</h2>
        {links.length > 0 || address ? (
          <dl className="mt-8 grid gap-6 text-lg sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {links.map(({ label, text, href }) => (
              <div key={label}>
                <dt className="text-sand text-base">{label}</dt>
                <dd>
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center break-all hover:underline"
                  >
                    {text}
                  </a>
                </dd>
              </div>
            ))}
            {address && (
              <div>
                <dt className="text-sand text-base">Visit</dt>
                <dd className="mt-2 whitespace-pre-line">{address}</dd>
              </div>
            )}
          </dl>
        ) : (
          <p className="mt-6 max-w-xl text-lg">Our contact details are coming soon.</p>
        )}
      </Container>
    </div>
  );
}
