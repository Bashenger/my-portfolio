"use client";

import { useState } from "react";
import {
  Mail,
  Send,
  Github,
  Linkedin,
  Terminal,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Sparkles,
  MessageSquare,
  User,
  Layers,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const directEmail = "akpv.junnu@gmail.com";

  const validateField = (field, value) => {
    let newErrors = { ...errors };

    switch (field) {
      case "name":
        if (!value.trim()) {
          newErrors.name = "Name is required.";
        } else if (value.trim().length < 2) {
          newErrors.name = "Name must be at least 2 characters.";
        } else {
          delete newErrors.name;
        }
        break;

      case "email":
        if (!value.trim()) {
          newErrors.email = "Email address is required.";
        } else if (!emailRegex.test(value.trim())) {
          newErrors.email = "Enter a valid email address (e.g. user@domain.com).";
        } else {
          delete newErrors.email;
        }
        break;

      case "subject":
        if (!value.trim()) {
          newErrors.subject = "Subject is required.";
        } else {
          delete newErrors.subject;
        }
        break;

      case "message":
        if (!value.trim()) {
          newErrors.message = "Message cannot be blank.";
        } else if (value.trim().length < 10) {
          newErrors.message = "Message must be at least 10 characters.";
        } else {
          delete newErrors.message;
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(directEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Final validation check
    const currentErrors = {};
    if (!formData.name.trim()) currentErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      currentErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      currentErrors.email = "Please provide a valid email format.";
    }
    if (!formData.subject.trim()) currentErrors.subject = "Subject is required.";
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      currentErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(currentErrors);

    if (Object.keys(currentErrors).length === 0) {
      setIsSubmitting(true);
      // Simulate API submission latency
      setTimeout(() => {
        setIsSubmitting(false);
        setShowSuccessModal(true);
      }, 1000);
    }
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", subject: "", message: "" });
    setErrors({});
    setShowSuccessModal(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">
      {/* Header */}
      <div className="space-y-3 border-b border-neutral-800/80 pb-6">
        <div className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#DFFF00]" />
          <span>// 05. TELEMETRY_DISPATCH</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-100">
          Let&apos;s Connect
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-sans max-w-2xl">
          Transmit a message directly into my inbox or reach out via external communication protocols. All inquiries are answered promptly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Direct Links & Info */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-[#111116]/85 border border-neutral-800/80 backdrop-blur-xl space-y-5">
            <h2 className="text-base font-bold text-neutral-100 font-mono flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#DFFF00]" />
              <span>DIRECT_CHANNELS</span>
            </h2>

            {/* Copyable Email Box */}
            <div className="p-4 rounded-xl bg-black/50 border border-neutral-800 space-y-2">
              <span className="text-[10px] font-mono text-neutral-500 uppercase">
                PRIMARY EMAIL
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-neutral-200 truncate">
                  {directEmail}
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-md bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-[#DFFF00] transition-colors"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[#DFFF00]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              {copiedEmail && (
                <div className="text-[10px] font-mono text-[#DFFF00] flex items-center gap-1 animate-in fade-in">
                  <CheckCircle2 className="w-3 h-3" /> Copied to clipboard!
                </div>
              )}
            </div>

            {/* Social Anchor Buttons */}
            <div className="space-y-2.5 pt-2">
              <a
                href="https://github.com/Bashenger"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-[#00F0FF]/50 text-xs font-mono text-neutral-300 hover:text-neutral-100 flex items-center justify-between group transition-all"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-[#DFFF00]" />
                  <span>github.com/Bashenger</span>
                </span>
                <span className="text-[#00F0FF] group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/akpvenna/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-[#00F0FF]/50 text-xs font-mono text-neutral-300 hover:text-neutral-100 flex items-center justify-between group transition-all"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-[#00F0FF]" />
                  <span>linkedin.com/in/akpvenna</span>
                </span>
                <span className="text-[#00F0FF] group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>

            {/* Availability Widget */}
            <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800/80 space-y-2 text-xs font-mono">
              <div className="text-neutral-500 uppercase text-[10px]">
                DISPATCH TIME
              </div>
              <p className="text-neutral-300 leading-relaxed font-sans text-xs">
                Typical response window is under 24 hours during standard UTC+5:30 operational hours.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="md:col-span-2">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-8 rounded-2xl bg-[#111116]/90 border border-neutral-800/80 backdrop-blur-xl space-y-6"
          >
            <div className="flex items-center justify-between border-b border-neutral-800/80 pb-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#DFFF00]" />
                <h2 className="text-lg font-bold text-neutral-100">
                  Send Message
                </h2>
              </div>
              <span className="text-xs font-mono text-neutral-500">
                SSL_ENCRYPTED
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name Field */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono text-neutral-300 uppercase">
                  Name / Entity *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Mercer"
                    className={`w-full px-4 py-3 rounded-xl bg-black/60 border text-sm text-neutral-100 placeholder-neutral-600 focus:outline-none transition-all ${
                      errors.name
                        ? "border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        : "border-neutral-800 focus:border-[#DFFF00] focus:shadow-[0_0_15px_rgba(223,255,0,0.2)]"
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="text-[11px] font-mono text-red-400 flex items-center gap-1 animate-in fade-in">
                    <AlertCircle className="w-3 h-3" /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-1.5">
                <label className="block text-xs font-mono text-neutral-300 uppercase">
                  Email Address *
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. alex@enterprise.com"
                    className={`w-full px-4 py-3 rounded-xl bg-black/60 border text-sm text-neutral-100 placeholder-neutral-600 focus:outline-none transition-all ${
                      errors.email
                        ? "border-red-500/80 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        : "border-neutral-800 focus:border-[#00F0FF] focus:shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-[11px] font-mono text-red-400 flex items-center gap-1 animate-in fade-in">
                    <AlertCircle className="w-3 h-3" /> {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Subject Field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-mono text-neutral-300 uppercase">
                Subject / Objective *
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Engineering Project Inquiry / Architecture Discussion"
                className={`w-full px-4 py-3 rounded-xl bg-black/60 border text-sm text-neutral-100 placeholder-neutral-600 focus:outline-none transition-all ${
                  errors.subject
                    ? "border-red-500/80 focus:border-red-500"
                    : "border-neutral-800 focus:border-[#DFFF00] focus:shadow-[0_0_15px_rgba(223,255,0,0.2)]"
                }`}
              />
              {errors.subject && (
                <p className="text-[11px] font-mono text-red-400 flex items-center gap-1 animate-in fade-in">
                  <AlertCircle className="w-3 h-3" /> {errors.subject}
                </p>
              )}
            </div>

            {/* Message Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-mono text-neutral-300 uppercase">
                  Detailed Message *
                </label>
                <span className="text-[10px] font-mono text-neutral-500">
                  {formData.message.length} CHARS
                </span>
              </div>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="State project requirements, scope, timelines, or consultation objectives..."
                className={`w-full px-4 py-3 rounded-xl bg-black/60 border text-sm text-neutral-100 placeholder-neutral-600 focus:outline-none transition-all resize-none ${
                  errors.message
                    ? "border-red-500/80 focus:border-red-500"
                    : "border-neutral-800 focus:border-[#00F0FF] focus:shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                }`}
              />
              {errors.message && (
                <p className="text-[11px] font-mono text-red-400 flex items-center gap-1 animate-in fade-in">
                  <AlertCircle className="w-3 h-3" /> {errors.message}
                </p>
              )}
            </div>

            {/* Form Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-mono text-neutral-500">
                // FIELDS WITH * ARE MANDATORY
              </span>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-mono text-xs font-bold bg-[#DFFF00] text-black hover:shadow-[0_0_25px_rgba(223,255,0,0.5)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span>TRANSMITTING...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>DISPATCH_MESSAGE()</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="max-w-md w-full p-6 sm:p-8 rounded-2xl bg-[#111116] border border-[#DFFF00]/50 shadow-[0_0_40px_rgba(223,255,0,0.25)] space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-xl bg-[#DFFF00]/10 border border-[#DFFF00]/40 flex items-center justify-center text-[#DFFF00] mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div className="text-center space-y-2">
              <span className="font-mono text-xs text-[#00F0FF] uppercase tracking-wider">
                TRANSMISSION // 200 OK
              </span>
              <h3 className="text-xl font-bold text-neutral-100">
                Message Received
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Thank you, <span className="text-neutral-100 font-semibold">{formData.name}</span>. Your dispatch has been buffered and acknowledged.
              </p>
            </div>

            {/* Receipt metadata preview */}
            <div className="p-3.5 rounded-xl bg-black/60 border border-neutral-800 text-[11px] font-mono space-y-1.5 text-neutral-400">
              <div className="flex justify-between">
                <span className="text-neutral-500">RECIPIENT:</span>
                <span className="text-[#DFFF00]">aditya.venna.dev</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">SUBJECT:</span>
                <span className="text-neutral-200 truncate max-w-[180px]">{formData.subject}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">TIMESTAMP:</span>
                <span>{new Date().toLocaleTimeString()}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-3 rounded-xl font-mono text-xs font-bold bg-[#00F0FF] text-black hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all"
            >
              DISMISS_CONFIRMATION()
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
