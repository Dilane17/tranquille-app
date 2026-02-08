// HeroSection.tsx - Version minimaliste
export default function HeroSection() {
  return (
    <section className="px-6 py-20 text-center md:text-left">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="w-max">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 ">
              All your client messages
              <br />
              One place
              <br />
              Zero forgotten
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-xl">
              Manage WhatsApp and Gmail in a single inbox and reply to your
              first client in under 3 minutes.
            </p>
            <div>
              <button className="px-10 py-6 text-xl font-semibold text-white bg-green-600 rounded-xl hover:bg-green-700 shadow-xl">
                Essai gratuit 7 jours
              </button>
              <p className="mt-4 text-sm text-gray-600">
                Sans carte bancaire requise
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
            </div>
          </div>
          <div className="hidden md:block">
            {/* Votre illustration/image ici */}
          </div>
        </div>
      </div>
    </section>
  );
}
