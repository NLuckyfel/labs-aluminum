const About = () => {
  return (
    <section className="py-24 bg-surface-dark relative" id="about">
      {/* Decorative Background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(#f2d00d 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 uppercase">
              The intersection of <br />
              <span className="text-primary border-b-2 border-primary">Science &amp; Craft</span>
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              At Labs Metal Works, we don't just fabricate; we engineer solutions. Our facility is equipped with state-of-the-art CNC machinery and staffed by master welders who treat every joint as a work of art.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              From complex architectural facades to custom interior fixtures, we specialize in aluminum and steel fabrication that pushes the boundaries of what's possible in metalwork.
            </p>
            <div className="grid grid-cols-2 gap-8 mt-8">
              <div>
                <div className="text-4xl font-bold text-white mb-1">15+</div>
                <div className="text-sm text-primary uppercase tracking-wider">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-1">500+</div>
                <div className="text-sm text-primary uppercase tracking-wider">Projects Completed</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary/50 rounded-tl-3xl"></div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary/50 rounded-br-3xl"></div>
            <img
              alt="Close up of aluminum metal structure details"
              className="w-full h-auto rounded-lg shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwkoaPFrQV5D1p4rdDLDzIswr1An341UbdDGzcyxC7dwKYi6qwxcNlVzV7E-JOevTm1-y5PGzcKz0-mcbj83mdZd8PIyUaWuiMMogJc6-QaeO_93yPjtJLWChFpLEGR2FpCTszsUZ88I_ulTSBR2jgT7GDt8F2kCWocT1eH8dPMbJWRhEhCbQxLhHVDtLmlLmkritk272ZYeLjyhV1dGT9yV6_PoWmu7dyor56c_68u-UczwvLvlVw6KXd4L3ln2SrXiNPCuUwTAA"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
