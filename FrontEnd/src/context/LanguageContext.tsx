import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    welcome: 'Welcome to MANAS',
    subtitle: 'Mental Health and Normalcy Augmentation System',
    needHelpNow: 'Need Help Now',
    bookAppointment: 'Book Appointment',
    chatNow: 'Chat Now',
    login: 'Login',
    signup: 'Sign Up',
    studentLogin: 'Student Login',
    adminLogin: 'Admin Login',
    language: 'Language',
    home: 'Home',
    chat: 'Chat',
    booking: 'Booking',
    resources: 'Resources',
    forum: 'Forum',
    profile: 'Profile',
    admin: 'Admin',
    howAreYouFeeling: 'How are you feeling today?',
    typeMessage: 'Type your message...',
    send: 'Send',
    emergency: 'Emergency Helpline',
    selectCounselor: 'Select Counselor',
    selectDate: 'Select Date',
    selectTime: 'Select Time',
    anonymous: 'Book Anonymously',
    confirmBooking: 'Confirm Booking',
  },
  hi: {
    welcome: 'MANAS में आपका स्वागत है',
    subtitle: 'मानसिक स्वास्थ्य और सामान्यता संवर्धन प्रणाली',
    needHelpNow: 'अभी मदद चाहिए',
    bookAppointment: 'अपॉइंटमेंट बुक करें',
    chatNow: 'अभी चैट करें',
    login: 'लॉगिन',
    signup: 'साइन अप',
    studentLogin: 'छात्र लॉगिन',
    adminLogin: 'एडमिन लॉगिन',
    language: 'भाषा',
    home: 'होम',
    chat: 'चैट',
    booking: 'बुकिंग',
    resources: 'संसाधन',
    forum: 'फोरम',
    profile: 'प्रोफाइल',
    admin: 'एडमिन',
    howAreYouFeeling: 'आज आप कैसा महसूस कर रहे हैं?',
    typeMessage: 'अपना संदेश टाइप करें...',
    send: 'भेजें',
    emergency: 'आपातकालीन हेल्पलाइन',
    selectCounselor: 'काउंसलर चुनें',
    selectDate: 'तारीख चुनें',
    selectTime: 'समय चुनें',
    anonymous: 'गुमनाम रूप से बुक करें',
    confirmBooking: 'बुकिंग की पुष्टि करें',
  },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const t = (key: string): string => {
    return translations[language as keyof typeof translations]?.[key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};