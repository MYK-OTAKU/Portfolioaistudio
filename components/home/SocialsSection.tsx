
import React from 'react';
import { useData } from '../../hooks/useData';
import { useTranslation } from '../../hooks/useTranslation';
import { Github, Linkedin, Instagram } from 'lucide-react';

const WhatsAppIcon: React.FC<{size: number}> = ({size}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
);


const SocialsSection: React.FC = () => {
  const { t } = useTranslation();
  const { profile } = useData();

  const socialLinks = [
    { name: 'GitHub', icon: <Github size={48} />, href: profile.social.github, className: "bg-gray-800 text-white", sizeClass: "w-24 h-24" },
    { name: 'LinkedIn', icon: <Linkedin size={48} />, href: profile.social.linkedin, className: "bg-blue-700 text-white", sizeClass: "w-24 h-24" },
    { name: 'Instagram', icon: <Instagram size={32} />, href: profile.social.instagram, className: "bg-pink-600 text-white", sizeClass: "w-20 h-20" },
    { name: 'WhatsApp', icon: <WhatsAppIcon size={32} />, href: profile.social.whatsapp, className: "bg-green-500 text-white", sizeClass: "w-20 h-20" },
  ];

  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-8">{t('home.socials.title')}</h2>
      <div className="flex justify-center items-center gap-6">
        {socialLinks.map((social, index) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center rounded-full transition-transform transform hover:scale-110 hover:shadow-lg animate-fade-in ${social.className} ${social.sizeClass}`}
            style={{ animationDelay: `${index * 150}ms` }}
            aria-label={social.name}
          >
            {social.icon}
          </a>
        ))}
      </div>
    </section>
  );
};

export default SocialsSection;
