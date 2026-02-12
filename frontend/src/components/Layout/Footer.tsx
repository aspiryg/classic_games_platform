// filepath: frontend/src/components/Layout/Footer.tsx
import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-800/50 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/25">
                A
              </div>
              <span className="text-white font-bold text-sm">Arcade Research Lab</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              A research platform studying decision-making, risk-taking, and
              behavioral patterns through classic arcade games. A collaboration
              between Queen's Economics Department and St. Lawrence College.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-300 font-semibold text-sm mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/games" className="block text-gray-500 hover:text-indigo-400 text-sm transition-colors">
                Games Library
              </Link>
              <Link to="/about" className="block text-gray-500 hover:text-indigo-400 text-sm transition-colors">
                About the Research
              </Link>
              <Link to="/about#privacy" className="block text-gray-500 hover:text-indigo-400 text-sm transition-colors">
                Privacy & Data Policy
              </Link>
            </div>
          </div>

          {/* Institutions */}
          <div>
            <h4 className="text-gray-300 font-semibold text-sm mb-4">Collaborators</h4>
            <div className="space-y-3">
              <div>
                <div className="text-gray-400 text-sm font-medium">Queen's University</div>
                <div className="text-gray-600 text-xs">Department of Economics</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm font-medium">St. Lawrence College</div>
                <div className="text-gray-600 text-xs">Computer Programming & Analysis</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm font-medium">Ahmad Spierij</div>
                <div className="text-gray-600 text-xs">Lead Developer & Researcher</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-gray-800/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} Arcade Research Lab. All gameplay data is collected anonymously for research purposes.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
            <span className="text-gray-600 text-xs">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
