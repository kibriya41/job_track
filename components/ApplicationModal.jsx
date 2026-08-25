"use client";

import { useState } from "react";
import { JOB_TYPES, PLATFORMS, STATUSES } from "@/lib/constants";
import { X } from "lucide-react";

function Field({ label, children }) {
  return (
    <label className="block text-left">
      <span className="block text-xs font-semibold text-gray-300 mb-1.5">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl bg-[#141b2d] border border-[#1d273c] px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition";

export default function ApplicationModal({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const todayStr = new Date().toISOString().slice(0, 10);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.companyName || !form.jobTitle) {
      setError("Company name and job title are required.");
      return;
    }

    if (form.reminderDate && form.reminderDate.slice(0, 10) < todayStr) {
      setError("Reminder date cannot be in the past.");
      return;
    }

    setSaving(true);
    try {
      await onSave(form);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-[#0f1524] border border-[#1a2336] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-1 rounded-lg text-gray-400 hover:text-white hover:bg-[#1a2336] transition"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-display text-lg font-bold text-white mb-6">
          {initial?._id ? "Edit Application" : "Add New Application"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Company Name">
              <input
                className={inputClass}
                value={form.companyName}
                onChange={(e) => update("companyName", e.target.value)}
                placeholder="e.g. Byte Innovations"
              />
            </Field>
            <Field label="Company Website">
              <input
                className={inputClass}
                value={form.companyWebsite}
                onChange={(e) => update("companyWebsite", e.target.value)}
                placeholder="https://"
              />
            </Field>
            <Field label="Job Title">
              <input
                className={inputClass}
                value={form.jobTitle}
                onChange={(e) => update("jobTitle", e.target.value)}
                placeholder="e.g. Software Engineer"
              />
            </Field>
            <Field label="Job Type">
              <select
                className={inputClass}
                value={form.jobType}
                onChange={(e) => update("jobType", e.target.value)}
              >
                {JOB_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Location">
              <input
                className={inputClass}
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                placeholder="e.g. Remote / New York"
              />
            </Field>
            <Field label="Platform">
              <select
                className={inputClass}
                value={form.platform}
                onChange={(e) => update("platform", e.target.value)}
              >
                {PLATFORMS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </Field>
            <Field label="Date Applied">
              <input
                type="date"
                className={inputClass}
                value={form.dateApplied?.slice(0, 10) || ""}
                onChange={(e) => update("dateApplied", e.target.value)}
              />
            </Field>
            <Field label="Application Status">
              <select
                className={inputClass}
                value={form.applicationStatus}
                onChange={(e) => update("applicationStatus", e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Recruiter Name">
              <input
                className={inputClass}
                value={form.recruiterName}
                onChange={(e) => update("recruiterName", e.target.value)}
              />
            </Field>
            <Field label="Recruiter Email">
              <input
                className={inputClass}
                value={form.recruiterEmail}
                onChange={(e) => update("recruiterEmail", e.target.value)}
              />
            </Field>
            <Field label="Response Received">
              <select
                className={inputClass}
                value={form.responseReceived ? "yes" : "no"}
                onChange={(e) => update("responseReceived", e.target.value === "yes")}
              >
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </Field>
            <Field label="Next Follow-up Date">
              <input
                type="date"
                className={inputClass}
                value={form.nextFollowUpDate?.slice(0, 10) || ""}
                onChange={(e) => update("nextFollowUpDate", e.target.value)}
              />
            </Field>
          </div>

          {/* Interactive Calendar Reminder Section */}
          <div className="p-4 rounded-2xl bg-[#141b2d]/80 border border-purple-900/40 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-purple-950 flex items-center justify-center border border-purple-800/50">
                  <span className="text-xs">📅</span>
                </div>
                <span className="text-xs font-bold text-white">Interactive Calendar Reminder Date</span>
              </div>
              <span className="text-[10px] text-purple-300 font-semibold px-2 py-0.5 bg-purple-950/80 rounded-md border border-purple-800/40">
                Auto-schedules in Calendar
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Field label="Notice / Reminder Date">
                <input
                  type="date"
                  min={todayStr}
                  className={inputClass}
                  value={form.reminderDate?.slice(0, 10) || ""}
                  onChange={(e) => {
                    const selectedVal = e.target.value;
                    update("reminderDate", selectedVal);
                    // Pre-fill note if empty
                    if (selectedVal && !form.reminderNote) {
                      const comp = form.companyName || "Company";
                      const role = form.jobTitle || "Role";
                      update("reminderNote", `Follow up on ${comp} - ${role}`);
                    }
                  }}
                />
              </Field>

              <Field label="Reminder Note / Action Item">
                <input
                  className={inputClass}
                  value={form.reminderNote || ""}
                  onChange={(e) => update("reminderNote", e.target.value)}
                  placeholder={
                    form.companyName
                      ? `Follow up on ${form.companyName}`
                      : "e.g. Follow up on Application"
                  }
                />
              </Field>
            </div>
            <p className="text-[11px] text-gray-400">
              Setting a reminder date will automatically create a synchronized reminder note in your Calendar page.
            </p>
          </div>

          <Field label="General Notes & Details">
            <textarea
              className={inputClass}
              rows={3}
              value={form.notes || ""}
              onChange={(e) => update("notes", e.target.value)}
              placeholder="Add interview notes, preparation details, or compensation info..."
            />
          </Field>

          {error && <p className="text-xs text-rose-400 font-medium">{error}</p>}

          <div className="flex justify-end gap-3 pt-4 border-t border-[#1a2336]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-300 hover:bg-[#1a2336] transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/30 disabled:opacity-50 transition"
            >
              {saving ? "Saving…" : "Save Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

