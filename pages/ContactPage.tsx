
import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useData } from '../hooks/useData';
import { Github, Linkedin, Instagram, Mail, Send } from 'lucide-react';
import { sendEmail } from '../services/emailService';

const SocialOrbit: React.FC = () => {
    const { profile } = useData();
    const icons = [
        { href: profile.social.linkedin, icon: <Linkedin />, color: 'hover:text-blue-500' },
        { href: profile.social.github, icon: <Github />, color: 'hover:text-gray-400' },
        { href: profile.social.instagram, icon: <Instagram />, color: 'hover:text-pink-500' },
        { href: `mailto:${profile.email}`, icon: <Mail />, color: 'hover:text-red-500' },
    ];
    return (
        <div className="relative w-full h-96 flex items-center justify-center">
            <img src="https://picsum.photos/seed/contact/150" alt={profile.name} className="w-32 h-32 rounded-full z-10 shadow-lg"/>
            <div className="absolute w-96 h-96 border-2 border-dashed border-light-accent/50 dark:border-dark-accent/50 rounded-full animate-spin" style={{animationDuration: '20s'}}></div>
            {icons.map((item, i) => (
                <a 
                    key={item.href} 
                    href={item.href}
                    target="_blank" rel="noopener noreferrer"
                    className={`absolute w-16 h-16 bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-full flex items-center justify-center shadow-md ${item.color} transform transition-transform hover:scale-110`}
                    style={{ transform: `rotate(${i * 90}deg) translate(192px) rotate(-${i * 90}deg)` }}
                >
                    {item.icon}
                </a>
            ))}
        </div>
    );
};


const ContactPage: React.FC = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
        await sendEmail({
            subject: `Portfolio Contact: ${formData.subject}`,
            userName: formData.name,
            userEmail: formData.email,
            message: formData.message
        });
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
        setStatus('error');
    } finally {
        setTimeout(() => setStatus('idle'), 5000);
    }
  };
  
  return (
    <div className="animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">{t('contact.title')}</h1>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary p-8 rounded-lg shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-1">{t('contact.form.name')}</label>
                        <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-2 bg-light-bg-primary dark:bg-dark-bg-primary border border-gray-300 dark:border-gray-600 rounded-md focus:ring-light-accent focus:border-light-accent" />
                    </div>
                     <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-1">{t('contact.form.email')}</label>
                        <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-2 bg-light-bg-primary dark:bg-dark-bg-primary border border-gray-300 dark:border-gray-600 rounded-md focus:ring-light-accent focus:border-light-accent" />
                    </div>
                     <div>
                        <label htmlFor="subject" className="block text-sm font-medium mb-1">{t('contact.form.subject.label')}</label>
                        <select name="subject" id="subject" required value={formData.subject} onChange={handleChange} className="w-full px-4 py-2 bg-light-bg-primary dark:bg-dark-bg-primary border border-gray-300 dark:border-gray-600 rounded-md focus:ring-light-accent focus:border-light-accent">
                            <option value="">{t('contact.form.subject.placeholder')}</option>
                            <option value="new_project">{t('contact.form.subject.option1')}</option>
                            <option value="freelance">{t('contact.form.subject.option2')}</option>
                            <option value="technical_question">{t('contact.form.subject.option3')}</option>
                            <option value="other">{t('contact.form.subject.option4')}</option>
                        </select>
                    </div>
                     <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-1">{t('contact.form.message')}</label>
                        <textarea name="message" id="message" rows={6} required value={formData.message} onChange={handleChange} className="w-full px-4 py-2 bg-light-bg-primary dark:bg-dark-bg-primary border border-gray-300 dark:border-gray-600 rounded-md focus:ring-light-accent focus:border-light-accent"></textarea>
                    </div>
                    <div>
                        <button type="submit" disabled={status === 'sending'} className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-light-accent text-white font-semibold rounded-lg shadow-md hover:bg-light-accent-hover dark:bg-dark-accent dark:hover:bg-dark-accent-hover disabled:opacity-50 disabled:cursor-not-allowed">
                            {status === 'sending' ? t('contact.form.sending') : t('contact.form.button')} <Send size={20} />
                        </button>
                    </div>
                </form>
                {status === 'success' && <div className="mt-4 p-4 text-green-800 bg-green-100 dark:text-green-100 dark:bg-green-900 rounded-md" role="alert">{t('contact.form.success')}</div>}
                {status === 'error' && <div className="mt-4 p-4 text-red-800 bg-red-100 dark:text-red-100 dark:bg-red-900 rounded-md" role="alert">{t('contact.form.error')}</div>}
            </div>
            <div className="hidden lg:flex justify-center items-center">
                <SocialOrbit />
            </div>
        </div>
    </div>
  );
};

export default ContactPage;
