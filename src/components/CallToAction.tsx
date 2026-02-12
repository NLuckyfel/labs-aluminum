const CallToAction = () => {
  return (
    <section className="py-24 bg-surface-dark relative overflow-hidden" id="contact">
      {/* Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 transform origin-top pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:flex lg:gap-16">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 uppercase">
              Ready to <br /> <span className="text-primary">Build?</span>
            </h2>
            <p className="text-gray-400 mb-8 text-lg">
              Send us your project details. Our team of engineers will review your requirements and provide a preliminary consultation within 24 hours.
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-background-dark p-3 rounded text-primary">
                  <span className="material-icons-round">location_on</span>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-sm">Location</h4>
                  <p className="text-gray-400 text-sm mt-1">
                    1024 Industrial Pkwy, Sector 7<br />
                    Metropolis, NY 10012
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-background-dark p-3 rounded text-primary">
                  <span className="material-icons-round">email</span>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-sm">Email</h4>
                  <p className="text-gray-400 text-sm mt-1">projects@labsmetal.works</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2">
            <form className="bg-background-dark p-8 rounded-xl border border-white/5 shadow-2xl" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-xs uppercase font-bold text-gray-500 mb-2" htmlFor="firstName">
                    First Name
                  </label>
                  <input
                    className="w-full bg-surface-dark border border-gray-700 rounded p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    id="firstName"
                    placeholder="John"
                    type="text"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-bold text-gray-500 mb-2" htmlFor="lastName">
                    Last Name
                  </label>
                  <input
                    className="w-full bg-surface-dark border border-gray-700 rounded p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    id="lastName"
                    placeholder="Doe"
                    type="text"
                  />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-xs uppercase font-bold text-gray-500 mb-2" htmlFor="email">
                  Email Address
                </label>
                <input
                  className="w-full bg-surface-dark border border-gray-700 rounded p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  id="email"
                  placeholder="john@company.com"
                  type="email"
                />
              </div>
              <div className="mb-6">
                <label className="block text-xs uppercase font-bold text-gray-500 mb-2" htmlFor="service">
                  Interested Service
                </label>
                <select
                  className="w-full bg-surface-dark border border-gray-700 rounded p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  id="service"
                >
                  <option>Architectural Fabrication</option>
                  <option>CNC Machining</option>
                  <option>Custom Welding</option>
                  <option>Installation Services</option>
                </select>
              </div>
              <div className="mb-8">
                <label className="block text-xs uppercase font-bold text-gray-500 mb-2" htmlFor="message">
                  Project Details
                </label>
                <textarea
                  className="w-full bg-surface-dark border border-gray-700 rounded p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  id="message"
                  placeholder="Tell us about your project specs..."
                  rows={4}
                ></textarea>
              </div>
              <button
                className="w-full bg-primary hover:bg-yellow-400 text-black font-bold uppercase tracking-wide py-4 rounded transition-all transform hover:-translate-y-1 cursor-pointer"
                type="submit"
              >
                Request Quote
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
