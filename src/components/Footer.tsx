const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-icons-round text-primary text-2xl">precision_manufacturing</span>
              <span className="font-bold text-xl tracking-tight text-white">
                LABS<span className="text-primary">.</span>WORKS
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              High-end industrial and architectural metalwork. Precision engineered, expertly crafted.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold uppercase text-sm mb-6">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Careers', 'News'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold uppercase text-sm mb-6">Services</h4>
            <ul className="space-y-3">
              {['Fabrication', 'Design', 'Consultation'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-bold uppercase text-sm mb-6">Connect</h4>
            <div className="flex space-x-4">
              {['IN', 'IG', 'TW'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-surface-dark flex items-center justify-center text-gray-400 hover:bg-primary hover:text-black transition-all"
                >
                  <span className="text-xs font-bold">{social}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-xs mb-4 md:mb-0">© 2023 Labs Metal Works. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-400 text-xs">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
