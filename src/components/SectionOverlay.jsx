import React from "react";
import { motion } from "framer-motion";
import { X as XIcon, ExternalLink, BookOpen, Users, Calendar, GraduationCap, Award, Heart, Bell, Store, List, FileText, Microscope, DollarSign, UserCheck } from "lucide-react";


const sectionIcons = {
  "AAHS": BookOpen,
  "Library": BookOpen,
  "Journal": FileText,
  "Conference": Calendar,
  "Residency": GraduationCap,
  "Courses": GraduationCap,
  "Internships": Users,
  "Grants": Award,
  "Donate": Heart,
  "Membership": UserCheck,
  "Announcements": Bell,
  "Staff": Users,
  "Store": Store,
  "List": List
};

const sectionInfo = {
  "AAHS": {
    title: "Academy of Arts, Humanities & Sciences",
    description: "A distinguished academic institution fostering excellence in arts, humanities, and scientific research through innovative programs and scholarly pursuits.",
    highlights: ["Academic Programs", "Research Initiatives", "Faculty Excellence", "Student Resources"]
  },
  "Library": {
    title: "Digital Library & Archives",
    description: "Comprehensive collection of academic resources, research materials, and digital archives supporting scholarly work and educational endeavors.",
    highlights: ["Digital Collections", "Research Database", "Academic Resources", "Archive Access"]
  },
  "Journal": {
    title: "Academic Journal",
    description: "Peer-reviewed scholarly publications featuring cutting-edge research, academic papers, and thought leadership in various fields of study.",
    highlights: ["Peer Review Process", "Latest Publications", "Research Articles", "Editorial Board"]
  },
  "Conference": {
    title: "Annual Conference",
    description: "Premier academic gathering bringing together scholars, researchers, and practitioners to share knowledge and advance their fields.",
    highlights: ["Keynote Speakers", "Workshop Sessions", "Networking Events", "Registration Info"]
  },
  "Residency": {
    title: "Residency Programs",
    description: "Immersive programs providing scholars and researchers with dedicated time and resources to pursue advanced academic projects.",
    highlights: ["Application Process", "Program Structure", "Fellow Benefits", "Past Recipients"]
  },
  "Courses": {
    title: "Educational Courses",
    description: "Comprehensive educational offerings designed to advance knowledge and skills in specialized academic and professional areas.",
    highlights: ["Course Catalog", "Enrollment Info", "Prerequisites", "Certification Options"]
  },
  "Internships": {
    title: "Internship Opportunities",
    description: "Hands-on learning experiences connecting students and early-career professionals with meaningful research and professional development.",
    highlights: ["Available Positions", "Application Process", "Program Benefits", "Mentor Network"]
  },
  "Grants": {
    title: "Grant Programs",
    description: "Funding opportunities supporting innovative research, educational initiatives, and community impact projects across various disciplines.",
    highlights: ["Funding Categories", "Application Guidelines", "Deadline Calendar", "Past Recipients"]
  },
  "Donate": {
    title: "Support Our Mission",
    description: "Join our community of supporters in advancing education, research, and scholarly excellence through meaningful contributions.",
    highlights: ["Donation Options", "Impact Stories", "Recognition Programs", "Tax Benefits"]
  },
  "Membership": {
    title: "Foundation Membership",
    description: "Become part of our vibrant academic community and gain access to exclusive resources, events, and networking opportunities.",
    highlights: ["Membership Tiers", "Exclusive Benefits", "Community Access", "Annual Events"]
  },
  "Announcements": {
    title: "Latest News & Updates",
    description: "Stay informed about foundation activities, upcoming events, important deadlines, and community achievements.",
    highlights: ["Recent News", "Event Calendar", "Deadline Reminders", "Community Updates"]
  },
  "Staff": {
    title: "Our Team",
    description: "Meet the dedicated professionals who drive our mission forward through their expertise, passion, and commitment to excellence.",
    highlights: ["Leadership Team", "Faculty Directory", "Contact Information", "Departmental Structure"]
  },
  "Store": {
    title: "Foundation Store",
    description: "Official merchandise, publications, and educational materials supporting the foundation while showcasing your connection to our community.",
    highlights: ["Publications", "Merchandise", "Educational Materials", "Digital Downloads"]
  },
  "List": {
    title: "Directory & Listings",
    description: "Comprehensive directory of members, resources, and institutional connections within our academic community.",
    highlights: ["Member Directory", "Resource Lists", "Partner Institutions", "Contact Database"]
  }
};

export default function SectionOverlay({ section, onClose, onVisit }) {
  if (!section) return null;

  const info = sectionInfo[section.label];
  const IconComponent = sectionIcons[section.label];

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-slate-700 to-slate-600 text-white p-6 rounded-t-2xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            <XIcon className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-full">
              <IconComponent className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">{info.title}</h2>
              <p className="text-gray-300 text-sm mt-1">APH Foundation</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-gray-300 leading-relaxed mb-6">
            {info.description}
          </p>

          <div className="mb-6">
            <h3 className="font-semibold text-white mb-3">Key Features:</h3>
            <div className="space-y-2">
              {info.highlights.map((highlight, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-gray-300 text-sm">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
           <button
  onClick={onClose}
  className="flex-1 py-2 px-4 rounded-md border border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
>
  Stay in App
</button>
<button
  onClick={() => onVisit(section.url)}
  className="flex-1 flex items-center justify-center py-2 px-4 rounded-md bg-white text-gray-900 hover:bg-gray-200 transition-colors"
>
  <ExternalLink className="w-4 h-4 mr-2" />
  Visit Full Page
</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}