export const JOB_TYPES = ["Full-time", "Part-time", "Internship", "Contract"];

export const PLATFORMS = ["LinkedIn", "Company Website", "Discord", "Referral", "Indeed", "Other"];

export const STATUSES = [
  "Applied",
  "Interviewing",
  "Offer",
  "Rejected",
  "Ghosted",
  "Withdrawn",
];

export const STATUS_STYLES = {
  Applied: "bg-amber-light text-amber",
  Interviewing: "bg-teal-light text-teal",
  Offer: "bg-teal text-paper",
  Rejected: "bg-rust-light text-rust",
  Ghosted: "bg-ink/10 text-ink/60",
  Withdrawn: "bg-ink/10 text-ink/60",
};

export const EMPTY_APPLICATION = {
  companyName: "",
  companyWebsite: "",
  jobTitle: "",
  jobType: "Full-time",
  location: "",
  platform: "LinkedIn",
  dateApplied: "",
  recruiterName: "",
  recruiterProfile: "",
  recruiterEmail: "",
  applicationStatus: "Applied",
  responseReceived: false,
  responseDate: "",
  taskAssignmentStatus: "",
  nextFollowUpDate: "",
  reminderDate: "",
  reminderNote: "",
  notes: "",
};
