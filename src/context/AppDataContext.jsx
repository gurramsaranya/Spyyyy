import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_DESTINATIONS,
  INITIAL_GUIDES,
  INITIAL_BOOKINGS,
  INITIAL_ITINERARIES,
  INITIAL_REVIEWS,
  INITIAL_MESSAGES
} from '../data/sampleData';

const AppDataContext = createContext();

export function AppDataProvider({ children }) {
  // Load initial states from localStorage or sampleData
  const [destinations, setDestinations] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_destinations');
      return saved ? JSON.parse(saved) : INITIAL_DESTINATIONS;
    } catch {
      return INITIAL_DESTINATIONS;
    }
  });

  const [guides, setGuides] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_guides');
      return saved ? JSON.parse(saved) : INITIAL_GUIDES;
    } catch {
      return INITIAL_GUIDES;
    }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_bookings');
      return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
    } catch {
      return INITIAL_BOOKINGS;
    }
  });

  const [itineraries, setItineraries] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_itineraries');
      return saved ? JSON.parse(saved) : INITIAL_ITINERARIES;
    } catch {
      return INITIAL_ITINERARIES;
    }
  });

  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('tg_messages');
      return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
    } catch {
      return INITIAL_MESSAGES;
    }
  });

  // Sync state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tg_destinations', JSON.stringify(destinations));
      localStorage.setItem('tg_guides', JSON.stringify(guides));
      localStorage.setItem('tg_bookings', JSON.stringify(bookings));
      localStorage.setItem('tg_itineraries', JSON.stringify(itineraries));
      localStorage.setItem('tg_reviews', JSON.stringify(reviews));
      localStorage.setItem('tg_messages', JSON.stringify(messages));
    } catch (e) {
      console.error('Failed to sync app data to localStorage', e);
    }
  }, [destinations, guides, bookings, itineraries, reviews, messages]);

  // Reset demo data helper
  const resetDemoData = () => {
    setDestinations(INITIAL_DESTINATIONS);
    setGuides(INITIAL_GUIDES);
    setBookings(INITIAL_BOOKINGS);
    setItineraries(INITIAL_ITINERARIES);
    setReviews(INITIAL_REVIEWS);
    setMessages(INITIAL_MESSAGES);
    localStorage.clear();
  };

  // Check if a guide has an overlapping confirmed/accepted booking
  const checkBookingOverlap = (guideId, startDate, endDate, excludeBookingId = null) => {
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();

    return bookings.some((b) => {
      if (b.guideId !== guideId) return false;
      if (excludeBookingId && b.id === excludeBookingId) return false;
      // Overlap only matters if status is Accepted or In Progress
      if (b.status !== 'Accepted' && b.status !== 'In Progress') return false;

      const bStart = new Date(b.startDate).getTime();
      const bEnd = new Date(b.endDate).getTime();

      // Overlap logic: start <= bEnd && end >= bStart
      return start <= bEnd && end >= bStart;
    });
  };

  // Create a new booking
  const createBooking = (bookingData) => {
    // Check overlap first
    const isOverlapping = checkBookingOverlap(
      bookingData.guideId,
      bookingData.startDate,
      bookingData.endDate
    );

    if (isOverlapping) {
      return {
        success: false,
        error: 'This local guide already has a confirmed booking for the selected dates. Please choose different dates or another guide.'
      };
    }

    const newBooking = {
      id: `bk-${Date.now().toString().slice(-6)}`,
      ...bookingData,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      hasItinerary: false,
      hasReview: false
    };

    setBookings((prev) => [newBooking, ...prev]);

    // Send an automated initial system notification in chat
    const initialMsg = {
      id: `msg-${Date.now()}`,
      bookingId: newBooking.id,
      senderId: newBooking.touristId,
      senderName: newBooking.touristName,
      senderRole: 'tourist',
      message: `Hello! I have requested a ${newBooking.daysCount}-day guided tour for ${newBooking.destinationName} from ${newBooking.startDate} to ${newBooking.endDate}. Looking forward to connecting!`,
      timestamp: new Date().toISOString()
    };
    setMessages((prev) => [...prev, initialMsg]);

    return { success: true, booking: newBooking };
  };

  // Update booking status (Guide / Admin / Tourist)
  const updateBookingStatus = (bookingId, newStatus) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return { success: false, error: 'Booking not found' };

    // If accepting, check overlap again
    if (newStatus === 'Accepted') {
      const isOverlapping = checkBookingOverlap(
        booking.guideId,
        booking.startDate,
        booking.endDate,
        bookingId
      );
      if (isOverlapping) {
        return {
          success: false,
          error: 'Cannot accept: Overlapping booking confirmed with another tourist for these dates.'
        };
      }
    }

    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
    );

    // Send status change chat message
    const statusMsg = {
      id: `msg-${Date.now()}`,
      bookingId: bookingId,
      senderId: 'system',
      senderName: 'Tourist Guide Assistant',
      senderRole: 'system',
      message: `Trip status updated to: "${newStatus}".`,
      timestamp: new Date().toISOString()
    };
    setMessages((prev) => [...prev, statusMsg]);

    return { success: true };
  };

  // Itinerary creation & management
  const saveItinerary = (itineraryData) => {
    setItineraries((prev) => ({
      ...prev,
      [itineraryData.bookingId]: {
        ...itineraryData,
        updatedAt: new Date().toISOString()
      }
    }));

    // Update booking flag
    setBookings((prev) =>
      prev.map((b) =>
        b.id === itineraryData.bookingId ? { ...b, hasItinerary: true } : b
      )
    );

    // Add chat update
    const noticeMsg = {
      id: `msg-${Date.now()}`,
      bookingId: itineraryData.bookingId,
      senderId: 'system',
      senderName: 'System',
      senderRole: 'system',
      message: `Guide updated the official trip itinerary: "${itineraryData.title}". Check your dashboard for day-wise sightseeing and recommendations!`,
      timestamp: new Date().toISOString()
    };
    setMessages((prev) => [...prev, noticeMsg]);

    return { success: true };
  };

  // Guide Verification (Admin action)
  const updateGuideVerification = (guideId, status) => {
    setGuides((prev) =>
      prev.map((g) => {
        if (g.id === guideId) {
          const isApproved = status === 'approved';
          return {
            ...g,
            verificationStatus: status,
            isVerified: isApproved
          };
        }
        return g;
      })
    );
    return { success: true };
  };

  // Add Review & recalculate guide rating
  const addReview = (reviewData) => {
    const booking = bookings.find((b) => b.id === reviewData.bookingId);
    if (!booking) {
      return { success: false, error: 'Booking not found.' };
    }
    if (booking.status !== 'Completed') {
      return {
        success: false,
        error: 'Only completed bookings can submit verified reviews.'
      };
    }

    const newReview = {
      id: `rev-${Date.now().toString().slice(-6)}`,
      ...reviewData,
      createdAt: new Date().toISOString(),
      isVerifiedBooking: true,
      isModerated: true
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);

    // Recalculate guide's dynamic rating
    const guideReviews = updatedReviews.filter(
      (r) => r.guideId === reviewData.guideId && r.isModerated
    );
    const avgRating =
      guideReviews.reduce((acc, r) => acc + Number(r.rating), 0) /
      guideReviews.length;

    setGuides((prev) =>
      prev.map((g) =>
        g.id === reviewData.guideId
          ? {
              ...g,
              rating: Number(avgRating.toFixed(1)),
              reviewCount: guideReviews.length
            }
          : g
      )
    );

    // Mark booking as reviewed
    setBookings((prev) =>
      prev.map((b) =>
        b.id === reviewData.bookingId ? { ...b, hasReview: true } : b
      )
    );

    return { success: true, review: newReview };
  };

  // Send in-app chat message
  const sendMessage = (bookingId, senderId, senderName, senderRole, text) => {
    if (!text || !text.trim()) return;
    const newMsg = {
      id: `msg-${Date.now()}`,
      bookingId,
      senderId,
      senderName,
      senderRole,
      message: text.trim(),
      timestamp: new Date().toISOString()
    };
    setMessages((prev) => [...prev, newMsg]);
    return newMsg;
  };

  // Admin add / update destination
  const saveDestination = (destData) => {
    if (destData.id && destinations.some((d) => d.id === destData.id)) {
      setDestinations((prev) =>
        prev.map((d) => (d.id === destData.id ? { ...d, ...destData } : d))
      );
    } else {
      const newDest = {
        ...destData,
        id: `dest-${destData.name.toLowerCase().replace(/\\s+/g, '-')}`
      };
      setDestinations((prev) => [...prev, newDest]);
    }
    return { success: true };
  };

  // Admin delete destination
  const deleteDestination = (destId) => {
    setDestinations((prev) => prev.filter((d) => d.id !== destId));
    return { success: true };
  };

  // Admin toggle review moderation
  const toggleReviewModeration = (reviewId) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId ? { ...r, isModerated: !r.isModerated } : r
      )
    );
    return { success: true };
  };

  return (
    <AppDataContext.Provider
      value={{
        destinations,
        guides,
        bookings,
        itineraries,
        reviews,
        messages,
        resetDemoData,
        checkBookingOverlap,
        createBooking,
        updateBookingStatus,
        saveItinerary,
        updateGuideVerification,
        addReview,
        sendMessage,
        saveDestination,
        deleteDestination,
        toggleReviewModeration
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  return useContext(AppDataContext);
}
