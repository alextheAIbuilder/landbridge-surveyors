export default function Footer() {
  return (
    <footer className="bg-[#0f1923] text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-[#F97316] rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="white" className="w-5 h-5" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="font-plex font-bold text-white text-lg">
                Land<span className="text-[#F97316]">Bridge</span>
              </span>
            </div>
            <p className="font-inter text-sm leading-relaxed text-gray-500">
              Professional land surveying services with 25+ years of precision and integrity.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-plex font-semibold text-white mb-4">Services</h4>
            <ul className="space-y-2 font-inter text-sm">
              {["Boundary Surveys", "Topographic Surveys", "ALTA/NSPS Surveys", "Construction Surveys", "Flood Certifications"].map(s => (
                <li key={s}><a href="#services" className="hover:text-[#F97316] transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-plex font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 font-inter text-sm">
              {["About Us", "Our Equipment", "Portfolio", "Certifications", "Careers"].map(s => (
                <li key={s}><a href="#" className="hover:text-[#F97316] transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-plex font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-3 font-inter text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#F97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+18005551234" className="hover:text-[#F97316] transition-colors">(800) 555-1234</a>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#F97316]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:quotes@landbridgesurveyors.com" className="hover:text-[#F97316] transition-colors">quotes@landbridgesurveyors.com</a>
              </div>
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 text-[#F97316] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span>1422 Survey Blvd, Suite 300<br/>Austin, TX 78701</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-sm text-gray-600">
            © {new Date().getFullYear()} LandBridge Surveyors LLC. All rights reserved.
          </p>
          <div className="flex gap-6 font-inter text-sm">
            <a href="#" className="hover:text-[#F97316] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#F97316] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#F97316] transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
