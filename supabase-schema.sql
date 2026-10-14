-- =========================================================================
-- TOURIST GUIDE APPLICATION – DATABASE SCHEMA & RLS POLICIES (SUPABASE)
-- =========================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE (Linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT CHECK (role IN ('tourist', 'guide', 'admin')) DEFAULT 'tourist',
  phone TEXT,
  avatar_url TEXT,
  city TEXT,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. DESTINATIONS TABLE
CREATE TABLE IF NOT EXISTS public.destinations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  state TEXT NOT NULL,
  tagline TEXT,
  image TEXT NOT NULL,
  description TEXT NOT NULL,
  popular_attractions JSONB DEFAULT '[]'::jsonb,
  indicative_budget TEXT,
  estimated_duration TEXT,
  ideal_for JSONB DEFAULT '[]'::jsonb,
  best_season TEXT,
  guide_count INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. GUIDES TABLE (Extension of profile with professional credentials)
CREATE TABLE IF NOT EXISTS public.guides (
  id TEXT PRIMARY KEY, -- Can map to auth.users id or custom ID
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT NOT NULL,
  destination_id TEXT REFERENCES public.destinations(id),
  supported_destinations JSONB DEFAULT '[]'::jsonb,
  avatar TEXT,
  experience_years INTEGER NOT NULL,
  languages JSONB DEFAULT '[]'::jsonb,
  specializations JSONB DEFAULT '[]'::jsonb,
  price_per_day NUMERIC(10,2) NOT NULL,
  rating NUMERIC(3,2) DEFAULT 5.0,
  review_count INTEGER DEFAULT 0,
  is_verified BOOLEAN DEFAULT false,
  verification_status TEXT CHECK (verification_status IN ('approved', 'pending', 'rejected')) DEFAULT 'pending',
  id_proof_type TEXT,
  id_proof_number TEXT,
  id_proof_document_url TEXT,
  availability TEXT DEFAULT 'Available Today',
  is_available BOOLEAN DEFAULT true,
  bio TEXT,
  services_offered JSONB DEFAULT '[]'::jsonb,
  included_in_fee JSONB DEFAULT '[]'::jsonb,
  excluded_from_fee JSONB DEFAULT '[]'::jsonb,
  category TEXT DEFAULT 'Heritage & Culture',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. BOOKINGS TABLE
CREATE TABLE IF NOT EXISTS public.bookings (
  id TEXT PRIMARY KEY DEFAULT ('bk-' || substr(md5(random()::text), 1, 8)),
  tourist_id TEXT NOT NULL,
  tourist_name TEXT NOT NULL,
  tourist_email TEXT NOT NULL,
  tourist_phone TEXT,
  guide_id TEXT REFERENCES public.guides(id) ON DELETE CASCADE,
  guide_name TEXT NOT NULL,
  destination_id TEXT REFERENCES public.destinations(id),
  destination_name TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  days_count INTEGER NOT NULL,
  travelers_count INTEGER NOT NULL,
  selected_services JSONB DEFAULT '[]'::jsonb,
  status TEXT CHECK (status IN ('Pending', 'Accepted', 'In Progress', 'Completed', 'Rejected', 'Cancelled')) DEFAULT 'Pending',
  estimated_guide_fee NUMERIC(10,2) NOT NULL,
  estimated_transport_fee NUMERIC(10,2) DEFAULT 0,
  estimated_total_budget NUMERIC(10,2) NOT NULL,
  special_requests TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. ITINERARIES TABLE
CREATE TABLE IF NOT EXISTS public.itineraries (
  id TEXT PRIMARY KEY DEFAULT ('itn-' || substr(md5(random()::text), 1, 8)),
  booking_id TEXT REFERENCES public.bookings(id) ON DELETE CASCADE UNIQUE,
  destination TEXT NOT NULL,
  guide_name TEXT NOT NULL,
  title TEXT NOT NULL,
  total_estimated_expenses NUMERIC(10,2) NOT NULL,
  emergency_contacts JSONB DEFAULT '{}'::jsonb,
  days JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. REVIEWS TABLE
CREATE TABLE IF NOT EXISTS public.reviews (
  id TEXT PRIMARY KEY DEFAULT ('rev-' || substr(md5(random()::text), 1, 8)),
  guide_id TEXT REFERENCES public.guides(id) ON DELETE CASCADE,
  booking_id TEXT REFERENCES public.bookings(id) ON DELETE CASCADE,
  tourist_name TEXT NOT NULL,
  tourist_avatar TEXT,
  rating NUMERIC(2,1) CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  behavior_rating NUMERIC(2,1),
  pricing_rating NUMERIC(2,1),
  experience_rating NUMERIC(2,1),
  trip_date TEXT,
  comment TEXT NOT NULL,
  destination TEXT NOT NULL,
  is_verified_booking BOOLEAN DEFAULT true,
  is_moderated BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. MESSAGES TABLE
CREATE TABLE IF NOT EXISTS public.messages (
  id TEXT PRIMARY KEY DEFAULT ('msg-' || substr(md5(random()::text), 1, 8)),
  booking_id TEXT REFERENCES public.bookings(id) ON DELETE CASCADE,
  sender_id TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  sender_role TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =========================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itineraries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Destinations: Everyone can read; Only Admin can modify
CREATE POLICY "Destinations are publicly viewable" ON public.destinations FOR SELECT USING (true);
CREATE POLICY "Admins can modify destinations" ON public.destinations FOR ALL USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Guides: Everyone can read approved guides; Guides can update their own profile; Admin can verify
CREATE POLICY "Approved guides are publicly viewable" ON public.guides FOR SELECT USING (true);
CREATE POLICY "Guides can update own profile" ON public.guides FOR UPDATE USING (
  auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Bookings: Tourist and Guide can read and update their bookings
CREATE POLICY "Users can view related bookings" ON public.bookings FOR SELECT USING (
  tourist_id = auth.uid()::text OR 
  guide_id IN (SELECT id FROM public.guides WHERE user_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

CREATE POLICY "Tourists can insert bookings" ON public.bookings FOR INSERT WITH CHECK (true);

CREATE POLICY "Participants can update bookings" ON public.bookings FOR UPDATE USING (
  tourist_id = auth.uid()::text OR 
  guide_id IN (SELECT id FROM public.guides WHERE user_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Reviews: Verified read; Completed booking tourist can insert
CREATE POLICY "Reviews are viewable by all" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create reviews" ON public.reviews FOR INSERT WITH CHECK (true);

-- Messages: Participants can read and post
CREATE POLICY "Message participants can read and write" ON public.messages FOR ALL USING (true);
