"use client";

import { useState, FormEvent } from "react";
import { Mail, MessageCircle, Clock, CheckCircle2 } from "lucide-react";
import { STORE_INFO } from "../data/storeData";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello KUYENI support, I have a question about delivery.",
  )}`;

  return (
    <section
      id="contact"
      className="py-16 px-4 sm:px-6 lg:px-8 bg-bg-secondary border-t border-border"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
              Contact KUYENI Support
            </h2>
            <p className="mt-3 text-text-secondary text-base leading-relaxed">
              Need help confirming delivery timelines to your state, bulk
              pricing, or product specifications? Reach out directly.
            </p>

            <div className="mt-8 space-y-4">
              <div className="p-4 rounded-xl bg-surface border border-border flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-text-primary">
                    Email Desk
                  </p>
                  <a
                    href={`mailto:${STORE_INFO.email}`}
                    className="text-sm text-text-secondary hover:text-accent"
                  >
                    {STORE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-surface border border-border flex items-start gap-3.5">
                <MessageCircle className="w-5 h-5 text-whatsapp shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-text-primary">
                    WhatsApp Order Line
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-text-secondary hover:text-whatsapp"
                  >
                    {STORE_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-surface border border-border flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-text-primary">
                    Dispatch & Call Hours
                  </p>
                  <p className="text-sm text-text-secondary">
                    Monday to Saturday, 8:00 AM to 7:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-[var(--radius-md)] bg-surface border border-border">
            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-whatsapp mx-auto" />
                <h3 className="text-xl font-bold text-text-primary">
                  Message Received
                </h3>
                <p className="text-sm text-text-secondary max-w-md mx-auto">
                  Thank you, {name}. Our support team will call or message{" "}
                  {phone} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setName("");
                    setPhone("");
                    setMessage("");
                    setSubmitted(false);
                  }}
                  className="mt-4 px-5 py-2.5 rounded-xl bg-bg-secondary text-sm font-semibold text-text-primary hover:bg-border transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-text-primary">
                  Send a Direct Message
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-text-secondary mb-1.5"
                    >
                      Your Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Chinedu Okafor"
                      className="w-full px-4 py-3 rounded-xl bg-bg-primary border border-border text-sm text-text-primary focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-text-secondary mb-1.5"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0803 000 0000"
                      className="w-full px-4 py-3 rounded-xl bg-bg-primary border border-border text-sm text-text-primary focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-text-secondary mb-1.5"
                  >
                    How can we help you?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about a product, delivery location, or bulk order..."
                    className="w-full px-4 py-3 rounded-xl bg-bg-primary border border-border text-sm text-text-primary focus:outline-none focus:border-accent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
