'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileText,
  Upload,
  ArrowRight,
  ShieldCheck,
  Building,
  GraduationCap,
  Calendar,
  Sparkles
} from 'lucide-react';
import { InternshipData } from '@/lib/types';

interface InternshipApplicationFormProps {
  internship: InternshipData;
  allInternships?: { id: number; title: string; slug: string }[];
}

export default function InternshipApplicationForm({
  internship,
  allInternships = [],
}: InternshipApplicationFormProps) {
  const [formData, setFormData] = useState({
    internshipId: internship.id,
    fullName: '',
    email: '',
    phone: '',
    college: '',
    qualification: 'B.Tech / B.E.',
    course: 'Computer Engineering / IT',
    graduationYear: '2026',
    skills: '',
    resume: '',
    portfolioUrl: '',
    linkedInUrl: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<any | null>(null);
  const [fileName, setFileName] = useState<string>('');

  // Handle file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validation: Only PDF, DOC, DOCX
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type) && !file.name.match(/\.(pdf|doc|docx)$/i)) {
      setError('Please upload a valid document in PDF or Word format (.pdf, .doc, .docx).');
      return;
    }

    // Size limit: 5MB
    if (file.size > 5 * 1024 * 1024) {
      setError('Resume file size must be less than 5MB.');
      return;
    }

    setError(null);
    setFileName(file.name);

    // Read file as base64 data URL
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        resume: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Frontend validation
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.college.trim()) {
      setError('Please fill in all mandatory fields.');
      setLoading(false);
      return;
    }

    // Phone validation
    const cleanPhone = formData.phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      setLoading(false);
      return;
    }

    // Resume check
    if (!formData.resume) {
      setError('Please upload your resume (PDF/DOCX) or provide a resume link.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/internships/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Failed to submit application.');
      }

      setSubmittedData(result.data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while submitting your application.');
    } finally {
      setLoading(false);
    }
  };

  // If application was successfully created in MySQL, show the confirmation screen
  if (submittedData) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl max-w-2xl mx-auto text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
            Application Received Successfully
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Thank You, {submittedData.fullName}!
          </h2>
          <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Your application for <strong>{internship.title}</strong> has been registered in our database.
          </p>
        </div>

        {/* Application Summary Box */}
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-left space-y-3 text-xs sm:text-sm text-slate-700">
          <div className="flex justify-between pb-2 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Application Reference ID:</span>
            <span className="font-mono font-bold text-[#0B3D91]">ARN-INT-{submittedData.id || Date.now().toString().slice(-6)}</span>
          </div>
          <div className="flex justify-between pb-2 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Applied Internship:</span>
            <span className="font-semibold text-slate-900">{internship.title}</span>
          </div>
          <div className="flex justify-between pb-2 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Registered Email:</span>
            <span className="font-semibold text-slate-900">{submittedData.email}</span>
          </div>
          <div className="flex justify-between pb-2 border-b border-slate-200">
            <span className="text-slate-500 font-medium">Mobile Number:</span>
            <span className="font-semibold text-slate-900">{submittedData.phone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 font-medium">Application Status:</span>
            <span className="font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full text-xs">
              Under Review
            </span>
          </div>
        </div>

        {/* What Happens Next */}
        <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-left space-y-2 text-xs text-[#0B3D91]">
          <div className="font-bold flex items-center">
            <Sparkles className="w-4 h-4 mr-1 text-[#EF4444]" />
            What Happens Next?
          </div>
          <p className="text-slate-600">
            1. Our technical evaluation panel will review your resume and qualification credentials.
          </p>
          <p className="text-slate-600">
            2. Shortlisted applicants will receive a brief coding task / video screening invite via email within 3 to 5 business days.
          </p>
        </div>

        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link
            href="/internship-list"
            className="px-6 py-3 rounded-xl bg-[#0B3D91] hover:bg-[#082965] text-white font-bold text-xs shadow-md transition-all inline-flex items-center"
          >
            <span>Explore Other Internships</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 flex items-start space-x-3 text-xs animate-in fade-in">
          <AlertCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-sm">Submission Error</div>
            <div>{error}</div>
          </div>
        </div>
      )}

      {/* Internship Selection Header Card */}
      <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0B3D91]">
            Selected Opportunity
          </span>
          <div className="text-sm font-bold text-slate-900 mt-0.5">
            {internship.title}
          </div>
          <div className="text-xs text-slate-500">
            {internship.duration} &bull; {internship.mode} &bull; {internship.location}
          </div>
        </div>

        {allInternships && allInternships.length > 1 && (
          <div className="shrink-0">
            <select
              value={formData.internshipId}
              onChange={(e) => setFormData({ ...formData, internshipId: Number(e.target.value) })}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            >
              {allInternships.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Personal Info Grid */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100 flex items-center">
          <GraduationCap className="w-4 h-4 mr-2 text-[#0B3D91]" />
          1. Applicant Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Full Name <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder="e.g. Rahul Sharma"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Email Address <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="rahul@example.com"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
            <span className="text-[10px] text-slate-400 mt-1 block">
              Used to prevent duplicate applications and receive interview invites.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Mobile Number (WhatsApp) <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              College / University Name <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.college}
              onChange={(e) => setFormData({ ...formData, college: e.target.value })}
              placeholder="e.g. Gujarat Technological University (GTU)"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>
        </div>
      </div>

      {/* Academic Credentials */}
      <div className="space-y-4 pt-2">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100 flex items-center">
          <Calendar className="w-4 h-4 mr-2 text-[#EF4444]" />
          2. Academic Credentials & Graduation
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Current Qualification
            </label>
            <select
              value={formData.qualification}
              onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
              className="w-full px-3 py-3 rounded-xl border border-slate-300 text-xs bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            >
              <option>B.Tech / B.E.</option>
              <option>BCA</option>
              <option>MCA</option>
              <option>Diploma in Engineering</option>
              <option>B.Sc (IT / Computer Science)</option>
              <option>M.Sc (IT / Computer Science)</option>
              <option>Other / Self-Taught</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Course / Branch
            </label>
            <select
              value={formData.course}
              onChange={(e) => setFormData({ ...formData, course: e.target.value })}
              className="w-full px-3 py-3 rounded-xl border border-slate-300 text-xs bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            >
              <option>Computer Engineering / IT</option>
              <option>Artificial Intelligence & Data Science</option>
              <option>Electronics & Communication</option>
              <option>Mechanical / Other Engineering</option>
              <option>General Computer Applications</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Graduation Year
            </label>
            <select
              value={formData.graduationYear}
              onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
              className="w-full px-3 py-3 rounded-xl border border-slate-300 text-xs bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            >
              <option>2027 (Future Grad)</option>
              <option>2026 (Final Year)</option>
              <option>2025 (Recent Grad)</option>
              <option>2024</option>
              <option>2023 or Earlier</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Key Technical Skills <span className="text-[#EF4444]">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.skills}
            onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
            placeholder="e.g. JavaScript, React, Python, HTML/CSS, Git, MySQL"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
          />
        </div>
      </div>

      {/* Resume Upload & Profile Links */}
      <div className="space-y-4 pt-2">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 pb-2 border-b border-slate-100 flex items-center">
          <Upload className="w-4 h-4 mr-2 text-emerald-600" />
          3. Resume Upload & Portfolio
        </h3>

        {/* Resume Drag & Drop / Input */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Upload Resume / CV (PDF / DOCX, max 5MB) <span className="text-[#EF4444]">*</span>
          </label>
          <div className="border-2 border-dashed border-slate-300 hover:border-[#0B3D91] rounded-2xl p-6 text-center transition-colors bg-slate-50/50">
            <input
              type="file"
              id="resume-file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="hidden"
            />
            <label htmlFor="resume-file" className="cursor-pointer space-y-2 block">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0B3D91] mx-auto flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-slate-800">
                {fileName ? (
                  <span className="text-emerald-700 font-bold">{fileName} (Attached)</span>
                ) : (
                  <span>Click to browse and upload your resume</span>
                )}
              </div>
              <p className="text-[11px] text-slate-400">PDF, DOC, or DOCX up to 5MB</p>
            </label>
          </div>

          {/* Or Provide Google Drive / Cloud Link */}
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[11px] text-slate-400">Or enter Drive / Dropbox URL:</span>
            <input
              type="url"
              value={fileName ? '' : formData.resume}
              onChange={(e) => setFormData({ ...formData, resume: e.target.value })}
              placeholder="https://drive.google.com/..."
              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#0B3D91]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Portfolio / GitHub URL (Optional)
            </label>
            <input
              type="url"
              value={formData.portfolioUrl}
              onChange={(e) => setFormData({ ...formData, portfolioUrl: e.target.value })}
              placeholder="https://github.com/yourhandle"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              LinkedIn Profile URL (Optional)
            </label>
            <input
              type="url"
              value={formData.linkedInUrl}
              onChange={(e) => setFormData({ ...formData, linkedInUrl: e.target.value })}
              placeholder="https://linkedin.com/in/yourprofile"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Brief Introduction / Why Aarnik Technology?
          </label>
          <textarea
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Tell us briefly about your primary technology passion, projects built, or internship goals..."
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
          />
        </div>
      </div>

      {/* Assurance and Submit */}
      <div className="pt-4 border-t border-slate-100 space-y-4">
        <div className="flex items-start space-x-2.5 text-xs text-slate-500">
          <ShieldCheck className="w-4 h-4 text-[#0B3D91] shrink-0 mt-0.5" />
          <span>
            By submitting, you confirm that all provided academic details are accurate. Aarnik Technology strictly respects candidate privacy and never shares your information.
          </span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold text-base shadow-lg shadow-red-500/20 hover:shadow-red-500/35 transition-all disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              <span>Verifying & Saving Application...</span>
            </>
          ) : (
            <>
              <span>Submit Formal Application</span>
              <Send className="w-4 h-4 ml-2" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

