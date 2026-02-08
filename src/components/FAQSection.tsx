// FAQSection.tsx
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How does the 7-day trial work?",
      answer:
        "Sign up with your email, connect your accounts, and use all features for 7 full days. No credit card required. After 7 days, you choose to continue or stop — no charge ever occurs without your explicit upgrade.",
    },
    {
      question: "Which platforms do you support?",
      answer:
        "WhatsApp (personal & business) and Gmail. Slack and other channels coming soon.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Yes — bank-level encryption (AES-256), OAuth secure connections, no message storage on our servers beyond what's needed for real-time sync. You can revoke access anytime with one click.",
    },
    {
      question: "Can I use this on mobile?",
      answer:
        "Yes. The app is a Progressive Web App (PWA) — installable on iOS/Android, works offline for viewing, and feels native with swipe gestures and push notifications.",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-6 bg-white text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">
        Frequently asked questions
      </h2>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-xl overflow-hidden bg-white"
          >
            <button
              className="w-full px-6 py-5 text-left flex items-center justify-between font-medium text-lg hover:bg-gray-50 transition"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              {faq.question}
              <ChevronDown
                className={`w-6 h-6 transition-transform ${openIndex === index ? "rotate-180" : ""}`}
              />
            </button>

            {openIndex === index && (
              <div className="px-6 pb-5 text-gray-600 text-left border-t border-gray-200">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
