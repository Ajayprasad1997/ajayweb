import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";
export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() {
  return (
    <>
      <section className="bg-[#0c1424] py-20 text-white">
        <div className="container-shell">
          <span className="eyebrow !text-blue-300">LETS CONNECT</span>
          <h1 className="mt-5 text-5xl font-black">
            Get in <span className="gradient-text">touch.</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-slate-300">
            Have a project in mind or need help with your website? Share your
            ideas and lets discuss how I can help.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <SectionHeading
              eyebrow="Contact Details"
              title="Lets start a conversation"
              description="Reach out with your project details. I will get back to you as soon as possible."
            />
            <div className="space-y-4">
              <div className="soft-card flex items-center gap-4 p-5">
                <span className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Mail />
                </span>
                <div>
                  <p className="text-xs text-slate-400">Email</p>
                  <p className="mt-1 font-bold">{site.email}</p>
                </div>
              </div>
              <div className="soft-card flex items-center gap-4 p-5">
                <span className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <MapPin />
                </span>
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="mt-1 font-bold">{site.location}</p>
                </div>
              </div>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="soft-card flex items-center gap-4 p-5"
              >
                <span className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                  <MessageCircle />
                </span>
                <div>
                  <p className="text-xs text-slate-400">WhatsApp</p>
                  <p className="mt-1 font-bold">Chat with me</p>
                </div>
              </a>
            </div>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
