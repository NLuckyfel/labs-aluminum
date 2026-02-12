const services = [
  {
    icon: 'architecture',
    title: 'Custom Fabrication',
    description: 'Bespoke metal solutions tailored to complex architectural requirements and unique design visions.',
  },
  {
    icon: 'foundation',
    title: 'Structural Steel',
    description: 'Heavy-duty structural components fabricated with precision for commercial and industrial buildings.',
  },
  {
    icon: 'precision_manufacturing',
    title: 'CNC Machining',
    description: 'High-precision parts manufacturing using state-of-the-art CNC technology for exact specifications.',
  },
  {
    icon: 'handyman',
    title: 'Installation',
    description: 'Professional on-site installation ensuring structural integrity and perfect finish for every project.',
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-background-dark relative">
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(242,208,13,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(242,208,13,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-primary text-sm font-bold tracking-widest uppercase mb-2">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">Engineered for Strength</h3>
          </div>
          <p className="text-gray-400 max-w-md text-right md:text-left">
            From custom fabrication to structural steel, our craftsmen combine traditional techniques with modern technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group relative bg-white rounded-lg p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(242,208,13,0.3)]">
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:bg-primary group-hover:scale-110"></div>
              <div className="w-14 h-14 bg-background-dark rounded-lg flex items-center justify-center mb-6 shadow-lg group-hover:bg-primary transition-colors duration-300">
                <span className="material-icons-round text-primary text-3xl group-hover:text-background-dark">{service.icon}</span>
              </div>
              <h4 className="text-xl font-bold text-background-dark mb-3">{service.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{service.description}</p>
              <a href="#" className="inline-flex items-center text-background-dark font-bold text-sm uppercase tracking-wide group-hover:text-primary transition-colors">
                Learn More <span className="material-icons-round text-sm ml-1">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
