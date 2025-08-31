import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  avatar: string;
  available: boolean;
  addedBy: string;
  addedAt: Date;
}

interface ChatMessage {
  id: string;
  studentId: string;
  studentName: string;
  message: string;
  timestamp: Date;
  replied: boolean;
  adminReply?: string;
  adminReplyAt?: Date;
}

interface Booking {
  id: string;
  studentId: string;
  studentName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  isAnonymous: boolean;
  status: 'confirmed' | 'completed' | 'cancelled';
  createdAt: Date;
}

interface DataContextType {
  doctors: Doctor[];
  addDoctor: (doctor: Omit<Doctor, 'id' | 'addedAt'>) => void;
  removeDoctor: (id: string) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (message: Omit<ChatMessage, 'id' | 'timestamp' | 'replied'>) => void;
  replyChatMessage: (messageId: string, reply: string) => void;
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => void;
  getStats: () => {
    totalStudents: number;
    totalBookings: number;
    totalChats: number;
    pendingChats: number;
  };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedDoctors = localStorage.getItem('manas_doctors');
    if (savedDoctors) {
      const parsedDoctors = JSON.parse(savedDoctors).map((d: any) => ({
        ...d,
        addedAt: new Date(d.addedAt)
      }));
      setDoctors(parsedDoctors);
    }

    const savedChats = localStorage.getItem('manas_chats');
    if (savedChats) {
      const parsedChats = JSON.parse(savedChats).map((c: any) => ({
        ...c,
        timestamp: new Date(c.timestamp),
        adminReplyAt: c.adminReplyAt ? new Date(c.adminReplyAt) : undefined
      }));
      setChatMessages(parsedChats);
    }

    const savedBookings = localStorage.getItem('manas_bookings');
    if (savedBookings) {
      const parsedBookings = JSON.parse(savedBookings).map((b: any) => ({
        ...b,
        createdAt: new Date(b.createdAt)
      }));
      setBookings(parsedBookings);
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('manas_doctors', JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem('manas_chats', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('manas_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const addDoctor = (doctorData: Omit<Doctor, 'id' | 'addedAt'>) => {
    const newDoctor: Doctor = {
      ...doctorData,
      id: Date.now().toString(),
      addedAt: new Date()
    };
    setDoctors(prev => [...prev, newDoctor]);
  };

  const removeDoctor = (id: string) => {
    setDoctors(prev => prev.filter(d => d.id !== id));
  };

  const addChatMessage = (messageData: Omit<ChatMessage, 'id' | 'timestamp' | 'replied'>) => {
    const newMessage: ChatMessage = {
      ...messageData,
      id: Date.now().toString(),
      timestamp: new Date(),
      replied: false
    };
    setChatMessages(prev => [...prev, newMessage]);
  };

  const replyChatMessage = (messageId: string, reply: string) => {
    setChatMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { 
            ...msg, 
            replied: true, 
            adminReply: reply, 
            adminReplyAt: new Date() 
          }
        : msg
    ));
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...bookingData,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setBookings(prev => [...prev, newBooking]);
  };

  const getStats = () => {
    const savedUsers = localStorage.getItem('manas_users');
    const users = savedUsers ? JSON.parse(savedUsers) : [];
    const students = users.filter((u: any) => u.role === 'student');

    return {
      totalStudents: students.length,
      totalBookings: bookings.length,
      totalChats: chatMessages.length,
      pendingChats: chatMessages.filter(msg => !msg.replied).length
    };
  };

  return (
    <DataContext.Provider value={{
      doctors,
      addDoctor,
      removeDoctor,
      chatMessages,
      addChatMessage,
      replyChatMessage,
      bookings,
      addBooking,
      getStats
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};