// FooterCTA.tsx
export default function FooterCTA() {
  return (
    <section className="py-20 md:py-32 px-6 bg-white text-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
        Never forget a client message
        <br />
        again.
      </h2>

      <button className="px-12 py-7 text-2xl font-semibold text-white bg-green-600 rounded-xl hover:bg-green-700 shadow-2xl">
        Essai gratuit 7 jours
      </button>

      <p className="mt-6 text-lg text-gray-600">
        Sans carte bancaire · 2 min de setup · Annule quand tu veux
      </p>

      <div className="mt-8 max-w-md mx-auto md:mx-0">
        <form className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="ton@email.com"
            className="flex-1 px-5 py-4 rounded-xl border border-gray-300 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 text-lg"
            required
          />
          <button
            type="submit"
            className="px-8 py-4 text-lg font-semibold text-white bg-green-600 rounded-xl hover:bg-green-700 shadow-lg transition"
          >
            Essai gratuit 7 jours
          </button>
        </form>
        <p className="mt-3 text-sm text-gray-500 text-center sm:text-left">
          Sans carte bancaire
        </p>
      </div>

      <footer className="text-sm text-gray-500">
        <div className="mb-4">InboxFlow</div>
        <div className="flex justify-center gap-6 mb-4">
          <a href="#" className="hover:text-gray-800">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-gray-800">
            Terms of Service
          </a>
          <a href="#" className="hover:text-gray-800">
            Contact
          </a>
        </div>
        <div>© 2026 InboxFlow. All rights reserved.</div>
      </footer>
    </section>
  );
}
