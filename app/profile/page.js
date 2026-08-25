"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";
import { 
  User, 
  Mail, 
  FileText, 
  Camera, 
  Save, 
  Check, 
  LogOut, 
  LayoutDashboard, 
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Calendar,
  Briefcase
} from "lucide-react";

export default function ProfilePage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  // Initialize from session or local stored profile
  useEffect(() => {
    // Try reading locally cached profile data
    try {
      const cached = localStorage.getItem("user_custom_profile");
      if (cached) {
        const parsed = JSON.parse(cached);
        setName(parsed.name || "");
        setEmail(parsed.email || "");
        setBio(parsed.bio || "");
        setAvatarUrl(parsed.avatarUrl || "");
        setTitle(parsed.title || "");
        setLocation(parsed.location || "");
        return;
      }
    } catch (_) {}

    if (session?.user) {
      setName(session.user.name || "Amit Hasan");
      setEmail(session.user.email || "amit@example.com");
      setAvatarUrl(session.user.image || "");
      setBio("Full-stack developer looking for impactful software engineering opportunities.");
      setTitle("Full Stack Software Engineer");
      setLocation("Dhaka, Bangladesh");
    } else if (!isPending) {
      // Default demo state
      setName("Amit Hasan");
      setEmail("amit@example.com");
      setBio("Full-stack developer looking for impactful software engineering opportunities.");
      setTitle("Full Stack Software Engineer");
      setLocation("Dhaka, Bangladesh");
    }
  }, [session, isPending]);

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);

    const profileData = {
      name,
      email,
      bio,
      avatarUrl,
      title,
      location,
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem("user_custom_profile", JSON.stringify(profileData));
    } catch (_) {}

    // Simulated short network delay for smooth feedback
    setTimeout(() => {
      setSaving(false);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }, 400);
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (_) {}
    router.push("/login");
  };

  const initials = name ? name.charAt(0).toUpperCase() : "U";

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#090d16] text-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Navigation Breadcrumb / Top Bar */}
        <div className="flex items-center justify-between">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white bg-[#0f1524] border border-[#1a2336] px-3.5 py-2 rounded-xl transition"
          >
            <ArrowLeft className="w-4 h-4 text-purple-400" />
            <span>Back to Dashboard</span>
          </Link>

          <button
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 border border-rose-900/30 px-3.5 py-2 rounded-xl transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Profile Card Header Banner */}
        <div className="rounded-3xl bg-[#0f1524] border border-[#1a2336] overflow-hidden shadow-2xl relative">
          <div className="h-32 bg-gradient-to-r from-purple-900/60 via-indigo-900/50 to-purple-800/40 relative">
            <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-full bg-[#090d16]/70 backdrop-blur-md border border-[#1a2336] text-[11px] font-semibold text-purple-300">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              <span>Verified Account</span>
            </div>
          </div>

          <div className="px-6 pb-6 pt-0 sm:px-8 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 -mt-16">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              {/* Avatar Preview & Upload Trigger */}
              <div className="relative group">
                <div className="w-28 h-28 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 border-4 border-[#0f1524] flex items-center justify-center text-white text-3xl font-extrabold shadow-2xl shadow-purple-950 overflow-hidden">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
                  ) : (
                    initials
                  )}
                </div>
                <label
                  htmlFor="avatar-upload"
                  className="absolute bottom-1 right-1 p-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white cursor-pointer shadow-lg transition-transform hover:scale-110"
                  title="Change avatar"
                >
                  <Camera className="w-4 h-4" />
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Title & Name Display */}
              <div className="space-y-1">
                <h1 className="text-2xl font-bold font-display text-white tracking-tight">{name || "Your Name"}</h1>
                <p className="text-xs text-purple-400 font-medium">{title || "Tech Professional"}</p>
                <p className="text-xs text-gray-400">{email}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-600/30 transition"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Go to Dashboard</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Profile Edit Form */}
        <form onSubmit={handleSave} className="rounded-3xl bg-[#0f1524] border border-[#1a2336] p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#1a2336] pb-4">
            <div>
              <h2 className="text-lg font-bold font-display text-white">Edit Profile Details</h2>
              <p className="text-xs text-gray-400 mt-0.5">Manage your personal information, bio, and public display preferences.</p>
            </div>
            {savedSuccess && (
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-950/80 border border-emerald-800/60 text-emerald-300 text-xs font-semibold animate-in fade-in">
                <Check className="w-3.5 h-3.5" />
                <span>Changes saved!</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full bg-[#141b2d] border border-[#1d273c] text-xs text-white placeholder-gray-500 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-[#141b2d] border border-[#1d273c] text-xs text-white placeholder-gray-500 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>

            {/* Professional Headline */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Professional Title</label>
              <div className="relative">
                <Briefcase className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Senior Frontend Engineer"
                  className="w-full bg-[#141b2d] border border-[#1d273c] text-xs text-white placeholder-gray-500 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-purple-500 transition"
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., San Francisco, CA / Remote"
                className="w-full bg-[#141b2d] border border-[#1d273c] text-xs text-white placeholder-gray-500 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition"
              />
            </div>
          </div>

          {/* Avatar Image URL Option */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">Custom Avatar Image URL (Optional)</label>
            <input
              type="url"
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://example.com/avatar.jpg"
              className="w-full bg-[#141b2d] border border-[#1d273c] text-xs text-white placeholder-gray-500 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition"
            />
            <p className="text-[11px] text-gray-500 mt-1">Or click the camera icon on your avatar picture above to upload from your device.</p>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">About / Bio</label>
            <div className="relative">
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell recruiters and team members about your background, strengths, and what roles you are currently targeting..."
                className="w-full bg-[#141b2d] border border-[#1d273c] text-xs text-white placeholder-gray-500 rounded-xl p-4 focus:outline-none focus:border-purple-500 transition resize-none"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#1a2336]">
            <Link
              href="/"
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-gray-400 hover:text-white hover:bg-[#141b2d] transition"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-600/30 hover:scale-[1.02] transition-all duration-200"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Saving Changes..." : "Save Profile Details"}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
