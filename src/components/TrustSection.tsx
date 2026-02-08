// TrustSection.tsx
import { ShieldCheck, LogOut, CreditCard } from "lucide-react";

export default function TrustSection() {
  return (
    <section className="py-16 md:py-24 px-6 bg-gray-50 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Trusted by freelancers
      </h2>
      <p className="text-lg text-gray-600 mb-12">
        1,200 freelancers · 8,000+ messages handled
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-16 h-16 rounded-full bg-gray-200 mx-auto mb-4" />{" "}
          {/* avatar placeholder */}
          <h3 className="font-semibold mb-2">Emma Rodriguez</h3>
          <p className="text-sm text-gray-500 mb-4">Brand Designer</p>
          <p className="text-gray-700 italic text-sm">
            "I used to forget client messages all the time. Now I reply to
            everyone within hours. Game changer."
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-16 h-16 rounded-full bg-gray-200 mx-auto mb-4" />
          <h3 className="font-semibold mb-2">David Kim</h3>
          <p className="text-sm text-gray-500 mb-4">Web Developer</p>
          <p className="text-gray-700 italic text-sm">
            "No more WhatsApp anxiety. I check once in the morning and once at
            lunch. So much calmer."
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-16 h-16 rounded-full bg-gray-200 mx-auto mb-4" />
          <h3 className="font-semibold mb-2">Priya Patel</h3>
          <p className="text-sm text-gray-500 mb-4">Marketing Consultant</p>
          <p className="text-gray-700 italic text-sm">
            "My clients love how responsive I am now. I literally set this up in
            2 minutes."
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-center gap-10 md:gap-16">
        <div className="flex flex-col items-center">
          <ShieldCheck className="w-10 h-10 text-green-600 mb-3" />
          <h4 className="font-semibold">Secure connection</h4>
          <p className="text-sm text-gray-600 max-w-xs">
            Bank-level encryption for all your messages
          </p>
        </div>

        <div className="flex flex-col items-center">
          <LogOut className="w-10 h-10 text-blue-600 mb-3" />
          <h4 className="font-semibold">Disconnect anytime</h4>
          <p className="text-sm text-gray-600 max-w-xs">
            Remove access with one click, no questions asked
          </p>
        </div>

        <div className="flex flex-col items-center">
          <CreditCard className="w-10 h-10 text-purple-600 mb-3" />
          <h4 className="font-semibold">No credit card required</h4>
          <p className="text-sm text-gray-600 max-w-xs">
            Try free for 7 days, no payment info needed
          </p>
        </div>
      </div>
    </section>
  );
}
