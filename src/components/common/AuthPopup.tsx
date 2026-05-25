import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { X, Save } from 'lucide-react';
import './AuthPopup.css';

const AuthPopup: React.FC = () => {
  const { user } = useAuth();
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Show popup if no user is logged in, but only show it once per session
    const hasSeenPopup = sessionStorage.getItem('focusflow_seen_auth_popup');
    if (!user && !hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        sessionStorage.setItem('focusflow_seen_auth_popup', 'true');
      }, 2000); // show after 2 seconds
      return () => clearTimeout(timer);
    }
  }, [user]);

  if (!isVisible) return null;

  return (
    <div className="auth-popup-overlay">
      <div className="auth-popup">
        <button className="close-popup" onClick={() => setIsVisible(false)}>
          <X size={20} />
        </button>
        <div className="popup-icon">
          <Save size={32} />
        </div>
        <h3>Save Your Progress?</h3>
        <p>You are currently using FocusFlow as a guest. Your data is saved locally on this browser.</p>
        <p className="popup-highlight">Create an account to sync your progress, XP, and badges across all your devices!</p>
        
        <div className="popup-actions">
          <button className="primary-btn" onClick={() => {
            setIsVisible(false);
            navigate('/auth');
          }}>
            Log In / Sign Up
          </button>
          <button className="secondary-btn" onClick={() => setIsVisible(false)}>
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPopup;
