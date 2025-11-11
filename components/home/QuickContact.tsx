
import React, { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

const QuickContact: React.FC = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Mock API call
    setTimeout(() => {
        setStatus('sent');
        setEmail('');
        setMessage('');
    }, 1500);
  };

  return (
    <section>
      <div className="max-w-xl mx-auto bg-light-bg-secondary dark:bg-dark-bg-secondary p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6">{t('home.contact.title')}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="quick-email" className="sr-only">{t('home.contact.email')}</label>
            <input
              type="email"
              id="quick-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('home.contact.emailPlaceholder')}
              required
              className="w-full px-4 py-2 bg-light-bg-primary dark:bg-dark-bg-primary border border-gray-300 dark:border-gray-600 rounded-md focus:ring-light-accent focus:border-light-accent"
            />
          </div>
          <div>
            <label htmlFor="quick-message" className="sr-only">{t('home.contact.message')}</label>
            <textarea
              id="quick-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t('home.contact.messagePlaceholder')}
              required
              className="w-full px-4 py-2 bg-light-bg-primary dark:bg-dark-bg-primary border border-gray-300 dark:border-gray-600 rounded-md focus:ring-light-accent focus:border-light-accent"
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full px-6 py-3 bg-light-accent text-white font-semibold rounded-lg shadow-md hover:bg-light-accent-hover dark:bg-dark-accent dark:hover:bg-dark-accent-hover disabled:opacity-50"
          >
            {status === 'sending' ? t('home.contact.sending') : t('home.contact.send')}
          </button>
          {status === 'sent' && <p className="text-center text-green-600">{t('home.contact.sent')}</p>}
        </form>
      </div>
    </section>
  );
};

export default QuickContact;
