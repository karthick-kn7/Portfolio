import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle, AlertCircle } from 'lucide-react';
import styles from './Contact.module.css';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      tempErrors.name = 'Name must be at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      tempErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear field-specific error as user types
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (validate()) {
      setIsSubmitting(true);
      
      const mailtoUri = `mailto:karthicknamasivayam07@gmail.com?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(
        `Hi Karthick,\n\nYou have received a new message from your portfolio contact form:\n\n` +
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Subject: ${formData.subject}\n\n` +
        `Message:\n${formData.message}\n`
      )}`;
      
      window.location.href = mailtoUri;
      
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    }
  };

  return (
    <section id="contact" className={`${styles.contact} section`}>
      <div className={`${styles.container} container`}>
        <div className={styles.sectionHeader}>
          <h2>Contact</h2>
        </div>

        <div className={styles.grid}>
          {/* Left Column: Contact Cards */}
          <div className={styles.leftCol}>
            <p className={styles.introText}>
              I'm open to internship opportunities, collaboration requests, and questions. Feel free to contact me directly through the details below or by submitting the contact form.
            </p>

            <div className={styles.contactDetails}>
              {/* Email */}
              <a href="mailto:karthicknamasivayam07@gmail.com" className={styles.contactCard}>
                <div className={styles.iconWrapper}>
                  <Mail size={20} />
                </div>
                <div className={styles.cardInfo}>
                  <span className={`${styles.cardLabel} mono`}>Email Me</span>
                  <span className={styles.cardValue}>karthicknamasivayam07@gmail.com</span>
                </div>
              </a>

              {/* Phone */}
              <a href="tel:+918056206505" className={styles.contactCard}>
                <div className={styles.iconWrapper}>
                  <Phone size={20} />
                </div>
                <div className={styles.cardInfo}>
                  <span className={`${styles.cardLabel} mono`}>Call Me</span>
                  <span className={styles.cardValue}>+91 8056206505</span>
                </div>
              </a>

              {/* Social links grid */}
              <div className={styles.socialsGrid}>
                <a 
                  href="https://linkedin.com/in/karthick-namasivayam" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.socialCard}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a 
                  href="https://github.com/karthick-kn7" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.socialCard}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className={styles.rightCol}>
            <div className={styles.formContainer}>
              {submitSuccess ? (
                <div className={styles.successMessage}>
                  <CheckCircle size={40} className={styles.successIcon} />
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out, Karthick. I will get back to you as soon as possible.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form} noValidate>
                  {/* Name field */}
                  <div className={styles.fieldGroup}>
                    <label htmlFor="name" className={styles.label}>Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                      placeholder="Your Name"
                    />
                    {errors.name && (
                      <span className={styles.errorText}>
                        <AlertCircle size={12} />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className={styles.fieldGroup}>
                    <label htmlFor="email" className={styles.label}>Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <span className={styles.errorText}>
                        <AlertCircle size={12} />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Subject field */}
                  <div className={styles.fieldGroup}>
                    <label htmlFor="subject" className={styles.label}>Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`${styles.input} ${errors.subject ? styles.inputError : ''}`}
                      placeholder="How can we collaborate?"
                    />
                    {errors.subject && (
                      <span className={styles.errorText}>
                        <AlertCircle size={12} />
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  {/* Message field */}
                  <div className={styles.fieldGroup}>
                    <label htmlFor="message" className={styles.label}>Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                      placeholder="Your Message..."
                    />
                    {errors.message && (
                      <span className={styles.errorText}>
                        <AlertCircle size={12} />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button 
                    type="submit" 
                    className={styles.submitBtn}
                    disabled={isSubmitting}
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
