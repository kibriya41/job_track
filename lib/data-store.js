import { api } from "@/lib/api";

export const INITIAL_DEMO_APPLICATIONS = [
  {
    _id: "demo-1",
    companyName: "Byte Innovations",
    jobTitle: "Software Engineering Intern",
    jobType: "Internship",
    location: "San Francisco, CA (Hybrid)",
    platform: "LinkedIn",
    dateApplied: "2026-08-17",
    applicationStatus: "Applied",
    nextFollowUpDate: "2026-08-30",
    reminderDate: "2026-08-30",
    reminderNote: "Follow up on Byte Innovations - Software Engineering Intern",
    responseReceived: false,
    salary: "$45 - $55 / hour",
    notes: "Applied via LinkedIn Easy Apply. Reached out to engineering manager.",
    recruiterName: "Sarah Jenkins",
    recruiterEmail: "s.jenkins@byteinnovations.example.com",
    taskAssignmentStatus: "Pending Code Review",
  },
  {
    _id: "demo-2",
    companyName: "GenAI Labs",
    jobTitle: "Full Stack Developer",
    jobType: "Full-time",
    location: "Remote (US/Canada)",
    platform: "Company Website",
    dateApplied: "2026-08-20",
    applicationStatus: "Applied",
    nextFollowUpDate: "2026-08-29",
    reminderDate: "2026-08-29",
    reminderNote: "Follow up on GenAI Labs - Full Stack Developer",
    responseReceived: false,
    salary: "$130,000 - $155,000 / year",
    notes: "Submitted custom cover letter emphasizing Next.js & React.",
    recruiterName: "Alex Rivera",
    recruiterEmail: "alex.rivera@genailabs.example.com",
    taskAssignmentStatus: "Not Assigned",
  },
  {
    _id: "demo-3",
    companyName: "Ryven",
    jobTitle: "MERN Stack Intern",
    jobType: "Internship",
    location: "Remote",
    platform: "LinkedIn",
    dateApplied: "2026-08-21",
    applicationStatus: "Applied",
    nextFollowUpDate: "2026-09-02",
    responseReceived: false,
    salary: "$35 - $45 / hour",
    notes: "Completed initial screening questionnaire.",
    recruiterName: "Liam Vance",
    recruiterEmail: "liam@ryven.example.com",
    taskAssignmentStatus: "Not Assigned",
  },
  {
    _id: "demo-4",
    companyName: "Acme Corp",
    jobTitle: "Frontend Developer",
    jobType: "Full-time",
    location: "New York, NY (On-site)",
    platform: "Referral",
    dateApplied: "2026-08-10",
    applicationStatus: "Interview",
    nextFollowUpDate: "2026-08-28",
    reminderDate: "2026-08-28",
    reminderNote: "Technical interview round 2 prep for Acme Corp",
    responseReceived: true,
    salary: "$120,000 - $140,000 / year",
    notes: "Technical interview round 2 scheduled for Aug 28 at 2:00 PM EST.",
    recruiterName: "Michael Chang",
    recruiterEmail: "m.chang@acme.example.com",
    taskAssignmentStatus: "Completed Take-home Project",
  },
  {
    _id: "demo-5",
    companyName: "TechNova Ltd.",
    jobTitle: "Backend Developer",
    jobType: "Full-time",
    location: "Austin, TX (Remote)",
    platform: "Company Website",
    dateApplied: "2026-08-05",
    applicationStatus: "Interview",
    nextFollowUpDate: "2026-08-27",
    responseReceived: true,
    salary: "$125,000 - $145,000 / year",
    notes: "System design round on Aug 27.",
    recruiterName: "Jessica Lee",
    recruiterEmail: "jessica@technova.example.com",
    taskAssignmentStatus: "Pending Evaluation",
  },
  {
    _id: "demo-6",
    companyName: "Zillion Tech",
    jobTitle: "Software Engineer",
    jobType: "Full-time",
    location: "Seattle, WA (On-site)",
    platform: "Indeed",
    dateApplied: "2026-07-28",
    applicationStatus: "Assignment",
    nextFollowUpDate: "2026-08-26",
    responseReceived: true,
    salary: "$115,000 - $135,000 / year",
    notes: "Working on take-home coding assignment.",
    recruiterName: "David Miller",
    recruiterEmail: "david@zilliontech.example.com",
    taskAssignmentStatus: "In Progress",
  },
  {
    _id: "demo-7",
    companyName: "XpeedStudio",
    jobTitle: "Junior Developer",
    jobType: "Internship",
    location: "Dhaka, Bangladesh",
    platform: "LinkedIn",
    dateApplied: "2026-07-20",
    applicationStatus: "Rejected",
    nextFollowUpDate: "—",
    responseReceived: true,
    salary: "$30,000 - $40,000 / year",
    notes: "Position filled internally.",
    recruiterName: "Tanvir Rahman",
    recruiterEmail: "tanvir@xpeedstudio.example.com",
    taskAssignmentStatus: "Closed",
  },
  {
    _id: "demo-8",
    companyName: "SoftVerse",
    jobTitle: "DevOps Engineer",
    jobType: "Full-time",
    location: "Remote",
    platform: "Company Website",
    dateApplied: "2026-07-15",
    applicationStatus: "Rejected",
    nextFollowUpDate: "—",
    responseReceived: true,
    salary: "$110,000 - $130,000 / year",
    notes: "Received standard rejection notification.",
    recruiterName: "Elena Rostova",
    recruiterEmail: "elena@softverse.example.com",
    taskAssignmentStatus: "Closed",
  },
];

const LOCAL_STORAGE_KEY = "jobtrack_applications_store";

export function getStoredApplications() {
  if (typeof window === "undefined") return INITIAL_DEMO_APPLICATIONS;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {}
  return INITIAL_DEMO_APPLICATIONS;
}

export function saveStoredApplications(apps) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(apps));
    window.dispatchEvent(new CustomEvent("applications_data_updated", { detail: apps }));
  } catch (_) {}
}

export async function fetchAllApplications() {
  try {
    const backendData = await api.list();
    if (Array.isArray(backendData) && backendData.length > 0) {
      saveStoredApplications(backendData);
      return backendData;
    }
  } catch (_) {}
  return getStoredApplications();
}

export function calculateApplicationMetrics(applications = []) {
  const total = applications.length;
  let waiting = 0;
  let interviews = 0;
  let offers = 0;
  let rejected = 0;
  let assignments = 0;
  let responseReceivedCount = 0;

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  let thisMonthCount = 0;
  let followUpsDueCount = 0;
  let overdueFollowUpsCount = 0;

  const todayStr = now.toISOString().slice(0, 10);

  for (const app of applications) {
    const status = (app.applicationStatus || "").toLowerCase();
    if (status === "applied") waiting++;
    else if (status === "interview" || status === "interviewing") interviews++;
    else if (status === "offer" || status === "offered") offers++;
    else if (status === "rejected") rejected++;
    else if (status === "assignment") assignments++;

    if (app.responseReceived || status === "interview" || status === "offer" || status === "assignment") {
      responseReceivedCount++;
    }

    if (app.dateApplied) {
      const d = new Date(app.dateApplied);
      if (!isNaN(d.getTime()) && d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
        thisMonthCount++;
      }
    }

    const followDate = app.nextFollowUpDate || app.reminderDate;
    if (followDate && followDate !== "—") {
      const fd = new Date(followDate);
      if (!isNaN(fd.getTime())) {
        const dateStr = fd.toISOString().slice(0, 10);
        if (dateStr < todayStr && status !== "rejected" && status !== "offer") {
          overdueFollowUpsCount++;
        } else if (status !== "rejected" && status !== "offer") {
          followUpsDueCount++;
        }
      }
    }
  }

  const responseRate = total > 0 ? ((responseReceivedCount / total) * 100).toFixed(1) : "0.0";
  const interviewRate = total > 0 ? ((interviews / total) * 100).toFixed(1) : "0.0";
  const offerRate = total > 0 ? ((offers / total) * 100).toFixed(1) : "0.0";

  return {
    total,
    waiting,
    interviews,
    offers,
    rejected,
    assignments,
    responseReceivedCount,
    thisMonthCount: thisMonthCount || total,
    followUpsDueCount,
    overdueFollowUpsCount,
    responseRate: parseFloat(responseRate),
    interviewRate: parseFloat(interviewRate),
    offerRate: parseFloat(offerRate),
  };
}
