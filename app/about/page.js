import Link from "next/link";
import { Briefcase, Heart, Users, Sparkles, Shield, ArrowRight } from "lucide-react";

export const metadata = {
  title: "About Us — JobTrack",
  description: "Learn more about JobTrack's mission to streamline your career search.",
};

export default function AboutPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#090d16] text-gray-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12 text-center sm:text-left">
        
        {/* Header */}
        <div className="space-y-4 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-800/50 text-purple-300 text-xs font-semibold shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Our Mission</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight">
            Empowering professionals to navigate their career journey with confidence.
          </h1>
          <p className="text-sm text-gray-400 leading-relaxed">
            JobTrack was built to eliminate spreadsheet chaos and bring speed, organization, and clarity to your job search.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
          <div className="p-6 rounded-2xl bg-[#0f1524] border border-[#1a2336] space-y-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-800/50 text-purple-400 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Organized Tracking</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Every job application, recruiter contact, and interview stage in one unified command center.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0f1524] border border-[#1a2336] space-y-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-indigo-950/80 border border-indigo-800/50 text-indigo-400 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Privacy & Security</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Your application data, notes, and career metrics remain 100% private and protected.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0f1524] border border-[#1a2336] space-y-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-800/50 text-emerald-400 flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Built for Candidates</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Designed with dark mode aesthetics, keyboard shortcuts, and zero-distraction workflows.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-3xl bg-[#0f1524] border border-[#1a2336] p-8 text-center space-y-4">
          <h2 className="text-xl font-bold text-white font-display">Ready to streamline your applications?</h2>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Get started today and see how easy managing your career hunt can be.
          </p>
          <div className="pt-2">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-600/30 transition"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
