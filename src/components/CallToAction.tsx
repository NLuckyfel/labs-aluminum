const CallToAction = () => {
  return (
    <section className="py-20 bg-primary relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-background-dark mb-6">Ready to start your next project?</h2>
        <p className="text-background-dark/80 text-lg mb-8 max-w-2xl mx-auto font-medium">
          Let's discuss how we can bring your architectural vision to life with precision metalwork.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#" className="bg-background-dark text-white px-8 py-4 rounded hover:bg-white hover:text-background-dark transition-all duration-300 font-bold uppercase tracking-wide shadow-lg">
            Get a Free Quote
          </a>
          <a href="#" className="bg-white/20 border-2 border-background-dark text-background-dark px-8 py-4 rounded hover:bg-background-dark hover:text-white transition-all duration-300 font-bold uppercase tracking-wide">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
