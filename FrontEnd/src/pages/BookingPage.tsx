import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Calendar, Clock, User, Shield, Check } from 'lucide-react';

interface TimeSlot {
  time: string;
  available: boolean;
}

const BookingPage: React.FC = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { doctors, addBooking } = useData();
  const [selectedCounselor, setSelectedCounselor] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [step, setStep] = useState(1);
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);

  const availableDoctors = doctors.filter(doctor => doctor.available);

  const timeSlots: TimeSlot[] = [
    { time: '09:00 AM', available: true },
    { time: '10:00 AM', available: true },
    { time: '11:00 AM', available: false },
    { time: '02:00 PM', available: true },
    { time: '03:00 PM', available: true },
    { time: '04:00 PM', available: true },
    { time: '05:00 PM', available: false },
  ];

  const today = new Date();
  const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
  
  const availableDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today.getTime() + i * 24 * 60 * 60 * 1000);
    return date.toISOString().split('T')[0];
  });

  const handleBooking = () => {
    if (!user) return;
    
    const selectedDoctor = doctors.find(d => d.id === selectedCounselor);
    if (!selectedDoctor) return;

    addBooking({
      studentId: user.id,
      studentName: isAnonymous ? 'Anonymous Student' : user.name,
      doctorId: selectedCounselor,
      doctorName: selectedDoctor.name,
      date: selectedDate,
      time: selectedTime,
      isAnonymous,
      status: 'confirmed'
    });

    setIsBookingConfirmed(true);
    // Simulate booking API call
    setTimeout(() => {
      setStep(1);
      setSelectedCounselor('');
      setSelectedDate('');
      setSelectedTime('');
      setIsAnonymous(false);
      setIsBookingConfirmed(false);
    }, 3000);
  };

  if (isBookingConfirmed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8 flex items-center justify-center">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check size={32} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
            <p className="text-gray-600 mb-6">
              Your appointment has been successfully booked. You'll receive a confirmation email shortly.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600">
                <strong>Date:</strong> {selectedDate}<br />
                <strong>Time:</strong> {selectedTime}<br />
                <strong>Counselor:</strong> {doctors.find(c => c.id === selectedCounselor)?.name}
              </p>
            </div>
            <p className="text-sm text-gray-500">
              We'll send you a reminder 24 hours before your appointment.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Book Confidential Session
          </h1>
          <p className="text-lg text-gray-600">
            Schedule a private consultation with our certified counselors
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((stepNumber) => (
              <React.Fragment key={stepNumber}>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step >= stepNumber
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div
                    className={`w-12 h-1 ${
                      step > stepNumber ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Step 1: Counselor Selection */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <User className="mr-2" size={28} />
                {t('selectCounselor')}
              </h2>
              {availableDoctors.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 text-lg">No doctors available at the moment.</p>
                  <p className="text-gray-500">Please check back later or contact support.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {availableDoctors.map((counselor) => (
                  <div
                    key={counselor.id}
                    onClick={() => setSelectedCounselor(counselor.id)}
                    className={`p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                      selectedCounselor === counselor.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <img
                      src={counselor.avatar}
                      alt={counselor.name}
                      className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
                      {counselor.name}
                    </h3>
                    <p className="text-blue-600 text-center text-sm mb-1">
                      {counselor.specialization}
                    </p>
                    <p className="text-gray-500 text-center text-sm">
                      {counselor.experience} experience
                    </p>
                    <div className="mt-4 flex justify-center">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Available
                      </span>
                    </div>
                  </div>
                  ))}
                </div>
              )}
              <div className="mt-8 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  disabled={!selectedCounselor}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                >
                  Next Step
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time Selection */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Calendar className="mr-2" size={28} />
                Select Date & Time
              </h2>
              
              {/* Date Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Choose Date</h3>
                <div className="grid grid-cols-3 md:grid-cols-7 gap-3">
                  {availableDates.map((date) => {
                    const dateObj = new Date(date);
                    const dayName = dateObj.toLocaleDateString('en', { weekday: 'short' });
                    const dayNumber = dateObj.getDate();
                    
                    return (
                      <button
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        className={`p-3 rounded-xl border-2 transition-all duration-200 text-center ${
                          selectedDate === date
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="text-xs text-gray-500">{dayName}</div>
                        <div className="text-lg font-semibold text-gray-900">{dayNumber}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Choose Time</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.time}
                      onClick={() => slot.available && setSelectedTime(slot.time)}
                      disabled={!slot.available}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                        selectedTime === slot.time
                          ? 'border-blue-500 bg-blue-50'
                          : slot.available
                          ? 'border-gray-200 hover:border-blue-300'
                          : 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <Clock size={16} className="mx-auto mb-1" />
                      <div className="text-sm font-medium">{slot.time}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 bg-gray-300 text-gray-700 rounded-xl hover:bg-gray-400 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!selectedDate || !selectedTime}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
                >
                  Next Step
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Shield className="mr-2" size={28} />
                Booking Confirmation
              </h2>
              
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Appointment Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Counselor:</span>
                    <span className="font-medium">
                      {doctors.find(c => c.id === selectedCounselor)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">{new Date(selectedDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-medium">{selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">50 minutes</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <div>
                    <span className="text-gray-800 font-medium">Book Anonymously</span>
                    <p className="text-sm text-gray-600">
                      Your identity will be kept completely confidential
                    </p>
                  </div>
                </label>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                <p className="text-blue-800 text-sm">
                  <Shield size={16} className="inline mr-2" />
                  All sessions are completely confidential and secure. Your privacy is our top priority.
                </p>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 bg-gray-300 text-gray-700 rounded-xl hover:bg-gray-400 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleBooking}
                  className="px-8 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-200 transform hover:scale-105 font-semibold"
                >
                  {t('confirmBooking')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;