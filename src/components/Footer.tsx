const Footer = () => {
  return (
    <footer className="bg-[#1a180c] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary flex items-center justify-center rounded">
                <span className="material-icons-round text-background-dark text-lg">construction</span>
              </div>
              <span className="font-bold text-xl text-white tracking-wide">Labs Metal</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Premier architectural metalworks delivering precision, durability, and aesthetic excellence for industrial and commercial projects.
            </p>
            <div className="flex gap-4">
              {['in', 'fb', 'ig'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-background-dark transition-all"
                >
                  <span className="text-sm font-bold">{social}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Our Services', 'Featured Projects', 'About Us', 'Careers'].map((link) => (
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
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              {['CNC Machining', 'Structural Steel', 'Custom Fabrication', 'Welding Services', 'On-site Installation'].map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-500 hover:text-primary transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-500 text-sm">
                <span className="material-icons-round text-primary text-base mt-0.5">location_on</span>
                <span>123 Industrial Ave, Sector 9<br />Metal City, MC 90210</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <span className="material-icons-round text-primary text-base">phone</span>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500 text-sm">
                <span className="material-icons-round text-primary text-base">email</span>
                <span>hello@labsmetal.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">© 2023 Labs Metal Works. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-600 hover:text-white text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-white text-xs transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Bottom Gold Line */}
      <div className="h-1 w-full bg-primary mt-8"></div>
    </footer>
  );
};

export default Footer;
