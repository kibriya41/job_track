"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { syncApplicationReminder, removeApplicationReminder } from "@/lib/calendar-sync";
import ApplicationModal from "@/components/ApplicationModal";

import { 
  ArrowLeft, 
  Briefcase, 
  Calendar, 
  Globe, 
  MapPin, 
  Mail, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Edit3, 
  Trash2, 
  ExternalLink,
  Plus,
  Send,
  AlertCircle
} from "lucide-react";

// Fallback demo database indexed by id
const DEMO_JOB_DATABASE = {
  "demo-1": {
    _id: "demo-1",
    companyName: "Byte Innovations",
    companyWebsite: "https://byteinnovations.example.com",
    jobTitle: "Software Engineering Intern",
    jobType: "Internship",
    location: "San Francisco, CA (Hybrid)",
    platform: "LinkedIn",
    dateApplied: "2026-08-17",
    applicationStatus: "Applied",
    responseReceived: false,
    nextFollowUpDate: "2026-08-30",
    recruiterName: "Sarah Jenkins",
    recruiterEmail: "s.jenkins@byteinnovations.example.com",
    recruiterProfile: "https://linkedin.com/in/sarah-jenkins-recruiter",
    taskAssignmentStatus: "Pending Code Review",
    notes: "Applied via LinkedIn Easy Apply. Reached out to engineering manager on LinkedIn. Next step: follow up on Aug 30 if no response.",
    salary: "$45 - $55 / hour",
  },
  "demo-2": {
    _id: "demo-2",
    companyName: "GenAI Labs",
    companyWebsite: "https://genailabs.example.com",
    jobTitle: "Full Stack Developer",
    jobType: "Full-time",
    location: "Remote (US/Canada)",
    platform: "Company Website",
    dateApplied: "2026-08-20",
    applicationStatus: "Applied",
    responseReceived: false,
    nextFollowUpDate: "2026-08-29",
    recruiterName: "Alex Rivera",
    recruiterEmail: "alex.rivera@genailabs.example.com",
    recruiterProfile: "https://linkedin.com/in/alex-rivera-tech",
    taskAssignmentStatus: "Not Assigned",
    notes: "Submitted custom cover letter emphasizing Next.js and TypeScript experience.",
    salary: "$130,000 - $155,000 / year",
  },
  "demo-4": {
    _id: "demo-4",
    companyName: "Acme Corp",
    companyWebsite: "https://acme.example.com",
    jobTitle: "Frontend Developer",
    jobType: "Full-time",
    location: "New York, NY (On-site)",
    platform: "Referral",
    dateApplied: "2026-08-10",
    applicationStatus: "Interview",
    responseReceived: true,
    nextFollowUpDate: "2026-08-28",
    recruiterName: "Michael Chang",
    recruiterEmail: "m.chang@acme.example.com",
    recruiterProfile: "https://linkedin.com/in/michaelchang-acme",
    taskAssignmentStatus: "Completed Take-home Project",
    notes: "Completed 1st round technical interview on Aug 18. Technical interview round 2 scheduled for Aug 28 at 2:00 PM EST.",
    salary: "$120,000 - $140,000 / year",
  },
};

const STAGES = ["Applied", "Response Received", "Interview", "Assignment", "Offer"];

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params?.id;

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [notesList, setNotesList] = useState([]);
  const [newNote, setNewNote] = useState("");

  useEffect(() => {
    async function loadJob() {
      setLoading(true);
      try {
        if (jobId && !jobId.startsWith("demo-") && !jobId.startsWith("local-")) {
          const fetched = await api.list();
          const found = fetched.find((j) => j._id === jobId);
          if (found) {
            setJob(found);
            setNotesList(found.notes ? [found.notes] : []);
            setLoading(false);
            return;
          }
        }
      } catch (e) {}

      // Fallback demo job or template
      const fallback = DEMO_JOB_DATABASE[jobId] || {
        _id: jobId,
        companyName: "Bluebay IT Limited",
        companyWebsite: "https://bluebayit.example.com",
        jobTitle: "Frontend Developer",
        jobType: "Full-time",
        location: "Dhaka, Bangladesh (Hybrid)",
        platform: "LinkedIn",
        dateApplied: "2026-08-24",
        applicationStatus: "Applied",
        responseReceived: true,
        nextFollowUpDate: "2026-08-28",
        recruiterName: "Kibriya Hasan",
        recruiterEmail: "kibriya@bluebayit.example.com",
        recruiterProfile: "https://linkedin.com/in/kibriya",
        taskAssignmentStatus: "Pending Evaluation",
        notes: "Applied via online portal. Follow-up email sent.",
        salary: "$110,000 - $130,000 / year",
      };

      setJob(fallback);
      setNotesList(fallback.notes ? [fallback.notes] : []);
      setLoading(false);
    }

    loadJob();
  }, [jobId]);

  function handleAddNote(e) {
    e.preventDefault();
    if (!newNote.trim()) return;
    const formatted = `[${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}] ${newNote}`;
    setNotesList((prev) => [formatted, ...prev]);
    setNewNote("");
  }

  async function handleSaveEdit(form) {
    setJob(form);
    try {
      if (!form._id.startsWith("demo-") && !form._id.startsWith("local-")) {
        await api.update(form._id, form);
      }
    } catch (e) {}
    syncApplicationReminder(form);
    setModalOpen(false);
  }

  async function handleDelete() {
    if (!confirm(`Are you sure you want to delete the application for ${job?.companyName}?`)) return;
    try {
      if (!job._id.startsWith("demo-") && !job._id.startsWith("local-")) {
        await api.remove(job._id);
      }
    } catch (e) {}
    removeApplicationReminder(job._id);
    router.push("/dashboard");
  }

  if (loading) {
    return (
      <div className="py-20 text-center text-gray-400 font-display text-sm animate-pulse">
        Loading job application details…
      </div>
    );
  }

  if (!job) return null;

  // Determine stage progress step index
  const currentStageIndex = STAGES.findIndex((s) => s.toLowerCase() === job.applicationStatus?.toLowerCase()) !== -1
    ? STAGES.findIndex((s) => s.toLowerCase() === job.applicationStatus?.toLowerCase())
    : 0;

  return (
    <div className="space-y-6 text-gray-100">
      {/* Back Button */}
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white bg-[#111726] border border-[#1a2336] px-3.5 py-2 rounded-xl transition-all duration-200"
        >
          <ArrowLeft className="w-4 h-4 text-purple-400" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      {/* Main Header Banner */}
      <div className="rounded-2xl bg-[#0f1524] border border-[#1a2336] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex items-start gap-4">
          {/* Company Avatar */}
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-xl font-extrabold text-white shadow-xl shadow-purple-600/30 shrink-0 mt-1">
            {job.companyName?.[0] || "C"}
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl md:text-2xl font-bold font-display text-white tracking-tight">
                {job.jobTitle}
              </h1>
              <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-purple-950/80 text-purple-300 border border-purple-800/50">
                {job.jobType || "Full-time"}
              </span>
              <span className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                job.applicationStatus === "Interview" || job.applicationStatus === "Interviewing"
                  ? "bg-emerald-950/80 text-emerald-300 border border-emerald-800/50"
                  : job.applicationStatus === "Offer"
                  ? "bg-purple-950/80 text-purple-200 border border-purple-800/50"
                  : job.applicationStatus === "Rejected"
                  ? "bg-rose-950/80 text-rose-300 border border-rose-800/50"
                  : "bg-blue-950/80 text-blue-300 border border-blue-800/50"
              }`}>
                {job.applicationStatus}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 pt-1">
              <span className="font-semibold text-gray-200">{job.companyName}</span>
              {job.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-gray-500" />
                  {job.location}
                </span>
              )}
              {job.companyWebsite && (
                <a
                  href={job.companyWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-purple-400 hover:underline"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Website
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#141b2d] hover:bg-[#1a2336] border border-[#1d273c] text-xs font-semibold text-gray-200 transition"
          >
            <Edit3 className="w-4 h-4 text-purple-400" />
            <span>Edit</span>
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-950/30 hover:bg-rose-950/60 border border-rose-800/40 text-xs font-semibold text-rose-300 transition"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Key Specs Row Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-[#0f1524] border border-[#1a2336] space-y-1">
          <span className="text-[11px] font-medium text-gray-400">Date Applied</span>
          <div className="text-xs font-bold text-white flex items-center gap-1.5 pt-0.5">
            <Calendar className="w-3.5 h-3.5 text-purple-400" />
            <span>{job.dateApplied || "—"}</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0f1524] border border-[#1a2336] space-y-1">
          <span className="text-[11px] font-medium text-gray-400">Platform</span>
          <div className="text-xs font-bold text-white flex items-center gap-1.5 pt-0.5">
            <Globe className="w-3.5 h-3.5 text-indigo-400" />
            <span>{job.platform || "Direct Application"}</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0f1524] border border-[#1a2336] space-y-1">
          <span className="text-[11px] font-medium text-gray-400">Next Follow-up</span>
          <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5 pt-0.5">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{job.nextFollowUpDate || "Not scheduled"}</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0f1524] border border-[#1a2336] space-y-1">
          <span className="text-[11px] font-medium text-gray-400">Response Received</span>
          <div className="text-xs font-bold text-white flex items-center gap-1.5 pt-0.5">
            <span className={`w-2 h-2 rounded-full ${job.responseReceived ? "bg-emerald-500" : "bg-rose-500"}`} />
            <span>{job.responseReceived ? "Yes" : "Awaiting Response"}</span>
          </div>
        </div>
      </div>

      {/* Application Stage Tracker Stepper */}
      <div className="rounded-2xl bg-[#0f1524] border border-[#1a2336] p-6 space-y-4">
        <h3 className="text-sm font-semibold text-white font-display">Application Progress Pipeline</h3>

        <div className="grid grid-cols-5 gap-2 relative">
          {STAGES.map((stage, idx) => {
            const isCompleted = idx < currentStageIndex;
            const isCurrent = idx === currentStageIndex;

            return (
              <div key={stage} className="flex flex-col items-center text-center space-y-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  isCurrent
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-600/40 ring-4 ring-purple-900/40"
                    : isCompleted
                    ? "bg-emerald-600 text-white"
                    : "bg-[#141b2d] border border-[#1d273c] text-gray-500"
                }`}>
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>
                <span className={`text-[11px] font-medium ${isCurrent ? "text-purple-300 font-bold" : isCompleted ? "text-emerald-400" : "text-gray-500"}`}>
                  {stage}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid Content: Overview/Notes & Contact/Task */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Job Specs & Notes */}
        <div className="lg:col-span-2 space-y-6">
          {/* Job Overview Card */}
          <div className="rounded-2xl bg-[#0f1524] border border-[#1a2336] p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white font-display flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-purple-400" />
              <span>Job Overview & Details</span>
            </h3>

            <div className="space-y-3 text-xs text-gray-300 leading-relaxed">
              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#141b2d] border border-[#1d273c]/60">
                <div>
                  <span className="text-gray-400 block text-[11px]">Est. Compensation</span>
                  <span className="font-semibold text-white">{job.salary || "Not disclosed"}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px]">Work Setup</span>
                  <span className="font-semibold text-white">{job.location || "Full Time"}</span>
                </div>
              </div>

              <div>
                <span className="text-gray-400 block font-semibold mb-1">Notes & Highlights:</span>
                <p className="p-3.5 rounded-xl bg-[#141b2d] border border-[#1d273c]/60 text-gray-300 whitespace-pre-wrap">
                  {job.notes || "No initial notes added for this job application."}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Notes & Interview Prep */}
          <div className="rounded-2xl bg-[#0f1524] border border-[#1a2336] p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white font-display flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-400" />
              <span>Interview Notes & Prep Journal</span>
            </h3>

            {/* Note input */}
            <form onSubmit={handleAddNote} className="space-y-2">
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Add a new update, interview takeaway, or prep question..."
                className="w-full bg-[#141b2d] border border-[#1d273c] text-xs text-white placeholder-gray-500 rounded-xl p-3 focus:outline-none focus:border-purple-500 transition"
                rows={3}
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs rounded-xl shadow-md shadow-purple-600/30 transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Add Note</span>
                </button>
              </div>
            </form>

            {/* Saved Notes Feed */}
            <div className="space-y-2.5 pt-2">
              {notesList.map((n, i) => (
                <div key={i} className="p-3 rounded-xl bg-[#141b2d] border border-[#1d273c]/60 text-xs text-gray-300 leading-relaxed">
                  {n}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Recruiter & Task details */}
        <div className="space-y-6">
          {/* Recruiter Details Card */}
          <div className="rounded-2xl bg-[#0f1524] border border-[#1a2336] p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white font-display">Recruiter & Point of Contact</h3>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-900/60 border border-purple-600/40 text-purple-300 font-bold flex items-center justify-center text-sm shrink-0">
                  {job.recruiterName ? job.recruiterName[0] : "R"}
                </div>
                <div>
                  <div className="text-xs font-semibold text-white">{job.recruiterName || "Recruiter / Talent Partner"}</div>
                  <div className="text-[11px] text-gray-400">{job.recruiterEmail || "Email not specified"}</div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#1a2336]">
                {job.recruiterEmail && (
                  <a
                    href={`mailto:${job.recruiterEmail}`}
                    className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#141b2d] hover:bg-[#1a2336] border border-[#1d273c] text-xs font-semibold text-gray-300 transition"
                  >
                    <Mail className="w-3.5 h-3.5 text-purple-400" />
                    <span>Send Email</span>
                  </a>
                )}

                {job.recruiterProfile && (
                  <a
                    href={job.recruiterProfile}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#141b2d] hover:bg-[#1a2336] border border-[#1d273c] text-xs font-semibold text-gray-300 transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
                    <span>View LinkedIn Profile</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Task / Assignment Card */}
          <div className="rounded-2xl bg-[#0f1524] border border-[#1a2336] p-5 space-y-3">
            <h3 className="text-sm font-semibold text-white font-display flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              <span>Task & Assignment Status</span>
            </h3>

            <div className="p-3.5 rounded-xl bg-[#141b2d] border border-[#1d273c]/60 text-xs space-y-1">
              <span className="text-[11px] text-gray-400 block">Current Status:</span>
              <span className="font-semibold text-amber-300 block">{job.taskAssignmentStatus || "No pending assignment"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {modalOpen && (
        <ApplicationModal
          initial={job}
          onSave={handleSaveEdit}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
