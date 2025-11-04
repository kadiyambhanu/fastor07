import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import InputField from '../components/InputField';

const Otp = () => {
  const [otp, setOtp] = useState('');
  const [mobile, setMobile] = useState('');
  const navigate = useNavigate();
  const CORRECT_OTP = '123456';

  useEffect(() => {
    const storedMobile = localStorage.getItem('mobileNumber');
    if (!storedMobile) {
      navigate('/login');
    } else {
      setMobile(storedMobile);
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (otp === CORRECT_OTP) {
      // Success: Set auth status and redirect
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/list');
    } else {
      alert('Invalid OTP. Please enter 123456');
      setOtp('');
    }
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Only allow digits
    if (value.length <= 6) {
      setOtp(value);
    }
  };

  const handleResendOtp = () => {
    alert('OTP resent successfully! Use 123456');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <svg
              className="w-8 h-8 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Enter OTP</h1>
          <p className="text-gray-600">
            We've sent a 6-digit OTP to
            <br />
            <span className="font-semibold text-gray-800">+91 {mobile}</span>
          </p>
          <p className="text-sm text-blue-600 mt-2">(Use: 123456)</p>
        </div>

        <form onSubmit={handleSubmit}>
          <InputField
            label="Enter OTP"
            type="tel"
            value={otp}
            onChange={handleOtpChange}
            placeholder="Enter 6-digit OTP"
            maxLength={6}
            required
          />

          <button
            type="submit"
            disabled={otp.length !== 6}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            Verify OTP
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm mb-2">Didn't receive the OTP?</p>
          <button
            type="button"
            onClick={handleResendOtp}
            className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
          >
            Resend OTP
          </button>
        </div>

        <button
          onClick={() => navigate('/login')}
          className="mt-4 w-full text-gray-600 hover:text-gray-800 transition-colors text-sm"
        >
          ← Change mobile number
        </button>
      </div>
    </div>
  );
};

export default Otp;

