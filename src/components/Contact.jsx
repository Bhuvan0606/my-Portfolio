import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle, 
  AlertCircle, 
  Sparkles, 
  User, 
  AtSign, 
  FileText,
  Clock,
  Zap
} from 'lucide-react';
import SectionTitle from './ui/SectionTitle';
import GlassCard from './ui/GlassCard';
import Button from './ui/Button';
import SlideUp from './animations/SlideUp';
import { contactDetails } from '../data/socials';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message cannot be empty';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setStatus('loading');

    try {
      // Simulate submission or integrate with backend/EmailJS
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setStatus('success');
      setStatusMessage('Thank you! Your message has been sent successfully. I will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (error) {
      setStatus('error');
      setStatusMessage('Something went wrong. Please reach out directly via email or phone.');
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          number="05"
          label="CONTACT"
          title="Get In Touch"
          subtitle="Open to entry-level opportunities, internships, and technical roles in Electrical Engineering, Industrial Maintenance, and Automotive Electronics."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Direct Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <SlideUp>
              <GlassCard className="p-8 space-y-6 border-white/10">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Zap className="w-5 h-5 text-accent-blue" />
                    <span>Contact Details</span>
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed mt-2">
                    Feel free to reach out directly regarding job opportunities, internships, or technical inquiries.
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {/* Email */}
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-accent-blue/30 transition-all duration-200 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-accent-blue/10 border border-accent-blue/30 text-accent-blue flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-xs font-mono text-text-muted">Email Address</div>
                      <div className="text-sm font-semibold text-white group-hover:text-accent-blue transition-colors truncate">
                        {contactDetails.email}
                      </div>
                    </div>
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${contactDetails.phone}`}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-accent-amber/30 transition-all duration-200 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-accent-amber/10 border border-accent-amber/30 text-accent-amber flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-xs font-mono text-text-muted">Phone Number</div>
                      <div className="text-sm font-semibold text-white group-hover:text-accent-amber transition-colors truncate">
                        +91 {contactDetails.phone}
                      </div>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-accent-cyan flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-text-muted">Location</div>
                      <div className="text-sm font-semibold text-white">
                        {contactDetails.location}
                      </div>
                    </div>
                  </div>

                  {/* Availability */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-text-muted">Status</div>
                      <div className="text-sm font-semibold text-emerald-400">
                        {contactDetails.availability}
                      </div>
                    </div>
                  </div>
                </div>

              </GlassCard>
            </SlideUp>
          </div>

          {/* RIGHT COLUMN: Contact Form */}
          <div className="lg:col-span-7">
            <SlideUp delay={0.15}>
              <GlassCard className="p-8 border-white/10 shadow-2xl">
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  
                  {/* Status Banner */}
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-emerald-400 text-sm"
                    >
                      <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <span>{statusMessage}</span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-400 text-sm"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <span>{statusMessage}</span>
                    </motion.div>
                  )}

                  {/* Name and Email Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                        Your Name <span className="text-accent-blue">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border ${
                            errors.name ? 'border-red-500/60 focus:border-red-500' : 'border-white/10 focus:border-accent-blue/60'
                          } text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 ${
                            errors.name ? 'focus:ring-red-500' : 'focus:ring-accent-blue'
                          } transition-colors text-sm`}
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                        Email Address <span className="text-accent-blue">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                          <AtSign className="w-4 h-4" />
                        </div>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your.email@example.com"
                          className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border ${
                            errors.email ? 'border-red-500/60 focus:border-red-500' : 'border-white/10 focus:border-accent-blue/60'
                          } text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 ${
                            errors.email ? 'focus:ring-red-500' : 'focus:ring-accent-blue'
                          } transition-colors text-sm`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                      Subject <span className="text-accent-blue">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                        <FileText className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Job Opportunity / Internship / Inquiry"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border ${
                          errors.subject ? 'border-red-500/60 focus:border-red-500' : 'border-white/10 focus:border-accent-blue/60'
                        } text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 ${
                          errors.subject ? 'focus:ring-red-500' : 'focus:ring-accent-blue'
                        } transition-colors text-sm`}
                      />
                    </div>
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                      Message <span className="text-accent-blue">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className={`w-full p-4 rounded-xl bg-white/[0.04] border ${
                        errors.message ? 'border-red-500/60 focus:border-red-500' : 'border-white/10 focus:border-accent-blue/60'
                      } text-white placeholder:text-zinc-600 focus:outline-none focus:ring-1 ${
                        errors.message ? 'focus:ring-red-500' : 'focus:ring-accent-blue'
                          } transition-colors text-sm resize-y`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === 'loading'}
                    icon={Send}
                    iconPosition="right"
                    className="w-full sm:w-auto"
                  >
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </Button>

                </form>
              </GlassCard>
            </SlideUp>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
