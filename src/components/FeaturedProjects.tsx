const projects = [
  {
    title: 'The Helix Staircase',
    category: 'Residential',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAq4VvHsOdfHADajk5fU3GJjB1Qw4MSNU13AnyyuWmpqLDw5-V7ZXPYnzswABcLxZv3dXq994tHlV-vRwedELaQleDPec-9AT9VlYaXQNZHp-I7Mw3wQSCS7StaxKqbKxw09IUermlzN7y-YbX7dQY63MjHaePV8TI_hxkI4yj2bD6gKiJyH2o313mcJkKittvCluNUtHq1HKPOyNX08uqr_JDVRT9dZnZBNRCpQP7Umc8ZQ9nZX0jQuYgh-VxClXTCnR1sx6nyhB0',
    className: 'lg:col-span-2 row-span-2',
    isLarge: true,
  },
  {
    title: 'Skyline Framework',
    category: 'Commercial',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBironEDlYccY2F8Bro6XknnrvXt2LUDlw3dChuuvRoGLA4NwaiMmSjMis-5ZMvJ6sCmCxk8MI6wHPhGLMFUlLKWLDw177hn0R5VL3qDNQDfw9Hy9-BgOxWq5PvFAUgtf_3nwIbOh1dwWPEqT1JIgW8uXZOIwEi6a58yqsK4wqQGiDAVDndkstQpsKYtlsgpMG1_aLFbElGpeOZzxTZJj9oFo-Tw7vusbJWH4IANa6PwyYSGgS5SsCGOmoULqO4m6KFgUSX2DLGscA',
    className: '',
  },
  {
    title: 'Precision Joints',
    category: 'Detailing',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZN7Jjv_-HfDAmE1RZ98IUOwva2ZPFPm_9nZBsfYHUDzr9JNbXB3K_0bChoJerLAmhqffc8ZScSGxBGYQhESPuH27h37DtMmKqJsxGTpIp3fz-IncIkBgqzKGA1V-bU_HtNtPv0B4miVskC4BDpu5YeNxsDgQ6GptcjfUvU6XrfZjcdrF19JQb-w76igCYSljcyhea_9lfPW1DAi8J8EFItzzud0zXHahemDHMngt7OnVtrnzxncZ-nDbMQiz5vqdOsgGfh3_HT7g',
    className: '',
  },
  {
    title: 'Metro Facade System',
    category: 'Architectural',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYC8fvzBKjFB3IWOzhTBNiSt9C7KoATozDrfQYA57VlNNXBNyLixz2Q10zGafklZA7BrIX_CqgH7GLxAMsqGWi4xCf1c49h-HtGiGM_WoLiGvxRjkQrRxKKgfde_dkHHTktq4YG9QUDcqUG7-i6zNjJWIO2J0-xNIiK8BY8cCYbSWdQLngKT2AtXgRkYWv9zWcTAn6mEp-b78IiiW4Mt3YDexPBttpQLPCd-a61JcosiprZ-0a9v1S0DoyvvLWKIM-4LcuMJL3vXI',
    className: 'lg:col-span-2',
  },
  {
    title: 'Automated Parts',
    category: 'Manufacturing',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBF-s8-pN-oUiIJZrsPHxiiWBXnpKLfou5_dHJa3yNoEhzNZhlMDS9waK5EzPHBV6YmJpRmiNAEDLKyLlX4ZbQ4349q7MzCFlbBwtbdTxURPaAE4AFVMU552TetmS9AZq2w9f64pRf6VBs42YZSfSp3o4lYECEk13eCtcDNuZC4RX1QqIULG-YfoiK1T9NuFZ510NaB37euOaTTfsRJ6qumoWSEth5010pzGVXwuE-IBZc7zDbD1I7O8OS39_FMSR-XQ-lgBuMA89Y',
    className: '',
  },
];

const FeaturedProjects = () => {
  return (
    <section className="py-24 bg-background-dark border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">Featured Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-lg cursor-pointer ${project.className}`}
            >
              <img
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src={project.img}
              />
              <div className={`absolute inset-0 bg-gradient-to-t from-black/90 ${project.isLarge ? 'via-black/20' : ''} to-transparent ${project.isLarge ? 'opacity-80' : 'opacity-0'} group-hover:opacity-100 transition-opacity`}></div>
              <div className={`absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ${!project.isLarge ? 'opacity-0 group-hover:opacity-100' : ''}`}>
                <span className="text-primary text-xs font-bold uppercase tracking-wider mb-2 block">{project.category}</span>
                <h3 className={`font-bold text-white ${project.isLarge ? 'text-3xl' : 'text-xl'}`}>{project.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-block px-8 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-background-dark transition-all duration-300 font-bold uppercase tracking-wide rounded"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
