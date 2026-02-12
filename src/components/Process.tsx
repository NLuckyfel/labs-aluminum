const steps = [
  {
    icon: 'handshake',
    title: '01. Consultation',
    description: 'We begin by understanding your vision, constraints, and requirements to establish a solid foundation.',
  },
  {
    icon: 'architecture',
    title: '02. Design',
    description: 'Our engineers create detailed CAD models and blueprints, ensuring structural integrity and aesthetics.',
  },
  {
    icon: 'precision_manufacturing',
    title: '03. Fabrication',
    description: 'Using CNC machining and expert welding, we bring the digital designs to physical reality in our lab.',
  },
  {
    icon: 'construction',
    title: '04. Installation',
    description: 'Our field team ensures precision installation on-site, completing the project to perfection.',
  },
];

const Process = () => {
  return (
    <section className="py-24 bg-background-dark relative border-y border-white/5" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-bold uppercase tracking-widest mb-2 block">Workflow</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-white uppercase">Our Process</h2>
          <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl bg-surface-dark border border-white/5 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-14 h-14 mb-6 rounded-full border-2 border-primary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                <span className="material-icons-round">{step.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 uppercase">{step.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
