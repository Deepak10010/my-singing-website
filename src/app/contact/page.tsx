import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { getSiteMetadata } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Deepak Doddera for bookings, collaborations, press inquiries, or class registration.",
};

export default function ContactPage() {
  const site = getSiteMetadata();

  return (
    <section className="py-24">
      <Container className="max-w-4xl">
        <SectionHeading
          title="Get in Touch"
          subtitle="For bookings, collaborations, or just to say hello"
        />

        <div className="grid gap-12 md:grid-cols-5">
          <div className="md:col-span-3">
            <ContactForm />
          </div>

          <div className="md:col-span-2">
            <div className="rounded-xl bg-surface-800 p-6">
              <h3 className="mb-4 font-display text-lg font-semibold text-cream-50">
                Other Ways to Connect
              </h3>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-gold-400">Email</h4>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-sm text-cream-200 hover:text-gold-400 transition-colors"
                  >
                    {site.email}
                  </a>
                </div>

                <div>
                  <h4 className="mb-2 text-sm font-medium text-gold-400">
                    Social Media
                  </h4>
                  <div className="space-y-2">
                    {Object.entries(site.social).map(
                      ([platform, url]) =>
                        url && (
                          <a
                            key={platform}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm capitalize text-cream-200 transition-colors hover:text-gold-400"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                            {platform}
                          </a>
                        )
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gold-400">
                    Response Time
                  </h4>
                  <p className="text-sm text-cream-200">
                    I typically respond within 24-48 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
