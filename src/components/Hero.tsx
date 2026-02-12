const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Industrial welding sparks flying in dark factory"
          className="w-full h-full object-cover opacity-40"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSBfH-3RJpCP2Psbsu3UjqGn21rMjHKoJW1JSwZyGS5ePAEVWPPzBtN1KhzzjZArOw7K1-Aot_-vSGRoZ8hPiWlMwMDd06iujQZgRa6TAz9sKph5xpCpNPMNeOz4KVy3zFv0Mr4fij3-8WdF9-TY5zVNtGX_M7mn1S6erKAbGCjifUYrLgn2Iy4RgtZe9RFBYVrU7yl2o1eTtcK5uh3hHGIZDlDEElUvPWlTaNaa79wiLi6yj-sZfNnW314V0A9eax8v5d-zvxW40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/90 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Architectural Metal Fabrication
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            PRECISION <br />
            <span className="text-stroke-primary">ENGINEERING.</span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
            We combine advanced industrial technology with artisanal craftsmanship to deliver high-end aluminum and metal structures for architectural projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="bg-primary hover:bg-yellow-400 text-black px-8 py-4 rounded font-bold uppercase tracking-wide transition-all flex items-center justify-center gap-2 group">
              Start Your Project
              <span className="material-icons-round text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </a>
            <a href="#portfolio" className="border border-gray-600 hover:border-white hover:text-white text-gray-300 px-8 py-4 rounded font-medium uppercase tracking-wide transition-all flex items-center justify-center">
              View Portfolio
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
