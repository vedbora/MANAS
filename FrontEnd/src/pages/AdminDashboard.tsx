import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  ResponsiveContainer 
} from 'recharts';
import { 
  Users, 
  MessageCircle, 
  Calendar, 
  TrendingUp, 
  AlertTriangle, 
  Activity, 
  Plus, 
  Trash2, 
  Reply, 
  Clock,
  UserPlus
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { 
    doctors, 
    addDoctor, 
    removeDoctor, 
    chatMessages, 
    replyChatMessage, 
    bookings, 
    getStats 
  } = useData();
  
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddDoctorModal, setShowAddDoctorModal] = useState(false);
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    specialization: '',
    experience: '',
    avatar: '',
    available: true
  });
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
          <p className="text-gray-600">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  const stats = getStats();

  const monthlyData = bookings.reduce((acc, booking) => {
    const month = new Date(booking.createdAt).toLocaleDateString('en', { month: 'short' });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(monthlyData).map(([month, count]) => ({
    month,
    bookings: count,
    chats: chatMessages.filter(msg => 
      new Date(msg.timestamp).toLocaleDateString('en', { month: 'short' }) === month
    ).length
  }));

  const handleAddDoctor = () => {
    if (!newDoctor.name.trim() || !newDoctor.specialization.trim()) return;

    addDoctor({
      ...newDoctor,
      addedBy: user?.id || '',
      avatar: newDoctor.avatar || 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    });

    setNewDoctor({
      name: '',
      specialization: '',
      experience: '',
      avatar: '',
      available: true
    });
    setShowAddDoctorModal(false);
  };

  const handleReply = (messageId: string) => {
    const reply = replyText[messageId];
    if (!reply?.trim()) return;

    replyChatMessage(messageId, reply);
    setReplyText({ ...replyText, [messageId]: '' });
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'doctors', label: 'Manage Doctors', icon: UserPlus },
    { id: 'chats', label: 'Student Chats', icon: MessageCircle },
    { id: 'bookings', label: 'Bookings', icon: Calendar }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Admin Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Monitor platform activity and manage mental health services
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Users size={24} className="text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.totalStudents}</h3>
            <p className="text-gray-600 text-sm">Total Students</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <Calendar size={24} className="text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.totalBookings}</h3>
            <p className="text-gray-600 text-sm">Total Bookings</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <MessageCircle size={24} className="text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.totalChats}</h3>
            <p className="text-gray-600 text-sm">Chat Messages</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                <AlertTriangle size={24} className="text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stats.pendingChats}</h3>
            <p className="text-gray-600 text-sm">Pending Replies</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Charts */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Activity Trend</h2>
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="bookings" stroke="#3B82F6" strokeWidth={3} />
                    <Line type="monotone" dataKey="chats" stroke="#10B981" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-300 flex items-center justify-center text-gray-500">
                  No data available yet
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {bookings.slice(-5).map((booking) => (
                  <div key={booking.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Calendar size={20} className="text-blue-500" />
                    <div>
                      <p className="font-medium text-gray-900">New booking by {booking.studentName}</p>
                      <p className="text-sm text-gray-600">
                        {booking.date} at {booking.time} with {booking.doctorName}
                      </p>
                    </div>
                  </div>
                ))}
                {bookings.length === 0 && (
                  <p className="text-gray-500 text-center py-4">No bookings yet</p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'doctors' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Manage Doctors</h2>
              <button
                onClick={() => setShowAddDoctorModal(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus size={20} />
                <span>Add Doctor</span>
              </button>
            </div>

            {doctors.length === 0 ? (
              <div className="text-center py-12">
                <UserPlus size={48} className="text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">No doctors added yet</p>
                <p className="text-gray-500">Add your first doctor to start accepting bookings</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {doctors.map((doctor) => (
                  <div key={doctor.id} className="border border-gray-200 rounded-xl p-6">
                    <img
                      src={doctor.avatar}
                      alt={doctor.name}
                      className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
                      {doctor.name}
                    </h3>
                    <p className="text-blue-600 text-center text-sm mb-1">
                      {doctor.specialization}
                    </p>
                    <p className="text-gray-500 text-center text-sm mb-4">
                      {doctor.experience} experience
                    </p>
                    <div className="flex justify-between items-center">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        doctor.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {doctor.available ? 'Available' : 'Unavailable'}
                      </span>
                      <button
                        onClick={() => removeDoctor(doctor.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'chats' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Student Chat Messages</h2>
            
            {chatMessages.length === 0 ? (
              <div className="text-center py-12">
                <MessageCircle size={48} className="text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">No chat messages yet</p>
                <p className="text-gray-500">Student messages will appear here</p>
              </div>
            ) : (
              <div className="space-y-6">
                {chatMessages.map((message) => (
                  <div key={message.id} className="border border-gray-200 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900">{message.studentName}</h3>
                        <p className="text-sm text-gray-500">
                          {message.timestamp.toLocaleDateString()} at {message.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        message.replied ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {message.replied ? 'Replied' : 'Pending'}
                      </span>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <p className="text-gray-800">{message.message}</p>
                    </div>

                    {message.replied && message.adminReply ? (
                      <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                        <p className="text-blue-800 font-medium">Your Reply:</p>
                        <p className="text-blue-700">{message.adminReply}</p>
                        <p className="text-xs text-blue-600 mt-2">
                          Replied on {message.adminReplyAt?.toLocaleDateString()} at {message.adminReplyAt?.toLocaleTimeString()}
                        </p>
                      </div>
                    ) : (
                      <div className="flex space-x-3">
                        <input
                          type="text"
                          placeholder="Type your reply..."
                          value={replyText[message.id] || ''}
                          onChange={(e) => setReplyText({ ...replyText, [message.id]: e.target.value })}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                          onClick={() => handleReply(message.id)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                        >
                          <Reply size={16} />
                          <span>Reply</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">All Bookings</h2>
            
            {bookings.length === 0 ? (
              <div className="text-center py-12">
                <Calendar size={48} className="text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">No bookings yet</p>
                <p className="text-gray-500">Student bookings will appear here</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Student</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Doctor</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Date & Time</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Booked On</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                              <span className="text-white text-sm font-medium">
                                {booking.studentName.charAt(0)}
                              </span>
                            </div>
                            <span className="font-medium text-gray-900">{booking.studentName}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-gray-700">{booking.doctorName}</td>
                        <td className="py-3 px-4 text-gray-700">
                          {booking.date} at {booking.time}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                            booking.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-500 text-sm">
                          {booking.createdAt.toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Add Doctor Modal */}
        {showAddDoctorModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
              <div className="p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-900">Add New Doctor</h2>
              </div>
              <div className="p-6 space-y-4">
                <input
                  type="text"
                  placeholder="Doctor name..."
                  value={newDoctor.name}
                  onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Specialization..."
                  value={newDoctor.specialization}
                  onChange={(e) => setNewDoctor({ ...newDoctor, specialization: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Experience (e.g., 5 years)..."
                  value={newDoctor.experience}
                  onChange={(e) => setNewDoctor({ ...newDoctor, experience: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="url"
                  placeholder="Avatar URL (optional)..."
                  value={newDoctor.avatar}
                  onChange={(e) => setNewDoctor({ ...newDoctor, avatar: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={newDoctor.available}
                    onChange={(e) => setNewDoctor({ ...newDoctor, available: e.target.checked })}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-700">Available for bookings</span>
                </label>
              </div>
              <div className="p-6 border-t flex justify-end space-x-4">
                <button
                  onClick={() => setShowAddDoctorModal(false)}
                  className="px-6 py-3 bg-gray-300 text-gray-700 rounded-xl hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddDoctor}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Add Doctor
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;