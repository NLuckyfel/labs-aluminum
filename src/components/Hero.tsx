const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Welder working with sparks flying in dark workshop"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4D-_CdnjrckS6IuBoFIeIjbe4o68Q0CRs6cPK3poglkWlpGqNPjHzyL22JmRyi2aM6MdG4rPc8ZTmknk5HRb-sNNj_VmEI-7IcdWYYPRVASeiVNuapLt8xdQ1PbvbqMpCUKDwsZGUc8QbEVsJyqq1g2odDGLPpsm2GIRFg4X5FiNHx5OFFKO4vao8DKQjq1dGRdBivJrg-fUkHJZ3-9hIAnLDzfrqczd_nf9KNi1wtLCUBNDnP6N-IJfDlQLKFcxbeVJhsGa3USY"
        />
        <div className="hero-overlay absolute inset-0"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center md:text-left">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-primary text-xs font-bold uppercase tracking-widest">Architectural Metal Specialists</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-8">
            Precision in <br />
            <span className="text-primary">Every Detail</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl font-light leading-relaxed">
            We forge vision into reality. Labs Aluminum and Metal Works delivers high-end industrial and architectural metal solutions for those who demand excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#" className="group relative px-8 py-4 bg-primary text-background-dark font-bold rounded overflow-hidden">
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">Explore Services</span>
              <div className="absolute inset-0 bg-background-dark transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out"></div>
            </a>
            <a href="#" className="px-8 py-4 border border-white/20 text-white font-medium rounded hover:bg-white/10 hover:border-white transition-all duration-300 backdrop-blur-sm flex items-center gap-2 justify-center">
              <span>View Gallery</span>
              <span className="material-icons-round text-sm">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce opacity-50">
        <span className="text-xs text-white uppercase tracking-widest mb-2">Scroll</span>
        <span className="material-icons-round text-primary">keyboard_arrow_down</span>
      </div>
    </section>
  );
};

export default Hero;
