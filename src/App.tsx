import React, { useState } from 'react';
import StudentProfile from './components/StudentProfile';
import { 
  Search, 
  Bell, 
  MessageCircle, 
  Calendar, 
  Briefcase, 
  Users, 
  TrendingUp, 
  Star,
  ArrowRight,
  MapPin,
  Clock,
  Filter,
  Plus,
  ChevronDown,
  Award,
  Target,
  Zap,
  BookOpen,
  Globe
} from 'lucide-react';

interface AlumniProfile {
  id: number;
  name: string;
  title: string;
  company: string;
  location: string;
  avatar: string;
  graduationYear: number;
  connectionStatus: 'connected' | 'pending' | 'available';
}

interface JobOpportunity {
  id: number;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Part-time';
  postedBy: string;
  postedDate: string;
}

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  type: 'Networking' | 'Workshop' | 'Panel' | 'Social';
  attendees: number;
}

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Show profile page when profile tab is active
  if (activeTab === 'profile') {
    return <StudentProfile />;
  }

  const studentStats = {
    connections: 42,
    applications: 15,
    eventsAttended: 8,
    mentorSessions: 6
  };

  const recentAlumni: AlumniProfile[] = [
    {
      id: 1,
      name: "Sarah Chen",
      title: "Senior Software Engineer",
      company: "Google",
      location: "San Francisco, CA",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      graduationYear: 2019,
      connectionStatus: 'connected'
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      title: "Product Manager",
      company: "Microsoft",
      location: "Seattle, WA",
      avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      graduationYear: 2020,
      connectionStatus: 'pending'
    },
    {
      id: 3,
      name: "Emily Johnson",
      title: "UX Designer",
      company: "Apple",
      location: "Cupertino, CA",
      avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      graduationYear: 2021,
      connectionStatus: 'available'
    },
    {
      id: 4,
      name: "David Kim",
      title: "Data Scientist",
      company: "Netflix",
      location: "Los Angeles, CA",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      graduationYear: 2018,
      connectionStatus: 'connected'
    }
  ];

  const jobOpportunities: JobOpportunity[] = [
    {
      id: 1,
      title: "Software Engineering Intern",
      company: "Meta",
      location: "Menlo Park, CA",
      type: "Internship",
      postedBy: "Alumni Network",
      postedDate: "2 days ago"
    },
    {
      id: 2,
      title: "Product Management Associate",
      company: "Amazon",
      location: "Seattle, WA",
      type: "Full-time",
      postedBy: "Sarah Chen",
      postedDate: "1 week ago"
    },
    {
      id: 3,
      title: "UX Design Intern",
      company: "Airbnb",
      location: "San Francisco, CA",
      type: "Internship",
      postedBy: "Emily Johnson",
      postedDate: "3 days ago"
    }
  ];

  const upcomingEvents: Event[] = [
    {
      id: 1,
      title: "Tech Industry Networking Night",
      date: "Mar 15",
      time: "6:00 PM",
      type: "Networking",
      attendees: 45
    },
    {
      id: 2,
      title: "Career Development Workshop",
      date: "Mar 18",
      time: "2:00 PM",
      type: "Workshop",
      attendees: 32
    },
    {
      id: 3,
      title: "Alumni Panel: Startup Success Stories",
      date: "Mar 22",
      time: "7:00 PM",
      type: "Panel",
      attendees: 78
    }
  ];

  const StatCard = ({ title, value, increase, icon: Icon }: { 
    title: string; 
    value: number; 
    increase: string; 
    icon: any 
  }) => (
    <div 
      className="relative group cursor-pointer"
      onMouseEnter={() => setHoveredCard(title)}
      onMouseLeave={() => setHoveredCard(null)}
    >
      {/* 3D Card Container */}
      <div className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 backdrop-blur-xl rounded-3xl p-6 border border-gray-700/50 shadow-2xl transform-gpu transition-all duration-700 group-hover:scale-105 group-hover:-translate-y-2 group-hover:shadow-emerald-500/20 group-hover:shadow-2xl">
        {/* Floating glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
        
        {/* Inner glow border */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 p-[1px]">
          <div className="w-full h-full bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 rounded-3xl"></div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
              <div className="relative p-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center space-x-1 text-emerald-400 text-sm font-medium bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              <TrendingUp className="w-3 h-3" />
              <span>{increase}</span>
            </div>
          </div>
          
          <div className="text-4xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-200 bg-clip-text text-transparent mb-2 transition-all duration-300 group-hover:from-emerald-200 group-hover:via-teal-200 group-hover:to-cyan-200">
            {value}
          </div>
          <div className="text-gray-300 text-sm font-medium">{title}</div>
          
          {hoveredCard === title && (
            <div className="mt-4 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
          )}
        </div>
      </div>
    </div>
  );

  const AlumniCard = ({ alumni }: { alumni: AlumniProfile }) => (
    <div className="relative group cursor-pointer transform-gpu transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
      {/* 3D Card with floating effect */}
      <div className="relative bg-gradient-to-br from-gray-900/80 via-gray-800/70 to-gray-900/80 backdrop-blur-xl rounded-2xl p-5 border border-gray-700/40 shadow-xl group-hover:shadow-2xl group-hover:shadow-teal-500/10 transition-all duration-500">
        {/* Subtle glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-emerald-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="relative z-10 flex items-start space-x-4">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
            <img 
              src={alumni.avatar} 
              alt={alumni.name}
              className="relative w-14 h-14 rounded-full ring-2 ring-gray-600/50 group-hover:ring-emerald-400/60 transition-all duration-500 group-hover:scale-110 shadow-lg"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold truncate group-hover:text-emerald-300 transition-colors duration-300">{alumni.name}</h3>
            <p className="text-gray-300 text-sm truncate">{alumni.title}</p>
            <p className="text-emerald-400 text-sm font-medium">{alumni.company}</p>
            <div className="flex items-center space-x-4 mt-2">
              <span className="text-xs text-gray-400 flex items-center">
                <MapPin className="w-3 h-3 mr-1" />
                {alumni.location}
              </span>
              <span className="text-xs text-gray-400">'{alumni.graduationYear.toString().slice(-2)}</span>
            </div>
          </div>
          
          <div className="flex flex-col items-end space-y-2">
            {alumni.connectionStatus === 'connected' && (
              <div className="flex items-center space-x-1 text-emerald-400 text-xs bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span>Connected</span>
              </div>
            )}
            {alumni.connectionStatus === 'pending' && (
              <div className="flex items-center space-x-1 text-amber-400 text-xs bg-amber-500/10 px-2 py-1 rounded-full border border-amber-500/20">
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce"></div>
                <span>Pending</span>
              </div>
            )}
            {alumni.connectionStatus === 'available' && (
              <button className="relative overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25">
                <span className="relative z-10">Connect</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Enhanced 3D Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large floating orbs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-teal-500/10 via-emerald-500/10 to-green-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-cyan-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-emerald-400/30 rounded-full animate-bounce delay-300"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-teal-400/40 rounded-full animate-ping delay-700"></div>
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-cyan-400/30 rounded-full animate-pulse delay-1000"></div>
      </div>
      
      {/* Header with 3D effect */}
      <header className="relative bg-black/40 backdrop-blur-2xl border-b border-gray-800/50 sticky top-0 z-50">
        {/* Header glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-cyan-500/5 opacity-50"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-xl blur-lg opacity-50"></div>
                  <div className="relative w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center transform hover:rotate-12 transition-transform duration-300 shadow-lg">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-white via-gray-100 to-emerald-200 bg-clip-text hover:from-emerald-200 hover:via-teal-200 hover:to-cyan-200 transition-all duration-300">
                  Campus Mitra
                </h1>
              </div>
              
              <nav className="hidden md:flex items-center space-x-6">
                {['dashboard', 'network', 'opportunities', 'events', 'profile'].map((tab) => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative text-sm font-medium transition-all duration-300 capitalize ${
                      activeTab === tab ? 'text-emerald-400' : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full shadow-lg shadow-emerald-500/50"></div>
                    )}
                  </button>
                ))}
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Search alumni, companies..."
                  className="bg-gray-900/50 border border-gray-700/50 rounded-2xl pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300 hover:bg-gray-800/50 backdrop-blur-xl"
                />
              </div>
              
              <button className="relative p-3 text-gray-300 hover:text-white transition-all duration-300 hover:bg-gray-800/50 rounded-2xl backdrop-blur-xl">
                <Bell className="w-5 h-5" />
                <div className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                <div className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full"></div>
              </button>
              
              <button className="relative p-3 text-gray-300 hover:text-white transition-all duration-300 hover:bg-gray-800/50 rounded-2xl backdrop-blur-xl">
                <MessageCircle className="w-5 h-5" />
                <div className="absolute top-2 right-2 w-2 h-2 bg-teal-500 rounded-full animate-pulse"></div>
              </button>
              
              <div className="relative">
                <button 
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center space-x-2 p-2 rounded-2xl hover:bg-gray-800/50 transition-all duration-300 backdrop-blur-xl"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur-md opacity-50"></div>
                    <div className="relative w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center ring-2 ring-emerald-400/30 hover:ring-emerald-400/60 transition-all duration-300 shadow-lg">
                      <span className="text-white text-sm font-semibold">JS</span>
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-300 transition-transform duration-300 ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-900/95 backdrop-blur-2xl rounded-2xl border border-gray-700/50 shadow-2xl animate-in slide-in-from-top-2 duration-300">
                    <div className="p-4 border-b border-gray-700/50">
                      <p className="text-white font-medium">John Smith</p>
                      <p className="text-gray-400 text-sm">Computer Science '24</p>
                    </div>
                    <div className="p-2">
                      <button className="w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-all duration-200">
                        Profile Settings
                      </button>
                      <button className="w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-all duration-200">
                        Privacy
                      </button>
                      <button className="w-full text-left px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all duration-200">
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section with 3D effect */}
        <div className="mb-8">
          <div className="relative group cursor-pointer">
            {/* 3D Welcome Card */}
            <div className="relative bg-gradient-to-br from-gray-900/60 via-gray-800/50 to-gray-900/60 backdrop-blur-2xl rounded-3xl p-8 border border-gray-700/30 shadow-2xl transform-gpu transition-all duration-700 group-hover:scale-[1.02] group-hover:-translate-y-1">
              {/* Floating glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
              
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-white via-gray-100 to-emerald-200 bg-clip-text mb-3 group-hover:from-emerald-200 group-hover:via-teal-200 group-hover:to-cyan-200 transition-all duration-300">
                    Welcome back, Aaditya!
                  </h2>
                  <p className="text-gray-300 mb-6 text-lg">Ready to expand your network and explore new opportunities?</p>
                  <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-2 text-emerald-400 hover:text-emerald-300 transition-colors duration-300 cursor-pointer bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm font-medium">12% more connections this month</span>
                    </div>
                    <div className="flex items-center space-x-2 text-teal-400 hover:text-teal-300 transition-colors duration-300 cursor-pointer bg-teal-500/10 px-4 py-2 rounded-full border border-teal-500/20">
                      <Star className="w-4 h-4" />
                      <span className="text-sm font-medium">3 new opportunities matched</span>
                    </div>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 rounded-3xl blur-2xl"></div>
                    <div className="relative w-40 h-40 bg-gradient-to-br from-emerald-500/20 via-teal-500/20 to-cyan-500/20 rounded-3xl flex items-center justify-center backdrop-blur-xl group-hover:scale-105 transition-transform duration-500 border border-emerald-500/20">
                      <Users className="w-20 h-20 text-emerald-300 group-hover:rotate-12 transition-transform duration-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid with 3D Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <StatCard 
            title="Alumni Connections" 
            value={studentStats.connections} 
            increase="+12%" 
            icon={Users} 
          />
          <StatCard 
            title="Job Applications" 
            value={studentStats.applications} 
            increase="+25%" 
            icon={Briefcase} 
          />
          <StatCard 
            title="Events Attended" 
            value={studentStats.eventsAttended} 
            increase="+8%" 
            icon={Calendar} 
          />
          <StatCard 
            title="Mentor Sessions" 
            value={studentStats.mentorSessions} 
            increase="+15%" 
            icon={MessageCircle} 
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Alumni Connections */}
            <div className="relative group">
              <div className="relative bg-gradient-to-br from-gray-900/70 via-gray-800/60 to-gray-900/70 backdrop-blur-2xl rounded-3xl p-6 border border-gray-700/40 shadow-2xl transform-gpu transition-all duration-500 group-hover:scale-[1.01] group-hover:-translate-y-1">
                {/* Subtle glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-cyan-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">Recent Alumni Connections</h3>
                    <button className="text-emerald-400 hover:text-emerald-300 text-sm font-medium flex items-center space-x-1 transition-all duration-300 hover:translate-x-1 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20">
                      <span>View All</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {recentAlumni.map((alumni) => (
                      <AlumniCard key={alumni.id} alumni={alumni} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Job Opportunities */}
            <div className="relative group">
              <div className="relative bg-gradient-to-br from-gray-900/70 via-gray-800/60 to-gray-900/70 backdrop-blur-2xl rounded-3xl p-6 border border-gray-700/40 shadow-2xl transform-gpu transition-all duration-500 group-hover:scale-[1.01] group-hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-emerald-500/5 to-cyan-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">Latest Opportunities</h3>
                    <div className="flex items-center space-x-3">
                      <button className="p-2 text-gray-300 hover:text-white hover:bg-gray-800/50 rounded-xl transition-all duration-300">
                        <Filter className="w-4 h-4" />
                      </button>
                      <button className="text-emerald-400 hover:text-emerald-300 text-sm font-medium flex items-center space-x-1 transition-all duration-300 hover:translate-x-1 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20">
                        <span>View All</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {jobOpportunities.map((job) => (
                      <div key={job.id} className="relative group/job cursor-pointer transform-gpu transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
                        <div className="relative bg-gradient-to-br from-gray-800/80 via-gray-700/70 to-gray-800/80 backdrop-blur-xl rounded-2xl p-5 border border-gray-600/50 shadow-xl group-hover/job:shadow-2xl group-hover/job:shadow-emerald-500/10">
                          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover/job:opacity-100 transition-opacity duration-500"></div>
                          
                          <div className="relative z-10">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <h4 className="text-white font-semibold mb-1 group-hover/job:text-emerald-300 transition-colors duration-300">{job.title}</h4>
                                <p className="text-emerald-400 font-medium">{job.company}</p>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                                  job.type === 'Full-time' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                                  job.type === 'Internship' ? 'bg-teal-500/20 text-teal-400 border-teal-500/30' :
                                  'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
                                }`}>
                                  {job.type}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4 text-sm text-gray-300">
                                <span className="flex items-center space-x-1">
                                  <MapPin className="w-3 h-3" />
                                  <span>{job.location}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{job.postedDate}</span>
                                </span>
                              </div>
                              <button className="relative overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25">
                                <span className="relative z-10">Apply Now</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                              </button>
                            </div>
                            <div className="mt-3 text-xs text-gray-400">
                              Shared by <span className="text-emerald-400">{job.postedBy}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="relative group">
              <div className="relative bg-gradient-to-br from-gray-900/70 via-gray-800/60 to-gray-900/70 backdrop-blur-2xl rounded-3xl p-6 border border-gray-700/40 shadow-2xl transform-gpu transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-cyan-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <h3 className="text-xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button className="w-full relative overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white p-4 rounded-2xl text-sm font-medium transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25">
                      <Plus className="w-4 h-4" />
                      <span>Find Alumni</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                    <button className="w-full bg-gray-800/50 hover:bg-gray-700/50 text-white p-4 rounded-2xl text-sm font-medium transition-all duration-300 flex items-center justify-center space-x-2 border border-gray-600/50 hover:border-gray-500/50 transform hover:scale-105 backdrop-blur-xl">
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                    <button className="w-full bg-gray-800/50 hover:bg-gray-700/50 text-white p-4 rounded-2xl text-sm font-medium transition-all duration-300 flex items-center justify-center space-x-2 border border-gray-600/50 hover:border-gray-500/50 transform hover:scale-105 backdrop-blur-xl">
                      <Calendar className="w-4 h-4" />
                      <span>Schedule Meeting</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="relative group">
              <div className="relative bg-gradient-to-br from-gray-900/70 via-gray-800/60 to-gray-900/70 backdrop-blur-2xl rounded-3xl p-6 border border-gray-700/40 shadow-2xl transform-gpu transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-emerald-500/5 to-cyan-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">Upcoming Events</h3>
                    <button className="text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-all duration-300 hover:translate-x-1">
                      View All
                    </button>
                  </div>
                  <div className="space-y-4">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="relative group/event cursor-pointer transform-gpu transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
                        <div className="relative bg-gradient-to-br from-gray-800/60 via-gray-700/50 to-gray-800/60 backdrop-blur-xl rounded-2xl p-4 border border-gray-600/30 shadow-lg group-hover/event:shadow-xl group-hover/event:shadow-teal-500/10">
                          <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-emerald-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover/event:opacity-100 transition-opacity duration-500"></div>
                          
                          <div className="relative z-10 flex items-start space-x-3">
                            <div className="relative">
                              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl blur-lg opacity-50 group-hover/event:opacity-75 transition-opacity duration-500"></div>
                              <div className="relative bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-3 text-center min-w-[3.5rem] group-hover/event:scale-110 transition-transform duration-300 shadow-lg">
                                <div className="text-white text-xs font-medium">{event.date.split(' ')[0]}</div>
                                <div className="text-white text-lg font-bold">{event.date.split(' ')[1]}</div>
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-white font-medium text-sm mb-1 truncate group-hover/event:text-emerald-300 transition-colors duration-300">{event.title}</h4>
                              <div className="flex items-center space-x-2 text-xs text-gray-300 mb-2">
                                <Clock className="w-3 h-3" />
                                <span>{event.time}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                                  event.type === 'Networking' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                                  event.type === 'Workshop' ? 'bg-teal-500/20 text-teal-400 border-teal-500/30' :
                                  event.type === 'Panel' ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' :
                                  'bg-blue-500/20 text-blue-400 border-blue-500/30'
                                }`}>
                                  {event.type}
                                </span>
                                <span className="text-xs text-gray-400">{event.attendees} attending</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement Progress */}
            <div className="relative group">
              <div className="relative bg-gradient-to-br from-gray-900/70 via-gray-800/60 to-gray-900/70 backdrop-blur-2xl rounded-3xl p-6 border border-gray-700/40 shadow-2xl transform-gpu transition-all duration-500 group-hover:scale-[1.02] group-hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
                
                <div className="relative z-10">
                  <h3 className="text-xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-4">Your Progress</h3>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-sm mb-3">
                        <span className="text-gray-300">Networking Goal</span>
                        <span className="text-emerald-400 font-medium">42/50 connections</span>
                      </div>
                      <div className="relative w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full"></div>
                        <div className="relative bg-gradient-to-r from-emerald-500 to-teal-500 h-3 rounded-full transition-all duration-1000 shadow-lg shadow-emerald-500/50" style={{ width: '84%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-3">
                        <span className="text-gray-300">Job Applications</span>
                        <span className="text-teal-400 font-medium">15/20 this month</span>
                      </div>
                      <div className="relative w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-full"></div>
                        <div className="relative bg-gradient-to-r from-teal-500 to-cyan-500 h-3 rounded-full transition-all duration-1000 shadow-lg shadow-teal-500/50 delay-200" style={{ width: '75%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-3">
                        <span className="text-gray-300">Profile Completion</span>
                        <span className="text-cyan-400 font-medium">90%</span>
                      </div>
                      <div className="relative w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full"></div>
                        <div className="relative bg-gradient-to-r from-cyan-500 to-blue-500 h-3 rounded-full transition-all duration-1000 shadow-lg shadow-cyan-500/50 delay-500" style={{ width: '90%' }}></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 relative group/achievement">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-50 group-hover/achievement:opacity-75 transition-opacity duration-500"></div>
                    <div className="relative p-5 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-2xl border border-emerald-500/20 backdrop-blur-xl">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-xl blur-lg opacity-50"></div>
                          <div className="relative p-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl shadow-lg">
                            <Award className="w-6 h-6 text-white" />
                          </div>
                        </div>
                        <div>
                          <h4 className="text-white font-medium">Achievement Unlocked!</h4>
                          <p className="text-gray-300 text-sm">Network Builder - Connected with 40+ alumni</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;