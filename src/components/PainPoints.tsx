// PainPoints.tsx
import { MessageCircle, Clock, Mail } from "lucide-react";

export default function PainPoints() {
  return (
    <section className="py-16 md:py-24 px-6 bg-white text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Sound familiar?</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
        {/* 1 - Messages everywhere */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-pink-100 flex items-center justify-center mb-6">
            <MessageCircle className="w-10 h-10 text-pink-600" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Messages everywhere</h3>
          <p className="text-gray-600 max-w-xs">
            Jumping between WhatsApp, Gmail, Slack, and losing track
          </p>
        </div>

        {/* 2 - Clients waiting */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center mb-6">
            <Clock className="w-10 h-10 text-orange-600" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Clients waiting</h3>
          <p className="text-gray-600 max-w-xs">
            That urgent request you forgot about? Still waiting for your reply
          </p>
        </div>

        {/* 3 - Evenings interrupted */}
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center mb-6">
            <Mail className="w-10 h-10 text-yellow-600" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Evenings interrupted</h3>
          <p className="text-gray-600 max-w-xs">
            Constant checking your phone, never truly disconnecting
          </p>
        </div>
      </div>
    </section>
  );
}
