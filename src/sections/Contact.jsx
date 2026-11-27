import { Button } from '@/components/Button';
import emailjs from '@emailjs/browser';
import { useEffect, useState } from 'react';
import {
  LuCircleAlert,
  LuCircleCheck,
  LuMail,
  LuMapPin,
  LuPhone,
  LuSend,
  LuX,
} from 'react-icons/lu';

const contactInfo = [
  {
    icon: LuMail,
    label: 'Email',
    value: 'clarkrhazen.ymbang0823@gmail.com',
    href: 'mailto:clarkrhazen.ymbang0823@gmail.com',
  },
  {
    icon: LuPhone,
    label: 'Phone',
    value: '+63 (950) 891-0331',
    href: 'tel:+639508910331',
  },
  {
    icon: LuMapPin,
    label: 'Location',
    value: 'Santa Barbara, Iloilo Province, Philippines',
    href: '#',
  },
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: '',
  });

  useEffect(() => {
    if (!submitStatus.type) return;

    const timer = setTimeout(() => {
      setSubmitStatus({ type: null, message: '' });
    }, 5000);

    return () => clearTimeout(timer);
  }, [submitStatus.type]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setSubmitStatus({ type: null, message: '' });
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const autoReplyId = import.meta.env.VITE_EMAILJS_AUTOREPLY_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !autoReplyId || !publicKey) {
        throw new Error(
          'EmailJS configuration is missing. Please check your environment variables. Thank you.'
        );
      }
      const firstName = formData.name.trim().split(/\s+/)[0] || formData.name;

      // 1. Send the contact inquiry to your account
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          to_email: 'clarkrhazen.ymbang0823@gmail.com',
          reply_to: formData.email,
        },
        publicKey
      );

      // 2. Send the auto-reply only to the client
      await emailjs.send(
        serviceId,
        autoReplyId,
        {
          firstName,
          email: formData.email,
          to_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        publicKey
      );
      setSubmitStatus({
        type: 'success',
        message: "Message sent successfully! I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      console.log('EmailJS Error:', err);
      setSubmitStatus({
        type: 'error',
        message:
          err.text ||
          err.message ||
          'Failed to send message. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {submitStatus.type && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed top-20 right-4 left-4 sm:left-auto sm:right-6 z-50 max-w-md flex items-center gap-3 p-4 rounded-xl glass-strong shadow-lg animate-fade-in ${
            submitStatus.type === 'success'
              ? 'border-green-500/30 text-green-400'
              : 'border-red-500/30 text-red-400'
          }`}
        >
          {submitStatus.type === 'success' ? (
            <LuCircleCheck className="w-5 h-5 shrink-0" />
          ) : (
            <LuCircleAlert className="w-5 h-5 shrink-0" />
          )}
          <p className="text-sm flex-1">{submitStatus.message}</p>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setSubmitStatus({ type: null, message: '' })}
            className="p-1 rounded-lg hover:bg-surface/80 transition-colors cursor-pointer shrink-0"
          >
            <LuX className="w-4 h-4" />
          </button>
        </div>
      )}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Let's build{' '}
            <span className="font-serif italic font-normal text-white">
              something great.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            Have a project in mind? I'd love to hear about it. Send me a message
            and let's discuss how we can work together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="glass p-8 rounded-3xl border border-primary/30 animate-fade-in animation-delay-300">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>

              <div className="flex space-x-2">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="example@gmail.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+63 0123 456 7890"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium mb-2"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  placeholder="Enter your subject"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  placeholder="Enter your message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                />
              </div>

              <Button className="w-full" type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>Sending...</>
                ) : (
                  <>
                    Send Message <LuSend className="w-5 h-5" />
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6 animate-fade-in animation-delay-400">
            <div className="glass rounded-3xl p-8">
              <h3 className="text-xl font-semibold mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                {contactInfo.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">
                        {item.label}
                      </div>
                      <div className="font-medium">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Card */}
            <div className="glass rounded-3xl p-8 border border-primary/30">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                <span className="font-medium">Currently Studying</span>
              </div>
              <p className="text-muted-foreground text-sm">
                I am currently focused on my studies, so my availability for new
                projects and freelance work is limited. Please feel free to
                reach out with project details, and I will reply as soon as I
                have a free window.{' '}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
