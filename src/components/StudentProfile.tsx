import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  Edit3, 
  Save, 
  X, 
  Camera, 
  ExternalLink, 
  FileText, 
  Briefcase,
  GraduationCap,
  Award,
  Star,
  Plus,
  Trash2,
  Github,
  Linkedin,
  Globe,
  Upload,
  Image
} from 'lucide-react';

interface StudentData {
  name: string;
  email: string;
  phone: string;
  batch: string;
  year: string;
  major: string;
  gpa: string;
  location: string;
  bio: string;
  skills: string[];
  resumeLink: string;
  portfolioLink: string;
  githubLink: string;
  linkedinLink: string;
  profilePicture: string;
}

const StudentProfile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [newSkill, setNewSkill] = useState('');
  const [isPhotoEditing, setIsPhotoEditing] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  
  const [studentData, setStudentData] = useState<StudentData>({
    name: "Aaditya Singh",
    email: "aaditya.singh@university.edu",
    phone: "+1 (555) 123-4567",
    batch: "CS-2024",
    year: "2024",
    major: "Computer Science",
    gpa: "3.8",
    location: "San Francisco, CA",
    bio: "Passionate computer science student with a focus on full-stack development and machine learning. Actively seeking internship opportunities in tech companies to apply my skills and learn from industry professionals.",
    skills: ["JavaScript", "React", "Python", "Node.js", "SQL", "Git", "AWS", "Machine Learning"],
    resumeLink: "https://drive.google.com/file/d/resume",
    portfolioLink: "https://johnsmith.dev",
    githubLink: "https://github.com/johnsmith",
    linkedinLink: "https://linkedin.com/in/johnsmith",
    profilePicture: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2"
  });

  const [editData, setEditData] = useState<StudentData>(studentData);

  const handleEdit = () => {
    setIsEditing(true);
    setEditData(studentData);
    setPhotoPreview(null);
  };

  const handleSave = () => {
    if (photoPreview) {
      setEditData({...editData, profilePicture: photoPreview});
      setStudentData({...editData, profilePicture: photoPreview});
    } else {
      setStudentData(editData);
    }
    setIsEditing(false);
    setIsPhotoEditing(false);
    setPhotoPreview(null);
  };

  const handleCancel = () => {
    setEditData(studentData);
    setIsEditing(false);
    setIsPhotoEditing(false);
    setPhotoPreview(null);
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setPhotoPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoUrlChange = (url: string) => {
    setPhotoPreview(url);
  };
  const addSkill = () => {
    if (newSkill.trim() && !editData.skills.includes(newSkill.trim())) {
      setEditData({
        ...editData,
        skills: [...editData.skills, newSkill.trim()]
      });
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setEditData({
      ...editData,
      skills: editData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const ProfileSection = ({ 
    title, 
    children, 
    sectionKey, 
    className = "" 
  }: { 
    title: string; 
    children: React.ReactNode; 
    sectionKey: string; 
    className?: string; 
  }) => (
    <div 
      className={`relative group cursor-pointer transform-gpu transition-all duration-500 ${className}`}
      onMouseEnter={() => setHoveredSection(sectionKey)}
      onMouseLeave={() => setHoveredSection(null)}
    >
      <div className="relative bg-gradient-to-br from-gray-900/80 via-gray-800/70 to-gray-900/80 backdrop-blur-2xl rounded-3xl p-6 border border-gray-700/40 shadow-2xl group-hover:scale-[1.02] group-hover:-translate-y-2 group-hover:shadow-emerald-500/20 transition-all duration-500">
        {/* Floating glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
        
        {/* Inner glow border */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 p-[1px]">
          <div className="w-full h-full bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 rounded-3xl"></div>
        </div>
        
        <div className="relative z-10">
          <h3 className="text-xl font-bold bg-gradient-to-r from-white via-gray-100 to-emerald-200 bg-clip-text text-transparent mb-4 group-hover:from-emerald-200 group-hover:via-teal-200 group-hover:to-cyan-200 transition-all duration-300">
            {title}
          </h3>
          {children}
          
          {hoveredSection === sectionKey && (
            <div className="mt-4 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Enhanced 3D Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-teal-500/10 via-emerald-500/10 to-green-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-cyan-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-emerald-400/30 rounded-full animate-bounce delay-300"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-teal-400/40 rounded-full animate-ping delay-700"></div>
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-cyan-400/30 rounded-full animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="relative group mb-8">
          <div className="relative bg-gradient-to-br from-gray-900/60 via-gray-800/50 to-gray-900/60 backdrop-blur-2xl rounded-3xl p-8 border border-gray-700/30 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-3xl opacity-50"></div>
            
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-gray-100 to-emerald-200 bg-clip-text  mb-2">
                  Student Profile
                </h1>
                <p className="text-gray-300 text-lg">Manage your academic and professional information</p>
              </div>
              
              <div className="flex items-center space-x-4">
                {!isEditing ? (
                  <button
                    onClick={handleEdit}
                    className="relative overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25 flex items-center space-x-2"
                  >
                    <Edit3 className="w-5 h-5" />
                    <span>Edit Profile</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                ) : (
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={handleSave}
                      className="relative overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-emerald-500/25 flex items-center space-x-2"
                    >
                      <Save className="w-5 h-5" />
                      <span>Save</span>
                    </button>
                    <button
                      onClick={handleCancel}
                      className="bg-gray-800/50 hover:bg-gray-700/50 text-white px-6 py-3 rounded-2xl font-medium transition-all duration-300 border border-gray-600/50 hover:border-gray-500/50 transform hover:scale-105 backdrop-blur-xl flex items-center space-x-2"
                    >
                      <X className="w-5 h-5" />
                      <span>Cancel</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Picture & Basic Info */}
          <div className="space-y-8">
            {/* Profile Picture */}
            <ProfileSection title="Profile Picture" sectionKey="profile-pic">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative group/avatar">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur-2xl opacity-50 group-hover/avatar:opacity-75 transition-opacity duration-500"></div>
                  <img
                    src={studentData.profilePicture}
                    alt="Profile"
                    className="relative w-32 h-32 rounded-full ring-4 ring-emerald-400/30 group-hover/avatar:ring-emerald-400/60 transition-all duration-500 group-hover/avatar:scale-110 shadow-2xl object-cover"
                  />
                  {isEditing && (
                    <button className="absolute bottom-2 right-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white p-2 rounded-full shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:scale-110">
                      <Camera className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-white mb-1">{studentData.name}</h2>
                  <p className="text-emerald-400 font-medium">{studentData.major}</p>
                  <p className="text-gray-300 text-sm">Class of {studentData.year}</p>
                </div>
              </div>
            </ProfileSection>

            {/* Quick Stats */}
            <ProfileSection title="Quick Stats" sectionKey="stats">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl border border-emerald-500/30">
                  <div className="text-2xl font-bold text-emerald-400">{studentData.gpa}</div>
                  <div className="text-gray-300 text-sm">GPA</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-2xl border border-teal-500/30">
                  <div className="text-2xl font-bold text-teal-400">{studentData.skills.length}</div>
                  <div className="text-gray-300 text-sm">Skills</div>
                </div>
              </div>
            </ProfileSection>
          </div>

          {/* Middle Column - Personal Information */}
          <div className="space-y-8">
            {/* Personal Information */}
            <ProfileSection title="Personal Information" sectionKey="personal">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl">
                    <User className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <label className="text-gray-400 text-sm">Full Name</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) => setEditData({...editData, name: e.target.value})}
                        className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                      />
                    ) : (
                      <div className="text-white font-medium">{studentData.name}</div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl">
                    <Mail className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <label className="text-gray-400 text-sm">Email</label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editData.email}
                        onChange={(e) => setEditData({...editData, email: e.target.value})}
                        className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                      />
                    ) : (
                      <div className="text-white font-medium">{studentData.email}</div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl">
                    <Phone className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <label className="text-gray-400 text-sm">Phone</label>
                    {isEditing ? (
                      <input
                        type="tel"
                        value={editData.phone}
                        onChange={(e) => setEditData({...editData, phone: e.target.value})}
                        className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                      />
                    ) : (
                      <div className="text-white font-medium">{studentData.phone}</div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl">
                    <MapPin className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <label className="text-gray-400 text-sm">Location</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.location}
                        onChange={(e) => setEditData({...editData, location: e.target.value})}
                        className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                      />
                    ) : (
                      <div className="text-white font-medium">{studentData.location}</div>
                    )}
                  </div>
                </div>
              </div>
            </ProfileSection>

            {/* Academic Information */}
            <ProfileSection title="Academic Information" sectionKey="academic">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-400 text-sm">Batch</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.batch}
                        onChange={(e) => setEditData({...editData, batch: e.target.value})}
                        className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                      />
                    ) : (
                      <div className="text-white font-medium">{studentData.batch}</div>
                    )}
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Graduation Year</label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editData.year}
                        onChange={(e) => setEditData({...editData, year: e.target.value})}
                        className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                      />
                    ) : (
                      <div className="text-white font-medium">{studentData.year}</div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-gray-400 text-sm">Major</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.major}
                      onChange={(e) => setEditData({...editData, major: e.target.value})}
                      className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                    />
                  ) : (
                    <div className="text-white font-medium">{studentData.major}</div>
                  )}
                </div>

                <div>
                  <label className="text-gray-400 text-sm">GPA</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.gpa}
                      onChange={(e) => setEditData({...editData, gpa: e.target.value})}
                      className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                    />
                  ) : (
                    <div className="text-white font-medium">{studentData.gpa}</div>
                  )}
                </div>
              </div>
            </ProfileSection>
          </div>

          {/* Right Column - Skills & Links */}
          <div className="space-y-8">
            {/* Skills */}
            <ProfileSection title="Skills & Expertise" sectionKey="skills">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(isEditing ? editData.skills : studentData.skills).map((skill, index) => (
                    <div
                      key={index}
                      className="relative group/skill bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 px-3 py-2 rounded-xl text-sm font-medium border border-emerald-500/30 hover:from-emerald-500/30 hover:to-teal-500/30 transition-all duration-300 flex items-center space-x-2"
                    >
                      <span>{skill}</span>
                      {isEditing && (
                        <button
                          onClick={() => removeSkill(skill)}
                          className="text-red-400 hover:text-red-300 transition-colors duration-200"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                {isEditing && (
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="Add new skill"
                      className="flex-1 bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                      onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    />
                    <button
                      onClick={addSkill}
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white p-2 rounded-xl transition-all duration-300 transform hover:scale-105"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </ProfileSection>

            {/* Professional Links */}
            <ProfileSection title="Professional Links" sectionKey="links">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl">
                    <FileText className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <label className="text-gray-400 text-sm">Resume</label>
                    {isEditing ? (
                      <input
                        type="url"
                        value={editData.resumeLink}
                        onChange={(e) => setEditData({...editData, resumeLink: e.target.value})}
                        className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                      />
                    ) : (
                      <a
                        href={studentData.resumeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 hover:text-emerald-300 font-medium flex items-center space-x-1 transition-colors duration-300"
                      >
                        <span>View Resume</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl">
                    <Briefcase className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <label className="text-gray-400 text-sm">Portfolio</label>
                    {isEditing ? (
                      <input
                        type="url"
                        value={editData.portfolioLink}
                        onChange={(e) => setEditData({...editData, portfolioLink: e.target.value})}
                        className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                      />
                    ) : (
                      <a
                        href={studentData.portfolioLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 hover:text-emerald-300 font-medium flex items-center space-x-1 transition-colors duration-300"
                      >
                        <span>View Portfolio</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl">
                    <Github className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <label className="text-gray-400 text-sm">GitHub</label>
                    {isEditing ? (
                      <input
                        type="url"
                        value={editData.githubLink}
                        onChange={(e) => setEditData({...editData, githubLink: e.target.value})}
                        className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                      />
                    ) : (
                      <a
                        href={studentData.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 hover:text-emerald-300 font-medium flex items-center space-x-1 transition-colors duration-300"
                      >
                        <span>View GitHub</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl">
                    <Linkedin className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <label className="text-gray-400 text-sm">LinkedIn</label>
                    {isEditing ? (
                      <input
                        type="url"
                        value={editData.linkedinLink}
                        onChange={(e) => setEditData({...editData, linkedinLink: e.target.value})}
                        className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300"
                      />
                    ) : (
                      <a
                        href={studentData.linkedinLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-400 hover:text-emerald-300 font-medium flex items-center space-x-1 transition-colors duration-300"
                      >
                        <span>View LinkedIn</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </ProfileSection>

            {/* Bio Section */}
            <ProfileSection title="About Me" sectionKey="bio">
              <div>
                {isEditing ? (
                  <textarea
                    value={editData.bio}
                    onChange={(e) => setEditData({...editData, bio: e.target.value})}
                    rows={4}
                    className="w-full bg-gray-800/50 border border-gray-600/50 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/20 transition-all duration-300 resize-none"
                    placeholder="Tell us about yourself..."
                  />
                ) : (
                  <p className="text-gray-300 leading-relaxed">{studentData.bio}</p>
                )}
              </div>
            </ProfileSection>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;