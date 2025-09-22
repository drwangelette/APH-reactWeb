import React, { useState, useEffect } from "react";
import { 
  Mail, 
  Globe,
  Home as HomeIcon,
  WifiOff,
  Menu as MenuIcon,
  X as XIcon,
  ChevronRight
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import SectionOverlay from "./components/SectionOverlay";

const NavItem = ({ icon: Icon, label, onClick, isActive = false }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center space-y-1 transition-colors duration-200 flex-1 h-full ${
      isActive ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
    }`}
  >
    <Icon className="w-6 h-6" />
    <span className="text-xs font-medium">{label}</span>
  </button>
);

const MenuItem = ({ label, onClick, url }) => (
  <button 
    onClick={() => onClick({ label, url })} 
    className="flex items-center justify-between w-full text-left px-2 py-1 mb-2 hover:bg-gray-100 transition-colors rounded-lg mx-2 border-0"
  >
    <span className="font-bold text-gray-800 text-base">{label}</span>
    <ChevronRight className="w-5 h-5 text-gray-400" />
  </button>
);

export default function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState(null);
  const iframeRef = React.useRef(null);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleReload = () => {
    if (iframeRef.current) {
      iframeRef.current.src = iframeRef.current.src;
    }
  };

  const handleEmailNow = () => {
    window.location.href = 'mailto:admin@theaphfoundation.org';
  };

  const handleMenuItemClick = (section) => {
    setSelectedSection(section);
    setIsMenuOpen(false);
  };

  const handleVisitSection = (url) => {
    window.open(url, '_blank');
    setSelectedSection(null);
  };

  const handleCloseOverlay = () => {
    setSelectedSection(null);
  };

  const handleMenuClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsMenuOpen(true);
  };

  const handleWebsiteClick = () => {
    setSelectedSection({ label: 'Website', url: 'https://theaphfoundation.org' });
  };
  
  const menuItems = [
  
    { label: "AAHS", url: "https://theaphfoundation.org/aahs/" }, // Removed invalid JSX label, keeping only the valid string label
   
    { label: "Library", url: "https://theaphfoundation.org/library/" },
   
    { label: "Journal", url: "https://theaphfoundation.org/journal/" },
   
    { label: "Conference", url: "https://theaphfoundation.org/conference/" },
   
    { label: "Residency", url: "https://theaphfoundation.org/residency/" },
   
    { label: "Courses", url: "https://theaphfoundation.org/courses/" },
  
    { label: "Internships", url: "https://theaphfoundation.org/internships/" },
   
    { label: "Grants", url: "https://theaphfoundation.org/grants/" },
    
    { label: "Donate", url: "https://theaphfoundation.org/donations/" },
  
    { label: "Member?", url: "https://theaphfoundation.org/membership/" },
  
    { label: "Announce", url: "https://theaphfoundation.org/announcements/" }, 
   
    { label: "Staff", url: "https://theaphfoundation.org/staff/" },
   
    { label: "Store", url: "https://theaphfoundation.org/store/" },
  
    { label: "List", url: "https://theaphfoundation.org/list" },
  

  ];

  return (
    <div className="h-screen w-screen bg-gray-100 flex flex-col antialiased overflow-hidden">
      <main className="flex-grow relative bg-white min-h-0 z-0">
        {isOnline ? (
          <iframe
            ref_={iframeRef}
            src="https://theaphfoundation.org"
            className="w-full h-full border-0"
            title="APH Foundation Website"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center px-4 bg-gray-50">
            <div className="w-8 h-8 bg-gray-200 rounded-2xl flex items-center justify-center mb-6">
              <WifiOff className="w-8 h-8 text-gray-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">You're Offline</h2>
            <p className="text-gray-600 max-w-sm">
              An internet connection is required to view the APH Foundation website. Please check your connection.
            </p>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <footer className="h-20 w-full bg-white/80 backdrop-blur-lg border-t border-gray-200/80 shadow-[0_-2px_10px_rgba(0,0,0,0.03)] z-10">
        <nav className="flex items-center justify-around h-full px-2">
          <NavItem icon={HomeIcon} label="Home" onClick={handleReload} isActive={true} />
          <NavItem icon={Mail} label="Email Us" onClick={handleEmailNow} />
          <NavItem icon={Globe} label="Website" onClick={handleWebsiteClick} />
          <NavItem icon={MenuIcon} label="Menu" onClick={handleMenuClick} />
        </nav>
      </footer>

      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 z-30"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute top-0 left-0 h-[calc(100%)] w-1/4 bg-gray-50 flex flex-col shadow-2xl z-40"
            >
              <div className="flex items-center justify-between p-4">
                <h2 className="!text-xl font-bold text-gray-800">Menu</h2>
                <button 
                  onClick={() => setIsMenuOpen(false)} 
                  className="p-124 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <XIcon className="w-6 h-6 text-gray-600" />
                </button>
              </div>

    <div className="flex-grow overflow-y-auto pt-2 hide-scrollbar">
                {menuItems.map((item, index) => (
                  <MenuItem key={index} {...item} onClick={handleMenuItemClick} />
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Section Overlay */}
      <AnimatePresence>
        {selectedSection && (
          <SectionOverlay 
            section={selectedSection}
            onClose={handleCloseOverlay}
            onVisit={handleVisitSection}
          />
        )}
      </AnimatePresence>
    </div>
  );
}