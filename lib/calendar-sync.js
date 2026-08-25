export const CALENDAR_STORAGE_KEY = "jobtrack_public_calendar_notes";

/**
 * Normalizes a date string or object to YYYY-MM-DD
 */
export function formatToDateKey(dateInput) {
  if (!dateInput) return null;
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return null;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Retrieves all calendar date notes from localStorage
 */
export function getCalendarNotes() {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(CALENDAR_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (_) {
    return {};
  }
}

/**
 * Saves all calendar date notes to localStorage and dispatches a storage event
 */
export function setCalendarNotes(notesMap) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CALENDAR_STORAGE_KEY, JSON.stringify(notesMap));
    // Dispatch local custom event so active calendar pages can instantly react
    window.dispatchEvent(new CustomEvent("calendar_notes_updated", { detail: notesMap }));
  } catch (_) {}
}

/**
 * Synchronizes an application reminder with the calendar:
 * - If application has a reminderDate, creates or updates a calendar note with jobApplicationId link.
 * - If application had a reminder before and it's removed or date changed, cleans up old date note.
 */
export function syncApplicationReminder(application) {
  if (!application || (!application._id && !application.id)) return;
  const appId = application._id || application.id;
  const notesMap = getCalendarNotes();

  // 1. Remove any existing calendar note linked to this application across all dates
  for (const dateKey of Object.keys(notesMap)) {
    if (Array.isArray(notesMap[dateKey])) {
      const filtered = notesMap[dateKey].filter((n) => n.jobApplicationId !== appId);
      if (filtered.length > 0) {
        notesMap[dateKey] = filtered;
      } else {
        delete notesMap[dateKey];
      }
    }
  }

  // 2. If a new reminderDate is specified, add the linked calendar note
  const reminderDateKey = formatToDateKey(application.reminderDate);
  if (reminderDateKey) {
    const noteText = application.reminderNote?.trim() || 
      `Follow up on ${application.companyName || "Application"} - ${application.jobTitle || "Role"}`;
    
    const newNote = {
      id: `app-reminder-${appId}-${Date.now()}`,
      jobApplicationId: appId,
      text: noteText,
      tag: "Follow-up",
      companyName: application.companyName,
      jobTitle: application.jobTitle,
      createdAt: new Date().toISOString(),
    };

    const existingDayNotes = notesMap[reminderDateKey] || [];
    notesMap[reminderDateKey] = [...existingDayNotes, newNote];
  }

  setCalendarNotes(notesMap);
}

/**
 * Removes any calendar reminder note associated with a deleted application
 */
export function removeApplicationReminder(applicationId) {
  if (!applicationId) return;
  const notesMap = getCalendarNotes();
  let modified = false;

  for (const dateKey of Object.keys(notesMap)) {
    if (Array.isArray(notesMap[dateKey])) {
      const filtered = notesMap[dateKey].filter((n) => n.jobApplicationId !== applicationId);
      if (filtered.length !== notesMap[dateKey].length) {
        modified = true;
        if (filtered.length > 0) {
          notesMap[dateKey] = filtered;
        } else {
          delete notesMap[dateKey];
        }
      }
    }
  }

  if (modified) {
    setCalendarNotes(notesMap);
  }
}
