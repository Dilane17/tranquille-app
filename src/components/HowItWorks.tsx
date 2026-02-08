// HowItWorks.tsx
import { Link2, Mail, CheckCircle } from "lucide-react";

export default function HowItWorks() {
  const steps: {
    number: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    icon: any;
    title: string;
    description: string;
  }[] = [
    {
      number: 1,
      icon: Link2,
      title: "Connect WhatsApp and Gmail",
      description: "Secure one-time setup in under 60 seconds",
    },
    {
      number: 2,
      icon: Mail,
      title: "All messages arrive in one inbox",
      description: "No more app switching or missed messages",
    },
    {
      number: 3,
      icon: CheckCircle,
      title: "Swipe to snooze or mark as done",
      description: "Handle messages when you're ready, stay organized",
    },
  ];

  return (
    <section className="py-16 md:py-24 px-6 bg-white text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">How it works</h2>

      <div className="max-w-5xl mx-auto">
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
          {/* Ligne de connexion (desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-purple-200 -translate-y-1/2 z-0" />

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative z-10 flex flex-col items-center max-w-xs"
              >
                <div className="w-10 h-10 md:w-16 md:h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl md:text-3xl font-bold mb-6 shadow-lg">
                  {step.number}
                </div>

                <div className="mb-4">
                  <Icon className="text-blue-600 w-12 h-12 md:w-16 md:h-16" />
                </div>

                <h3 className="text-xl md:text-xl! font-semibold mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
