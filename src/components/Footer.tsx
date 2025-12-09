import logo from "@/assets/footer-logo.png";
import { FacebookLogo, LinkedinLogo, TwitterLogo } from "@phosphor-icons/react";

export function Footer() {
  return (
    <footer className="bg-black text-white py-12 mt-20">
      <div className="container max-w-7xl mx-auto px-6">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* LOGO + DESCRIPTION */}
          <div className="space-y-4">
            <img 
              src={logo} 
              alt="Onorya Logo" 
              className="w-[120px] h-auto"
            />
            <p className="text-sm text-gray-300 leading-relaxed">
              ONORYA provides intelligent insights to help HR teams detect issues early
              and build healthier organizations.
            </p>

            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-accent transition"><FacebookLogo size={24} /></a>
              <a href="#" className="hover:text-accent transition"><TwitterLogo size={24} /></a>
              <a href="#" className="hover:text-accent transition"><LinkedinLogo size={24} /></a>
            </div>
          </div>

          {/* PRODUCT LINKS */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a className="hover:text-accent transition" href="#">Features</a></li>
              <li><a className="hover:text-accent transition" href="#">AI Insights</a></li>
              <li><a className="hover:text-accent transition" href="#">Employee Surveys</a></li>
              <li><a className="hover:text-accent transition" href="#">Pricing</a></li>
            </ul>
          </div>

          {/* COMPANY LINKS */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a className="hover:text-accent transition" href="#">About Us</a></li>
              <li><a className="hover:text-accent transition" href="#">Careers</a></li>
              <li><a className="hover:text-accent transition" href="#">Partners</a></li>
              <li><a className="hover:text-accent transition" href="#">Contact</a></li>
            </ul>
          </div>

          {/* LEGAL LINKS */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a className="hover:text-accent transition" href="#">Privacy Policy</a></li>
              <li><a className="hover:text-accent transition" href="#">Terms of Service</a></li>
              <li><a className="hover:text-accent transition" href="#">Security</a></li>
              <li><a className="hover:text-accent transition" href="#">Data Protection</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/20 mt-10 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} ONORYA. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
