const About = () => {
  return (
    <section className="py-24 bg-background-dark relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-white/5 skew-x-12 transform origin-top translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary rounded-tl-xl"></div>
              <img
                alt="Metal workshop team discussing blueprints"
                className="rounded-lg shadow-2xl relative z-10 w-full grayscale hover:grayscale-0 transition-all duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTt1-xKo1DErXZQENiDUlAVojzPr-pdIQmfOVIr_mUKvsDOxh1hayfGnO0xRccvqW_YCHn89V4g_RmNwVraFJ2r4-Og1KVvLuCq5QkCRjQCYbF8uDLEOMJUJ8aMYAyZ4_5B7QarYi3CkKQaK9U_56KdBAkvaWpYa6uCF68I-8TAUFj95UmlF-yFapth81FWfF6co2FfqQMJZI57vxthIZLUhXtOeoyBHLFr0D043VBuy6NFLcr7sp79_BcN7bHROtE0oXJWOqX6n4"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-primary rounded-br-xl"></div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">About Labs Metal</span>
            <h2 className="text-4xl font-bold text-white mb-6">Forging Relationships Built on <span className="text-primary">Trust &amp; Quality</span></h2>
            <p className="text-gray-400 mb-6 text-lg leading-relaxed">
              Since our inception, Labs Metal Works has been dedicated to pushing the boundaries of what is possible with metal. We are not just fabricators; we are partners in your architectural journey.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Our facility is equipped with cutting-edge machinery, but our true strength lies in our team of master craftsmen who bring decades of experience to every weld, cut, and polish.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">15+</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Years Experience</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white mb-1">500+</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Projects Completed</p>
              </div>
            </div>
            <a href="#" className="text-white hover:text-primary font-bold border-b-2 border-primary pb-1 inline-flex items-center gap-2 transition-colors">
              Read Our Story <span className="material-icons-round text-sm">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
