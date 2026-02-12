const projects = [
  {
    title: 'Apex Tower Facade',
    category: 'Commercial',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwSL_qegtmGfCZjEvthVHHaoCJ_cRmkl8BMxU0QHKqyzil5oyGDaTnCTKnDOpDmGnyHchDiQVz0xp9cYNta8WvemjDTyqbcr6Jr2GuK4CtWkurV-5DHsvAKR8K6qpNZaQfPgVr_xhWNjJ2MnlcELSjaUeyCtWRpE_FMS_J2W9NvpswUr4BY8eFb8MsXhMOu1Gozb2V6kigV9wxZysYFr83-ZtI6xVzjtEMzVEvzalCcTf7JUQ31GczU_WPxo_Y1KPOsMpq7XsVuz0',
    description: 'Custom perforated aluminum panels with weather-resistant coating.',
  },
  {
    title: 'The Vault Ceiling',
    category: 'Interior',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfrt_S75uR94ZvmxhyTNnLhSnOUN6stnhPyO89VzjN68UQTGbKaNZC5W5ALpufIBXycazphHz8NPiDu4JW_4IMhLqCXQFFn-EypqUnM-coklZPni-SYmSfhEiBQJyY1aklf7TYNKNITYywRwtGs-SN_1pXgTGEmirxYZ8-Su1Z0knFD9AizUKPSbIoTzWyXKh3gTGU8kWI6P2rrU7HQCr6mNbUGq-85h9DEwl4gcPjp6o8SoQriCNSgpe5haROTOa5ju041hhT1aw',
    description: 'Suspended steel grid system with integrated lighting.',
  },
  {
    title: 'River Walk Bridge',
    category: 'Infrastructure',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQr6sSQ7tiZj7xqavU2qjEavChecFSaHbtsY9WcBiC8fTCIg_gPsbUC1_rXI4ucRJuzRno8KpwiJ-wzs_Y93Jw5Bm5H2y5AjbNDlgm7HhT0GAvgp1K9mvx8VWyn2XH9w_dpmMJJgNMheTpiAbY7_QzcOEUbp_spoe7mcoO1TjUn5RnJMBeXq3Kbw1i9nfU9RWFF13P2q0KqA6K0xLFFwf4B1MKfoPWkcSwMGq5R9E1qh_9dNGjb7duMI23bB2TvAMxz5mG9C7KDgc',
    description: 'Structural steel fabrication for pedestrian walkway.',
  },
];

const FeaturedProjects = () => {
  return (
    <section className="py-24 bg-surface-dark" id="portfolio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white uppercase mb-2">Selected Works</h2>
            <div className="w-20 h-1 bg-primary"></div>
          </div>
          <a
            href="#"
            className="hidden md:flex items-center gap-2 text-primary hover:text-white transition-colors text-sm font-bold uppercase tracking-wide mt-4 md:mt-0"
          >
            View Full Portfolio <span className="material-icons-round text-sm">arrow_forward</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg aspect-[4/5] cursor-pointer"
            >
              <img
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                src={project.img}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-60 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <div className="text-primary text-xs font-bold uppercase tracking-widest mb-1">{project.category}</div>
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                <p className="text-gray-300 text-sm mt-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors text-sm font-bold uppercase tracking-wide"
          >
            View Full Portfolio <span className="material-icons-round text-sm">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
