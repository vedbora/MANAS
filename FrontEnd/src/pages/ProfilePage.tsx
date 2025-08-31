import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { useData } from '../context/DataContext';
import { User, Settings, Bell, Shield, Globe, Contrast, Type, TrendingUp, MessageCircle, Calendar } from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { highContrast, fontSize, toggleHighContrast, setFontSize } = useAccessibility();
  const { bookings, chatMessages } = useData();
  const [activeTab, setActiveTab] = useState('profile');
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    forum: true,
    appointments: true
  });

  // Get user's bookings and chats
  const userBookings = user ? bookings.filter(b => b.studentId === user.id) : [];
  const userChats = user ? chatMessages.filter(c => c.studentId === user.id) : [];

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'accessibility', label: 'Accessibility', icon: Contrast }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('profile')}
          </h1>
          <p className="text-lg text-gray-600">
            Manage your account and track your wellness journey
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              {/* User Info */}
              <div className="text-center mb-6">
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
                <p className="text-gray-600 capitalize">{user?.role}</p>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={20} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Information</h2>
                  
                  {/* Mood Tracking */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <TrendingUp className="mr-2" size={20} />
                      Your Activity Summary
                    </h3>
                    <div className="bg-gray-50 rounded-xl p-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600 mb-2">{userBookings.length}</div>
                          <p className="text-gray-600">Total Bookings</p>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-600 mb-2">{userChats.length}</div>
                          <p className="text-gray-600">Chat Sessions</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                      {userChats.slice(-3).map((chat) => (
                        <div key={chat.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                            <MessageCircle size={20} className="text-white" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">Chat message sent</p>
                            <p className="text-sm text-gray-600">
                              {chat.timestamp.toLocaleDateString()} at {chat.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      ))}
                      
                      {userBookings.slice(-3).map((booking) => (
                        <div key={booking.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                            <Calendar size={20} className="text-white" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">Appointment with {booking.doctorName}</p>
                            <p className="text-sm text-gray-600">
                              {booking.date} at {booking.time}
                            </p>
                          </div>
                        </div>
                      ))}
                      
                      {userChats.length === 0 && userBookings.length === 0 && (
                        <div className="text-center py-8">
                          <p className="text-gray-500">No recent activity</p>
                          <p className="text-sm text-gray-400">Start by booking an appointment or chatting with our AI</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>
                  
                  <div className="space-y-6">
                    {/* Language Settings */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                        <Globe className="mr-2" size={20} />
                        Language Preferences
                      </h3>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="en">English</option>
                        <option value="hi">हिन्दी (Hindi)</option>
                      </select>
                    </div>

                    {/* Notification Settings */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                        <Bell className="mr-2" size={20} />
                        Notification Preferences
                      </h3>
                      <div className="space-y-4">
                        {Object.entries(notifications).map(([key, value]) => (
                          <label key={key} className="flex items-center justify-between">
                            <span className="text-gray-700 capitalize">{key} Notifications</span>
                            <input
                              type="checkbox"
                              checked={value}
                              onChange={(e) => setNotifications({
                                ...notifications,
                                [key]: e.target.checked
                              })}
                              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Privacy Tab */}
              {activeTab === 'privacy' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Privacy Settings</h2>
                  
                  <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <h3 className="font-semibold text-blue-900 mb-2">Data Protection</h3>
                      <p className="text-blue-800 text-sm">
                        Your data is encrypted and stored securely. We never share personal information without consent.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">Forum Visibility</h3>
                      <div className="space-y-3">
                        <label className="flex items-center">
                          <input type="radio" name="visibility" className="mr-3" defaultChecked />
                          <span>Public posts (visible to all users)</span>
                        </label>
                        <label className="flex items-center">
                          <input type="radio" name="visibility" className="mr-3" />
                          <span>Anonymous posts only</span>
                        </label>
                        <label className="flex items-center">
                          <input type="radio" name="visibility" className="mr-3" />
                          <span>Private (no forum participation)</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Accessibility Tab */}
              {activeTab === 'accessibility' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Accessibility Options</h2>
                  
                  <div className="space-y-6">
                    {/* High Contrast */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                        <Contrast className="mr-2" size={20} />
                        Visual Settings
                      </h3>
                      <label className="flex items-center justify-between mb-4">
                        <span className="text-gray-700">High Contrast Mode</span>
                        <button
                          onClick={toggleHighContrast}
                          className={`w-12 h-6 rounded-full transition-colors ${
                            highContrast ? 'bg-blue-600' : 'bg-gray-300'
                          }`}
                        >
                          <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                            highContrast ? 'translate-x-6' : 'translate-x-1'
                          }`}></div>
                        </button>
                      </label>
                    </div>

                    {/* Font Size */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                        <Type className="mr-2" size={20} />
                        Text Size
                      </h3>
                      <div className="grid grid-cols-3 gap-3">
                        {['small', 'medium', 'large'].map((size) => (
                          <button
                            key={size}
                            onClick={() => setFontSize(size as any)}
                            className={`p-3 rounded-xl border-2 transition-all duration-200 capitalize ${
                              fontSize === size
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 hover:border-blue-300'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Screen Reader */}
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                      <h3 className="font-semibold text-green-900 mb-2">Screen Reader Support</h3>
                      <p className="text-green-800 text-sm">
                        This platform is fully compatible with screen readers and keyboard navigation.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;