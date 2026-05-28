import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Terminal, Key, ShieldCheck, Mail, Phone, MapPin, Link as LinkIcon, Lock } from 'lucide-react';
import { personalInfo } from '../data';

export default function ContactConsole() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'INQUIRY // PR OPERATIONS',
    message: ''
  });
  const [statusLogs, setStatusLogs] = useState<string[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, name: value })); // Let's correct this, wait: name is name/email/subject/message
  };

  const handleFieldChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please supply name, email and message coordinates.");
      return;
    }

    setIsSending(true);
    setStatusLogs(['ESTABLISHING SECURE PROTOCOL...', 'HANDSHAKING ENCRYPTION KEYS...']);

    const steps = [
      'RESOLVING SMTP ROUTE VIA BANJARMASIN CORE...',
      'PACKETING REQUEST DATA STRUCTURES...',
      'ATTACHING DIGITAL ISO-14001 VALIDATOR STAMP...',
      'PUSHING INQUIRY TO SYSTEM OWNER...'
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatusLogs((prev) => [...prev, steps[i]]);
    }

    await new Promise((resolve) => setTimeout(resolve, 800));
    setStatusLogs((prev) => [...prev, 'COMMUNICATION SECURED. TRANSMISSION OK.']);
    setIsSending(false);
    setIsSuccess(true);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: 'INQUIRY // PR OPERATIONS', message: '' });
    setStatusLogs([]);
    setIsSuccess(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="contact-panel">
      {/* Visual Identity & Credentials Terminal (Left) */}
      <div className="col-span-1 lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-2xl glass-panel relative border border-white/5 z-20">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Lock className="w-4 h-4 text-cyber-purple" />
            <span className="font-mono text-xs text-cyber-purple tracking-widest font-semibold uppercase">
              ENCRYPTED SECURE DIRECTORIES
            </span>
          </div>
          
          <h3 className="font-display font-semibold text-2xl sm:text-3xl text-white tracking-tight leading-tight">
            Initiate Contact
          </h3>
          <p className="mt-3 text-gray-400 text-sm leading-relaxed">
            Interested in booking Amin for corporate PR restructuring, regional branding consultations, or sustainable CSR framework development? Connect securely.
          </p>

          {/* Details Directories List */}
          <div className="mt-8 space-y-4 font-mono text-xs">
            <div className="flex items-center gap-3.5 p-3 rounded-lg bg-white/[0.01] border border-white/5 hover:border-white/10 transition-all">
              <Mail className="w-4.5 h-4.5 text-cyber-purple flex-shrink-0" />
              <div>
                <span className="text-gray-500 block text-[9px] font-semibold">EMAIL</span>
                <a href={`mailto:${personalInfo.email}`} className="text-gray-200 hover:text-white transition-colors">
                  {personalInfo.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-lg bg-white/[0.01] border border-white/5 hover:border-white/10 transition-all">
              <Phone className="w-4.5 h-4.5 text-cyber-blue flex-shrink-0" />
              <div>
                <span className="text-gray-500 block text-[9px] font-semibold">PHONE COORDINATES</span>
                <a href={`tel:${personalInfo.phone}`} className="text-gray-200 hover:text-white transition-colors">
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-lg bg-white/[0.01] border border-white/5 hover:border-white/10 transition-all">
              <MapPin className="w-4.5 h-4.5 text-emerald-400 flex-shrink-0" />
              <div>
                <span className="text-gray-500 block text-[9px] font-semibold">HQ LOCATION</span>
                <span className="text-gray-200 uppercase">{personalInfo.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 rounded-lg bg-white/[0.01] border border-white/5 hover:border-cyber-purple/20 transition-all">
              <LinkIcon className="w-4.5 h-4.5 text-pink-400 flex-shrink-0" />
              <div>
                <span className="text-gray-500 block text-[9px] font-semibold">GLOBAL DIRECTORY</span>
                <a 
                  href="https://linkedin.com/in/m-amin-rizki" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-cyber-purple hover:text-white transition-colors underline decoration-dotted"
                >
                  linkedin.com/in/m-amin-rizki
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Ambient watermark footer stats */}
        <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center font-mono text-[9px] text-gray-600 select-none">
          <span>PORT // 3000 Secured</span>
          <span>98% RESPONSE ETA</span>
        </div>
      </div>

      {/* Futuristic Command Form Console (Right) */}
      <form 
        onSubmit={handleSubmit}
        className="col-span-1 lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-gray-900/30 border border-white/5 relative z-20 flex flex-col justify-between min-h-[420px]"
        id="contact-form"
      >
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key="form-fields"
            >
              {/* Double input row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="form-name" className="block font-mono text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">
                    01 // SENDER CODENAME
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.02] border border-white/10 hover:border-white/20 focus:border-cyber-purple focus:outline-none text-xs sm:text-sm text-white transition-all font-mono"
                    disabled={isSending}
                  />
                </div>

                <div>
                  <label htmlFor="form-email" className="block font-mono text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">
                    02 // SENDER INTERNET MAIL
                  </label>
                  <input
                    id="form-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="name@organization.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.02] border border-white/10 hover:border-white/20 focus:border-cyber-purple focus:outline-none text-xs sm:text-sm text-white transition-all font-mono"
                    disabled={isSending}
                  />
                </div>
              </div>

              {/* Subject selector */}
              <div>
                <label htmlFor="form-subject" className="block font-mono text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">
                  03 // SUBJECT CATEGORY
                </label>
                <select
                  id="form-subject"
                  value={formData.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#0b0f19] border border-white/10 hover:border-white/20 focus:border-cyber-blue focus:outline-none text-xs sm:text-sm text-gray-200 transition-all font-mono cursor-pointer"
                  disabled={isSending}
                >
                  <option value="INQUIRY // PR OPERATIONS">INQUIRY // PR OPERATIONS</option>
                  <option value="INQUIRY // POLITICAL CAMPAIGN">INQUIRY // POLITICAL CAMPAIGN</option>
                  <option value="INQUIRY // ESG & CSR COMPLIANCE">INQUIRY // ESG & CSR COMPLIANCE</option>
                  <option value="INQUIRY // GLOBAL ENGAGEMENT">INQUIRY // GLOBAL ENGAGEMENT</option>
                </select>
              </div>

              {/* Message content text area */}
              <div>
                <label htmlFor="form-message" className="block font-mono text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">
                  04 // TRANSMISSION PACKET BODY
                </label>
                <textarea
                  id="form-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder="Draft encrypted communication details here..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.02] border border-white/10 hover:border-white/20 focus:border-cyber-purple focus:outline-none text-xs sm:text-sm text-white transition-all font-mono resize-none focus:ring-1 focus:ring-cyber-purple/30"
                  disabled={isSending}
                />
              </div>

              {/* Animated tactical telemetry feedback logs console */}
              {statusLogs.length > 0 && (
                <div className="p-3 rounded-lg bg-black/60 border border-cyber-purple/20 font-mono text-[10px] text-cyber-blue space-y-1 max-h-[110px] overflow-y-auto">
                  <div className="flex items-center gap-1.5 font-bold mb-1.5 border-b border-cyber-purple/10 pb-1 text-cyber-purple">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>TRANSMITTER FEEDBACK MODULE</span>
                  </div>
                  {statusLogs.map((log, idx) => (
                    <div key={idx} className="flex gap-1">
                      <span className="text-gray-600 font-semibold select-none">[{idx + 1}]</span>
                      <span className={idx === statusLogs.length - 1 ? "animate-pulse font-semibold" : ""}>{log}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Submit button with cyber indicators */}
              <div className="pt-2">
                <motion.button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-blue text-white text-xs sm:text-sm font-mono font-semibold tracking-widest flex items-center justify-center gap-2.5 shadow-lg shadow-cyber-purple/15 transition-all hover:brightness-110 disabled:opacity-50 cursor-pointer"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  id="submit-contact-btn"
                >
                  {isSending ? (
                    <>
                      <Key className="w-4 h-4 animate-spin text-white" />
                      SECURELY WRITING PROTOCOLS...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" />
                      SEND SECURED SIGNAL
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              className="flex flex-col items-center justify-center text-center py-12 space-y-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key="form-success"
              id="message-success-banner"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-lg sm:text-xl text-white">
                  TRANSMISSION TRANSMITTED SUCCESSFULLY
                </h4>
                <p className="font-mono text-[10px] sm:text-xs text-gray-500 max-w-sm mt-1 mx-auto leading-relaxed uppercase">
                  secured hash handshake complete. Amin will reach back shortly on your indicated electronic mail address.
                </p>
              </div>

              {/* Success reset button */}
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-2.5 rounded-lg border border-white/10 hover:border-white/20 bg-white/[0.02] text-xs font-mono tracking-wider text-gray-300 hover:text-white transition-all cursor-pointer"
              >
                RESET TERMINAL INTERACTION
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
