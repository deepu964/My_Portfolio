import React, { useState } from "react";
import { Mail, Github, Linkedin, Copy, Check, MapPin, Send, Clock } from "lucide-react";
import { personalInfo } from "../data/personal";
import Toast from "../components/Toast";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const showToast = (toastData) => {
    setToast({ ...toastData, id: Date.now() });
  };

  const closeToast = () => {
    setToast(null);
  };

  const handleCopyEmail = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(personalInfo.email).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
    showToast({
      type: "copy",
      title: "Copied",
      message: "Email copied to clipboard"
    });
  };

  const handleDirectMail = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(personalInfo.email).catch(() => {});
    }
    showToast({
      type: "mail",
      title: "Opening Gmail",
      message: "Opening Gmail in a new tab"
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Short & simple validations
    if (!formData.name.trim()) {
      showToast({
        type: "warning",
        title: "Required Field",
        message: "Name is required"
      });
      return;
    }

    if (!formData.email.trim()) {
      showToast({
        type: "warning",
        title: "Required Field",
        message: "Email is required"
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      showToast({
        type: "warning",
        title: "Invalid Field",
        message: "Please enter a valid email"
      });
      return;
    }

    if (!formData.message.trim()) {
      showToast({
        type: "warning",
        title: "Required Field",
        message: "Message is required"
      });
      return;
    }

    const subject = encodeURIComponent(formData.subject.trim() || "Portfolio Contact Inquiry");
    const body = encodeURIComponent(
      `Hi Deepak,\n\n${formData.message.trim()}\n\nFrom: ${formData.name.trim()} (${formData.email.trim()})`
    );

    // Open Gmail web compose in a new tab
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");

    // Copy to clipboard as reliable backup
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(personalInfo.email).catch(() => {});
    }

    showToast({
      type: "success",
      title: "Opening Gmail",
      message: "Draft created in Gmail"
    });

    // Cleanly reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-page-container">
      {/* Header */}
      <section className="contact-header-section">
        <div className="section-pill">
          <span className="pill-dot"></span>
          <span>Start a Conversation</span>
        </div>
        <h1 className="contact-header-title">
          Have an idea? <span className="highlight-text">Let's build something meaningful together<span className="orange-dot">.</span></span>
        </h1>
        <p className="contact-header-subtitle">
          Have an open developer role, project collaboration, or technical inquiry? I would love to hear from you.
        </p>
      </section>

      {/* Main Grid: Info Cards + Contact Form */}
      <section className="contact-main-grid-section">
        <div className="contact-layout-grid">
          {/* Left Column: Direct Info */}
          <div className="contact-info-column">
            {/* Direct Email Card */}
            <div className="contact-highlight-card">
              <div className="card-top-icon">
                <Mail size={24} className="text-orange-500" />
              </div>
              <span className="card-sub-label">Direct Email</span>
              <h3 className="card-main-val">{personalInfo.email}</h3>
              <p className="card-description">
                I regularly review emails and typically respond within 24 hours.
              </p>
              <div className="card-actions-row">
                <button type="button" onClick={handleCopyEmail} className="btn-copy-email">
                  {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                  <span>{copied ? "Copied to Clipboard!" : "Copy Email"}</span>
                </button>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleDirectMail}
                  className="btn-mailto-link"
                >
                  Send Direct Mail →
                </a>
              </div>
            </div>

            {/* Quick Cards Stack */}
            <div className="contact-quick-cards">
              <div className="quick-info-card">
                <MapPin size={20} className="text-orange-500" />
                <div>
                  <h4>Location</h4>
                  <p>{personalInfo.location} • Open to Remote & Relocation</p>
                </div>
              </div>

              <div className="quick-info-card">
                <Clock size={20} className="text-orange-500" />
                <div>
                  <h4>Current Status</h4>
                  <p>{personalInfo.availability}</p>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="contact-socials-box">
              <span className="socials-box-label">External Profiles</span>
              <div className="socials-box-buttons">
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-channel-btn"
                >
                  <Github size={18} />
                  <span>GitHub (@deepu964)</span>
                </a>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-channel-btn"
                >
                  <Linkedin size={18} />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="contact-form-column">
            <div className="contact-form-card">
              <h3 className="form-card-title">Send a Message</h3>
              <p className="form-card-desc">
                Fill in your details below to compose a direct inquiry.
              </p>

              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="form-field-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="e.g. Alex Smith"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field-group">
                  <label htmlFor="email">Your Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="Developer Role / Project Inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Tell me about your team, project, or what you'd like to collaborate on..."
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button type="submit" className="btn-submit-message">
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Toast Notification */}
      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}
