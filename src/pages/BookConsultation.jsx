import { useState } from 'react';

function BookConsultation() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skinConcerns: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const availableTimeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        skinConcerns: ''
      });
      setSelectedDate('');
      setSelectedTime('');
    }, 4000);
  };

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 60);
    return maxDate.toISOString().split('T')[0];
  };

  if (showSuccess) {
    return (
      <div className="bg-neutral-50 py-16 min-h-[60vh] flex items-center">
        <div className="container-custom text-center">
          <div className="bg-white p-12 rounded-lg shadow-lg max-w-md mx-auto">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">Booking Confirmed!</h2>
            <p className="text-neutral-600 mb-2">
              Your consultation has been scheduled for:
            </p>
            <p className="text-lg font-semibold text-primary-600 mb-4">
              {new Date(selectedDate).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })} at {selectedTime}
            </p>
            <p className="text-sm text-neutral-500">
              We've sent a confirmation email to {formData.email}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-neutral-50 py-12">
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
            Book a Consultation
          </h1>
          <p className="text-lg text-neutral-600">
            Schedule a personalized skincare consultation with our experts
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-neutral-100 animate-fade-in-up">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">Personal Information</h2>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                      placeholder="+62 812 3456 7890"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="skinConcerns" className="block text-sm font-medium text-neutral-700 mb-2">
                    Skin Concerns (Optional)
                  </label>
                  <textarea
                    id="skinConcerns"
                    name="skinConcerns"
                    value={formData.skinConcerns}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                    placeholder="Tell us about your skin concerns (e.g., acne, dry skin, aging, etc.)"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-neutral-200 pt-8">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6">Select Date & Time</h2>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-neutral-700 mb-2">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={getMinDate()}
                    max={getMaxDate()}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-3">
                    Available Time Slots *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {availableTimeSlots.map(time => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 px-4 rounded-lg border-2 transition-all font-medium ${
                          selectedTime === time
                            ? 'border-primary-600 bg-primary-50 text-primary-700'
                            : 'border-neutral-300 hover:border-primary-300 text-neutral-700'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={!selectedDate || !selectedTime}
              className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white py-4 rounded-xl font-semibold text-lg hover:from-primary-700 hover:to-primary-800 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 disabled:bg-neutral-300 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
            >
              Confirm Booking
            </button>
          </form>
        </div>

        <div className="mt-8 bg-primary-50 border border-primary-200 rounded-lg p-6">
          <h3 className="font-semibold text-primary-900 mb-2">What to Expect:</h3>
          <ul className="space-y-2 text-primary-800 text-sm">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>30-minute personalized consultation with a skincare expert</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Customized product recommendations based on your skin type</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Professional skincare routine guidance</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default BookConsultation;
