import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_USERS } from '../data/sampleData';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Initialize with Tourist demo user by default for instant hackathon evaluation
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_current_user');
      return saved ? JSON.parse(saved) : DEMO_USERS.tourist;
    } catch {
      return DEMO_USERS.tourist;
    }
  });

  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('tg_current_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('tg_current_user');
      }
    } catch (e) {
      console.error('Failed to sync auth user to localStorage', e);
    }
  }, [currentUser]);

  const showToast = (message, type = 'info') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Quick switch between Demo accounts for Hackathon Judges
  const switchDemoRole = (roleKey) => {
    if (DEMO_USERS[roleKey]) {
      const newUser = DEMO_USERS[roleKey];
      setCurrentUser(newUser);
      showToast(`Switched account to: ${newUser.name} (${newUser.role.toUpperCase()})`, 'success');
    }
  };

  const login = (email, password, role = 'tourist') => {
    // If standard demo accounts used:
    if (role === 'admin' || email.includes('admin')) {
      setCurrentUser(DEMO_USERS.admin);
      showToast('Logged in as Administrator', 'success');
      return { success: true, user: DEMO_USERS.admin };
    }
    if (role === 'guide' || email.includes('guide')) {
      setCurrentUser(DEMO_USERS.guide);
      showToast('Logged in as Local Guide (Venkatesh Rao)', 'success');
      return { success: true, user: DEMO_USERS.guide };
    }
    
    // Otherwise create or log into tourist
    const touristUser = {
      id: `user-tourist-${Date.now()}`,
      name: email.split('@')[0] || 'Traveler',
      email: email,
      role: 'tourist',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      phone: '+91 98765 43210',
      city: 'Traveler City'
    };
    setCurrentUser(touristUser);
    showToast(`Welcome back, ${touristUser.name}!`, 'success');
    return { success: true, user: touristUser };
  };

  const registerTourist = (data) => {
    const newUser = {
      id: `user-tourist-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: 'tourist',
      phone: data.phone || '+91 98000 00000',
      city: data.city || 'India',
      avatar: data.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
    };
    setCurrentUser(newUser);
    showToast(`Tourist account created for ${newUser.name}!`, 'success');
    return { success: true, user: newUser };
  };

  const registerGuide = (data) => {
    const newGuide = {
      id: `guide-${Date.now()}`,
      name: data.name,
      email: data.email,
      role: 'guide',
      phone: data.phone,
      city: data.city,
      location: data.location || data.city,
      avatar: data.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      experienceYears: Number(data.experienceYears) || 3,
      languages: data.languages || ['English', 'Hindi'],
      specializations: data.specializations || ['Heritage Walk', 'Food Tour'],
      pricePerDay: Number(data.pricePerDay) || 1500,
      destinationId: data.destinationId || 'dest-tirupati',
      supportedDestinations: [data.city || 'Tirupati'],
      rating: 5.0,
      reviewCount: 0,
      isVerified: false,
      verificationStatus: 'pending',
      idProofType: data.idProofType || 'Government ID Card',
      idProofNumber: data.idProofNumber || 'ID-TEMP-9988',
      availability: 'Available Upon Request',
      isAvailable: true,
      bio: data.bio || 'Passionate local guide eager to showcase hidden gems and authentic culture.',
      servicesOffered: [
        'Guided Heritage Walk',
        'Local Food and Street Culture Tour',
        'Transportation Advisory'
      ],
      includedInFee: ['Guide accompanying time', 'Local navigation'],
      excludedFromFee: ['Personal transport', 'Meals and entry tickets'],
      category: data.category || 'Culture & Heritage'
    };
    setCurrentUser(newGuide);
    showToast(`Guide registration submitted! Verification is pending review.`, 'warning');
    return { success: true, user: newGuide };
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Logged out successfully', 'info');
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        login,
        registerTourist,
        registerGuide,
        switchDemoRole,
        logout,
        toastMessage,
        showToast
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
