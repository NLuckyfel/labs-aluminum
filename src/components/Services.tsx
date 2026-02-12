const services = [
  {
    title: 'CNC Machining',
    icon: 'settings',
    description: 'Precision cutting and shaping of aluminum and steel components with micron-level tolerances.',
    features: ['5-Axis Milling', 'Laser Cutting'],
  },
  {
    title: 'Custom Welding',
    icon: 'whatshot',
    description: 'Certified TIG and MIG welding for structural and aesthetic applications.',
    features: ['Aluminum TIG', 'Stainless Steel'],
  },
  {
    title: 'Finishing',
    icon: 'brush',
    description: 'Premium surface treatments including anodizing, powder coating, and polishing.',
    features: ['Powder Coating', 'Anodizing'],
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-background-dark" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-white uppercase">Our Expertise</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-surface-dark border border-white/5 p-8 rounded-lg hover:bg-white/5 transition-colors group"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{service.title}</h3>
                <span className="material-icons-round text-gray-600 group-hover:text-primary">{service.icon}</span>
              </div>
              <p className="text-gray-400 text-sm mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-xs text-gray-500">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span> {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
