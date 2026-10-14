// Sample Seed Data for Tourist Guide Application
// All data is clearly identified for demonstration purposes

export const INITIAL_DESTINATIONS = [
  {
    id: "dest-tirupati",
    name: "Tirupati",
    state: "Andhra Pradesh",
    tagline: "Spiritual abode in the sacred Seshachalam Hills",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80",
    description: "Tirupati is renowned worldwide for Sri Venkateswara Swamy Temple atop the Seven Hills. Beyond the sacred pilgrimage, it offers ancient geology, tranquil waterfalls, and historical fortresses.",
    popularAttractions: [
      "Sri Venkateswara Temple (Tirumala)",
      "Silathoranam Natural Rock Arch",
      "Kapila Theertham Sacred Waterfall",
      "Chandragiri Fort & Palace",
      "Talakona Waterfalls"
    ],
    indicativeBudget: "₹3,500 – ₹7,000 / day",
    estimatedDuration: "2 - 3 Days",
    idealFor: ["Pilgrimage", "Culture", "Nature Walks", "Family"],
    bestSeason: "September to March",
    guideCount: 8,
    isFeatured: true
  },
  {
    id: "dest-hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    tagline: "City of Pearls, majestic Nizami heritage & aromatic biryani",
    image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=1000&q=80",
    description: "Hyderabad seamlessly blends historic grandeur with a bustling tech corridor. Wander through the medieval lanes of Charminar, marvel at Golconda Fort's acoustic architecture, and savor authentic Hyderabadi cuisine.",
    popularAttractions: [
      "Charminar & Laad Bazaar",
      "Golconda Fort & Light Show",
      "Qutb Shahi Tombs",
      "Ramoji Film City",
      "Salar Jung Museum"
    ],
    indicativeBudget: "₹4,000 – ₹8,500 / day",
    estimatedDuration: "3 - 4 Days",
    idealFor: ["Heritage", "Food Walks", "Shopping", "Architecture"],
    bestSeason: "October to February",
    guideCount: 12,
    isFeatured: true
  },
  {
    id: "dest-goa",
    name: "Goa",
    state: "Goa",
    tagline: "Sun-kissed beaches, Portuguese villas & laid-back tropical vibes",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80",
    description: "From the golden sands of Calangute and Anjuna to UNESCO-listed baroque churches of Old Goa and spice plantations, Goa offers coastal charm and vibrant nightlife.",
    popularAttractions: [
      "Basilica of Bom Jesus (Old Goa)",
      "Fort Aguada & Lighthouse",
      "Dudhsagar Waterfalls Trek",
      "Anjuna & Vagator Beaches",
      "Sahakari Spice Plantation"
    ],
    indicativeBudget: "₹5,000 – ₹11,000 / day",
    estimatedDuration: "3 - 5 Days",
    idealFor: ["Beaches", "Water Sports", "Nightlife", "Portuguese Heritage"],
    bestSeason: "November to March",
    guideCount: 15,
    isFeatured: true
  },
  {
    id: "dest-jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    tagline: "The regal Pink City with towering forts and vibrant bazaars",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80",
    description: "Jaipur forms part of India's famed Golden Triangle. Featuring the honeycomb facade of Hawa Mahal, the hilltop fortress of Amber, and kaleidoscopic hand-block printing crafts.",
    popularAttractions: [
      "Hawa Mahal (Palace of Winds)",
      "Amber Fort & Sheesh Mahal",
      "City Palace & Chandra Mahal",
      "Jantar Mantar Astronomical Observatory",
      "Nahargarh Fort Sunset View"
    ],
    indicativeBudget: "₹4,500 – ₹9,000 / day",
    estimatedDuration: "2 - 3 Days",
    idealFor: ["Royal History", "Handicrafts", "Photography", "Palaces"],
    bestSeason: "October to March",
    guideCount: 11,
    isFeatured: true
  },
  {
    id: "dest-kerala",
    name: "Kerala",
    state: "Kerala",
    tagline: "God's Own Country: tranquil backwaters, tea gardens & spice hills",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80",
    description: "Cruise slowly along palm-fringed canals on traditional kettuvallam houseboats in Alleppey, breathe mist in Munnar's tea estates, and witness Kathakali classical dance.",
    popularAttractions: [
      "Alleppey Backwaters & Houseboat",
      "Munnar Eravikulam Tea Hills",
      "Fort Kochi Chinese Fishing Nets",
      "Periyar Wildlife Sanctuary (Thekkady)",
      "Athirappilly Waterfalls"
    ],
    indicativeBudget: "₹4,800 – ₹10,000 / day",
    estimatedDuration: "4 - 6 Days",
    idealFor: ["Backwaters", "Eco-Tourism", "Ayurveda", "Tea Trails"],
    bestSeason: "September to March",
    guideCount: 14,
    isFeatured: true
  },
  {
    id: "dest-bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    tagline: "Garden City turned Silicon Valley with serene parks & craft breweries",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1000&q=80",
    description: "India's technological capital with pleasant weather year-round. Boasts century-old botanical conservatories, neo-Dravidian architecture, silk markets, and a booming culinary culture.",
    popularAttractions: [
      "Lalbagh Botanical Gardens & Glass House",
      "Bangalore Tudor Palace",
      "Vidhana Soudha State Legislature",
      "Cubbon Park & Karnataka Museum",
      "Bannerghatta Biological Safari"
    ],
    indicativeBudget: "₹3,800 – ₹8,000 / day",
    estimatedDuration: "2 - 3 Days",
    idealFor: ["Urban Exploration", "Gardens", "Breweries", "Tech & History"],
    bestSeason: "Throughout the year",
    guideCount: 9,
    isFeatured: true
  }
];

export const INITIAL_GUIDES = [
  {
    id: "guide-venkatesh",
    name: "Venkatesh Rao",
    email: "venkatesh.tirupati@guide.demo",
    phone: "+91 98490 12345",
    location: "Tirupati, Andhra Pradesh",
    destinationId: "dest-tirupati",
    supportedDestinations: ["Tirupati", "Chandragiri", "Srikalahasti"],
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    experienceYears: 12,
    languages: ["Telugu", "Hindi", "English", "Tamil"],
    specializations: ["Temple Pilgrimage & Rituals", "Local Mythology", "Historical Forts", "Queue Assistance"],
    pricePerDay: 1800,
    rating: 4.9,
    reviewCount: 38,
    isVerified: true,
    verificationStatus: "approved", // 'approved' | 'pending' | 'rejected'
    idProofType: "Government Tourist License",
    idProofNumber: "AP-TOUR-2014-8842",
    availability: "Available Today",
    isAvailable: true,
    bio: "Namaste! I have been welcoming pilgrims and travelers to sacred Tirupati for over 12 years. I assist with smooth darshan guidelines, local legends of the Seshachalam hills, authentic prasadam spots, and picturesque day trips to Chandragiri Fort.",
    servicesOffered: [
      "Full-Day Guided Sightseeing",
      "Temple Darshan Procedure Guidance",
      "Transportation & Cab Coordination",
      "Traditional Andhra Culinary Trail",
      "Emergency Local Translation Support"
    ],
    includedInFee: [
      "Guide full-day time (8 hours)",
      "Spiritual & historical commentary",
      "Local language translation",
      "Itinerary planning"
    ],
    excludedFromFee: [
      "Temple VIP darshan tickets",
      "Vehicle fuel & toll charges",
      "Food & restaurant dining expenses",
      "Hotel accommodation costs"
    ],
    category: "Pilgrimage & Heritage"
  },
  {
    id: "guide-ananya",
    name: "Ananya Sharma",
    email: "ananya.jaipur@guide.demo",
    phone: "+91 98290 54321",
    location: "Jaipur, Rajasthan",
    destinationId: "dest-jaipur",
    supportedDestinations: ["Jaipur", "Amber", "Samode"],
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    experienceYears: 8,
    languages: ["Hindi", "English", "French"],
    specializations: ["Royal Architecture", "Handicrafts & Gems", "Sunset Photography", "Rajasthani Cuisine"],
    pricePerDay: 2200,
    rating: 4.8,
    reviewCount: 29,
    isVerified: true,
    verificationStatus: "approved",
    idProofType: "Ministry of Tourism Certified License",
    idProofNumber: "IND-RJ-2017-4310",
    availability: "Available Tomorrow",
    isAvailable: true,
    bio: "Khammaghani! Master's degree in Indian History and an authorized Pink City guide. I love taking tourists beyond the tourist traps into hidden havelis, royal textile workshops, and the finest secret sunset spots.",
    servicesOffered: [
      "Forts & Palaces Heritage Walk",
      "Traditional Block-Printing Workshop Tour",
      "Royal Rajasthani Thali Food Guide",
      "Art & Jewelry Bargaining Assistance"
    ],
    includedInFee: [
      "Guide personal accompaniment",
      "Historical storytelling",
      "Artisan workshop access"
    ],
    excludedFromFee: [
      "Monument entrance camera fees",
      "Meals & transport"
    ],
    category: "Heritage & Culture"
  },
  {
    id: "guide-rajesh",
    name: "Rajesh Kumar",
    email: "rajesh.hyd@guide.demo",
    phone: "+91 94401 98765",
    location: "Hyderabad, Telangana",
    destinationId: "dest-hyderabad",
    supportedDestinations: ["Hyderabad", "Golconda", "Secunderabad"],
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    experienceYears: 6,
    languages: ["Telugu", "Urdu", "Hindi", "English"],
    specializations: ["Old City Food Walks", "Charminar Bazaars", "Golconda Acoustic Tour", "Pearl Shopping"],
    pricePerDay: 1500,
    rating: 4.7,
    reviewCount: 22,
    isVerified: true,
    verificationStatus: "approved",
    idProofType: "Telangana State Tour Guide Card",
    idProofNumber: "TG-HYD-2019-1120",
    availability: "Available Today",
    isAvailable: true,
    bio: "Born and raised in the heart of the Old City! I take pride in revealing the Nizami grandeur, authentic Irani chai stalls, Haleem joints, and acoustic secrets of the Golconda Fort.",
    servicesOffered: [
      "Old City Midnight Biryani & Chai Crawl",
      "Golconda Fort Walking Tour",
      "Laad Bazaar Lacquer Bangles Tour",
      "Auto/Cab Fair Price Negotiation"
    ],
    includedInFee: ["Full-day tour guide service", "Culture narration", "Market navigation"],
    excludedFromFee: ["Food tasting costs", "Entry fees"],
    category: "Food & Heritage"
  },
  {
    id: "guide-maria",
    name: "Maria Fernandez",
    email: "maria.goa@guide.demo",
    phone: "+91 98221 67890",
    location: "Goa",
    destinationId: "dest-goa",
    supportedDestinations: ["Goa", "Old Goa", "Dudhsagar", "Panaji"],
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    experienceYears: 9,
    languages: ["English", "Konkani", "Hindi", "Portuguese"],
    specializations: ["Latin Quarter Architecture", "Hidden Waterfalls", "Spice Trails", "Goan Seafood"],
    pricePerDay: 2500,
    rating: 4.95,
    reviewCount: 45,
    isVerified: true,
    verificationStatus: "approved",
    idProofType: "Goa Tourism Department License",
    idProofNumber: "GA-TOUR-2016-9021",
    availability: "Available This Weekend",
    isAvailable: true,
    bio: "Discover Goa beyond the overcrowded beaches! Walk with me through Fontainhas' pastel heritage alleys, learn our unique Indo-Portuguese culture, taste authentic vindaloo, and explore serene secluded beaches.",
    servicesOffered: [
      "Fontainhas Heritage Walk",
      "Dudhsagar Trek Assistance",
      "Old Goa Cathedral Architecture Tour",
      "Scooter & Taxi Rental Guidance"
    ],
    includedInFee: ["Guide accompanying time", "Historical stories", "Local recommendations"],
    excludedFromFee: ["Vehicle rentals", "Drinks & dining"],
    category: "Coastal & Culture"
  },
  {
    id: "guide-arvind",
    name: "Arvind Nair",
    email: "arvind.kerala@guide.demo",
    phone: "+91 94950 11223",
    location: "Kerala",
    destinationId: "dest-kerala",
    supportedDestinations: ["Kochi", "Alleppey", "Munnar"],
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    experienceYears: 10,
    languages: ["Malayalam", "English", "Tamil", "Hindi"],
    specializations: ["Backwater Houseboats", "Tea Plantation Ecology", "Ayurvedic Heritage", "Kathakali Art"],
    pricePerDay: 2000,
    rating: 4.85,
    reviewCount: 31,
    isVerified: true,
    verificationStatus: "approved",
    idProofType: "India Tourism Certified Guide",
    idProofNumber: "KL-COK-2015-7721",
    availability: "Available Today",
    isAvailable: true,
    bio: "Passionate naturalist and cultural ambassador of Kerala. I help tourists book genuine houseboats without middleman inflation, arrange spice farm walks, and experience authentic Kerala Sadya feasts.",
    servicesOffered: [
      "Alleppey Canal Village Walk",
      "Munnar High-Altitude Tea Trail",
      "Houseboat Booking Quality Assurance",
      "Ayurvedic Spa Authentic Guidance"
    ],
    includedInFee: ["Full-day guiding service", "Botanical & cultural commentary"],
    excludedFromFee: ["Houseboat fare", "Tea factory tickets"],
    category: "Nature & Eco-Tourism"
  },
  {
    id: "guide-sneha",
    name: "Sneha Patel",
    email: "sneha.blr@guide.demo",
    phone: "+91 97410 44556",
    location: "Bengaluru, Karnataka",
    destinationId: "dest-bengaluru",
    supportedDestinations: ["Bengaluru", "Mysuru"],
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    experienceYears: 5,
    languages: ["Kannada", "English", "Hindi", "Gujarati"],
    specializations: ["Urban Heritage Walks", "Botanical Tours", "Silk Weaving", "Craft Beer Scene"],
    pricePerDay: 1600,
    rating: 4.6,
    reviewCount: 14,
    isVerified: false,
    verificationStatus: "pending", // Pending admin approval demo!
    idProofType: "State Tourism Registration Certificate",
    idProofNumber: "KA-BLR-2022-3490",
    availability: "Available Tomorrow",
    isAvailable: true,
    bio: "Urban planner and passionate explorer of old Bangalore petes, Lalbagh centuries-old tree trails, and modern tech city culture.",
    servicesOffered: [
      "Lalbagh Botanical Walk",
      "Bangalore Palace & Pete Bazaars",
      "Traditional South Indian Filter Coffee Crawl"
    ],
    includedInFee: ["Full-day guide guidance", "Botanical insights"],
    excludedFromFee: ["Palace entry", "Transport"],
    category: "Urban & Nature"
  }
];

export const INITIAL_BOOKINGS = [
  {
    id: "bk-101",
    touristId: "user-tourist-1",
    touristName: "Rahul Sharma",
    touristEmail: "rahul.tourist@demo.com",
    touristPhone: "+91 98111 22334",
    guideId: "guide-venkatesh",
    guideName: "Venkatesh Rao",
    destinationName: "Tirupati",
    destinationId: "dest-tirupati",
    startDate: "2026-10-25",
    endDate: "2026-10-26",
    daysCount: 2,
    travelersCount: 3,
    selectedServices: [
      "Full-Day Guided Sightseeing",
      "Temple Darshan Procedure Guidance",
      "Transportation & Cab Coordination"
    ],
    status: "Completed", // Pending | Accepted | In Progress | Completed | Rejected | Cancelled
    estimatedGuideFee: 3600, // 1800 * 2
    estimatedTransportFee: 2400,
    estimatedTotalBudget: 9500,
    specialRequests: "Elderly parents traveling; need easy steps and shaded resting points.",
    createdAt: "2026-10-10T10:30:00Z",
    hasItinerary: true,
    hasReview: true
  },
  {
    id: "bk-102",
    touristId: "user-tourist-1",
    touristName: "Rahul Sharma",
    touristEmail: "rahul.tourist@demo.com",
    touristPhone: "+91 98111 22334",
    guideId: "guide-rajesh",
    guideName: "Rajesh Kumar",
    destinationName: "Hyderabad",
    destinationId: "dest-hyderabad",
    startDate: "2026-11-05",
    endDate: "2026-11-06",
    daysCount: 2,
    travelersCount: 2,
    selectedServices: [
      "Old City Midnight Biryani & Chai Crawl",
      "Golconda Fort Walking Tour"
    ],
    status: "Accepted",
    estimatedGuideFee: 3000,
    estimatedTransportFee: 1500,
    estimatedTotalBudget: 7500,
    specialRequests: "Would love to try authentic Dum Biryani at an old-school local spot.",
    createdAt: "2026-10-12T14:15:00Z",
    hasItinerary: true,
    hasReview: false
  }
];

export const INITIAL_ITINERARIES = {
  "bk-101": {
    bookingId: "bk-101",
    destination: "Tirupati",
    guideName: "Venkatesh Rao",
    title: "2-Day Tirupati Spiritual & Heritage Immersion",
    totalEstimatedExpenses: 9500,
    emergencyContacts: {
      guideEmergency: "+91 98490 12345",
      policeHelpline: "100 / 112",
      medicalEmergency: "SVIMS Hospital: 0877-2287777",
      touristInfoCenter: "0877-2264252"
    },
    days: [
      {
        day: 1,
        date: "2026-10-25",
        theme: "Sacred Tirumala & Divine Sightseeing",
        activities: [
          {
            time: "07:00 AM - 08:30 AM",
            activity: "Alipiri Footpath or Ghat Road Ascent",
            location: "Tirumala Ghat",
            details: "Scenic drive up the Seven Hills with stops at viewpoints overlooking the valley."
          },
          {
            time: "09:30 AM - 01:30 PM",
            activity: "Sri Venkateswara Swamy Darshan Guidance",
            location: "Tirumala Sanctum",
            details: "Assisted entry queue, explanation of the sanctum's ancient Pallava & Chola inscriptions, and Laddu Prasadam collection."
          },
          {
            time: "02:30 PM - 04:30 PM",
            activity: "Silathoranam Natural Geological Arch & Chakra Theertham",
            location: "Tirumala Hills",
            details: "Rare pre-Cambrian geological rock arch and sacred natural freshwater pool surrounded by verdant forests."
          },
          {
            time: "05:30 PM - 07:00 PM",
            activity: "Sunset from Srivari Pada & Evening Arati",
            location: "Highest point of Tirumala",
            details: "Breathtaking panoramic view of the Eastern Ghats."
          }
        ],
        foodRecommendations: [
          {
            type: "Pure Vegetarian",
            name: "Annaprasadam Complex (Tirumala)",
            dish: "Traditional Free Prasadam / Satvik Sambar Rice & Sweet Pongal",
            approxCost: "Free (Voluntary donation)",
            notes: "Served with utmost reverence to tens of thousands of pilgrims daily."
          },
          {
            type: "Vegetarian Tiffins",
            name: "Bhimas Deluxe / Hotel Mayura",
            dish: "Ghee Roast Dosa, Filter Coffee & Rava Khichdi",
            approxCost: "₹180 per person",
            notes: "Located near Railway Station, fast service and hygienic."
          }
        ],
        accommodationRecommendations: [
          {
            category: "Mid-Range",
            name: "Fortune Select Grand Ridge (Near Shilparamam)",
            approxPrice: "₹4,200 / night",
            amenities: "AC, Valley View, Multi-cuisine vegetarian dining"
          },
          {
            category: "Budget Friendly",
            name: "TTD Srinivasam Pilgrims Guest Complex",
            approxPrice: "₹600 - ₹1,200 / night",
            amenities: "Clean rooms, hot water, direct TTD bus terminal access"
          }
        ],
        transportTips: "TTD operates free 'Dharma Ratham' buses within Tirumala. For travel between Tirupati and Tirumala, pre-arranged verified private cabs charge ₹1,200 - ₹1,500 round trip."
      },
      {
        day: 2,
        date: "2026-10-26",
        theme: "Heritage Fortresses & Nature Springs",
        activities: [
          {
            time: "08:00 AM - 10:30 AM",
            activity: "Kapila Theertham & Waterfall Temple",
            location: "Foot of Seshachalam Hills",
            details: "Ancient Shiva shrine nestled right at the base of a roaring mountain waterfall."
          },
          {
            time: "11:30 AM - 02:00 PM",
            activity: "Chandragiri Fort & Raja Mahal Archaeological Museum",
            location: "Chandragiri (14 km west)",
            details: "11th-century Vijayanagara fortress with Indo-Sarcenic architecture, palace courtyards, and ancient crown jewel vaults."
          },
          {
            time: "03:30 PM - 06:00 PM",
            activity: "Talakona Forest & Medicinal Springs Trail",
            location: "Sri Venkateswara National Park",
            details: "Gentle nature walk to Andhra Pradesh's highest waterfall (270 ft), surrounded by medicinal flora."
          }
        ],
        foodRecommendations: [
          {
            type: "Authentic Andhra Lunch",
            name: "Andhra Spice Restaurant",
            dish: "Unlimited Andhra Banana Leaf Thali with Pappu, Podi & Guntur Curry",
            approxCost: "₹250 per person",
            notes: "Both Veg and Non-Veg sections strictly segregated."
          }
        ],
        accommodationRecommendations: [
          {
            category: "Budget Stay",
            name: "Hotel Bliss Tirupati",
            approxPrice: "₹2,200 / night",
            amenities: "Central location, family suites, breakfast included"
          }
        ],
        transportTips: "Guide coordinates a licensed air-conditioned taxi for the Chandragiri-Talakona circuit at fixed pre-negotiated rates."
      }
    ]
  },
  "bk-102": {
    bookingId: "bk-102",
    destination: "Hyderabad",
    guideName: "Rajesh Kumar",
    title: "Hyderabad Heritage & Biryani Trail",
    totalEstimatedExpenses: 7500,
    emergencyContacts: {
      guideEmergency: "+91 94401 98765",
      policeHelpline: "100",
      medicalEmergency: "Osmania General Hospital: 040-24600121",
      touristInfoCenter: "040-23450444"
    },
    days: [
      {
        day: 1,
        date: "2026-11-05",
        theme: "Charminar & Nizami Flavors",
        activities: [
          {
            time: "09:00 AM - 12:00 PM",
            activity: "Charminar, Mecca Masjid & Clock Tower",
            location: "Old City",
            details: "Walk through 430 years of history and panoramic view from the balcony."
          },
          {
            time: "01:00 PM - 03:00 PM",
            activity: "Authentic Dum Biryani Feast",
            location: "Shadab / Cafe Bahar",
            details: "Wood-fired slow-cooked Hyderabadi mutton biryani with mirchi ka salan."
          },
          {
            time: "04:00 PM - 07:00 PM",
            activity: "Chowmahalla Palace & Laad Bazaar",
            location: "Motigalli",
            details: "Grand Durbar Hall, vintage Rolls Royce collection, and handcrafted lac bangles."
          }
        ],
        foodRecommendations: [
          {
            type: "Non-Veg Specialty",
            name: "Hotel Shadab (Ghansi Bazaar)",
            dish: "Mutton Dum Biryani & Paya with Sheermal",
            approxCost: "₹350 per person",
            notes: "Iconic culinary institution, prepare for energetic ambiance."
          },
          {
            type: "Vegetarian Choice",
            name: "Taj Mahal Hotel (Abids)",
            dish: "South Indian Thali & Crispy Butter Masala Dosa",
            approxCost: "₹220 per person",
            notes: "Classic heritage pure vegetarian restaurant since 1952."
          }
        ],
        accommodationRecommendations: [
          {
            category: "Mid-Range",
            name: "Courtyard by Marriott Hyderabad",
            approxPrice: "₹4,500 / night",
            amenities: "Hussain Sagar lake view, rooftop pool"
          },
          {
            category: "Budget Friendly",
            name: "Hotel Grand Solitaire (Parklane)",
            approxPrice: "₹1,800 / night",
            amenities: "Comfortable rooms, metro connectivity"
          }
        ],
        transportTips: "Hyderabad Metro connects Hi-Tech city to Old City (MGBS). Guide handles auto rickshaw meter rates."
      }
    ]
  }
};

export const INITIAL_REVIEWS = [
  {
    id: "rev-201",
    guideId: "guide-venkatesh",
    bookingId: "bk-101",
    touristName: "Rahul Sharma",
    touristAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    behaviorRating: 5,
    pricingRating: 5,
    experienceRating: 5,
    tripDate: "October 2026",
    comment: "Venkatesh ji was phenomenal! With elderly parents in tow, his intimate knowledge of Tirumala shortcuts and serene viewpoints turned what could have been an exhausting trip into a blissful, spiritual experience. Very transparent pricing!",
    destination: "Tirupati",
    createdAt: "2026-10-13T16:00:00Z",
    isVerifiedBooking: true
  },
  {
    id: "rev-202",
    guideId: "guide-venkatesh",
    bookingId: "bk-demo-old",
    touristName: "Pooja Hegde",
    touristAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    behaviorRating: 5,
    pricingRating: 4.8,
    experienceRating: 5,
    tripDate: "September 2026",
    comment: "Chandragiri Fort history narration was fascinating! He even arranged safe and delicious satvik food for our children. Highly recommended guide for Tirupati.",
    destination: "Tirupati",
    createdAt: "2026-09-28T11:20:00Z",
    isVerifiedBooking: true
  },
  {
    id: "rev-203",
    guideId: "guide-maria",
    bookingId: "bk-demo-goa",
    touristName: "David Miller",
    touristAvatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    behaviorRating: 5,
    pricingRating: 4.9,
    experienceRating: 5,
    tripDate: "August 2026",
    comment: "Maria showed us a completely untouched side of Goa. The heritage walk in Fontainhas and the spice farm lunch were unforgettable.",
    destination: "Goa",
    createdAt: "2026-08-15T09:40:00Z",
    isVerifiedBooking: true
  }
];

export const INITIAL_MESSAGES = [
  {
    id: "msg-1",
    bookingId: "bk-101",
    senderId: "user-tourist-1",
    senderName: "Rahul Sharma",
    senderRole: "tourist",
    message: "Namaste Venkatesh ji! We will arrive at Tirupati Railway Station around 6:30 AM. Will that give us enough time for Day 1?",
    timestamp: "2026-10-11T09:15:00Z"
  },
  {
    id: "msg-2",
    bookingId: "bk-101",
    senderId: "guide-venkatesh",
    senderName: "Venkatesh Rao",
    senderRole: "guide",
    message: "Namaste Rahul ji! Yes, 6:30 AM is ideal. I will personally receive you near the main exit with our assigned cab. Please carry your government photo IDs for the Tirumala hill checkpoint.",
    timestamp: "2026-10-11T09:20:00Z"
  },
  {
    id: "msg-3",
    bookingId: "bk-101",
    senderId: "user-tourist-1",
    senderName: "Rahul Sharma",
    senderRole: "tourist",
    message: "Understood! My mother has mild arthritis, so please keep walking intervals relaxed.",
    timestamp: "2026-10-11T09:25:00Z"
  },
  {
    id: "msg-4",
    bookingId: "bk-101",
    senderId: "guide-venkatesh",
    senderName: "Venkatesh Rao",
    senderRole: "guide",
    message: "Rest assured. I have planned shaded rests and golf cart access options inside Tirumala. Looking forward to our trip!",
    timestamp: "2026-10-11T09:30:00Z"
  }
];

export const DEMO_USERS = {
  tourist: {
    id: "user-tourist-1",
    name: "Rahul Sharma",
    email: "rahul.tourist@demo.com",
    role: "tourist",
    phone: "+91 98111 22334",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
    city: "New Delhi",
    bio: "Passionate traveler who loves cultural heritage, local food trails, and spiritual sanctuaries."
  },
  guide: {
    id: "guide-venkatesh",
    name: "Venkatesh Rao",
    email: "venkatesh.tirupati@guide.demo",
    role: "guide",
    phone: "+91 98490 12345",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    city: "Tirupati",
    experienceYears: 12,
    rating: 4.9,
    pricePerDay: 1800,
    isVerified: true
  },
  admin: {
    id: "user-admin-1",
    name: "Administrator (Kanishk)",
    email: "admin@touristguide.demo",
    role: "admin",
    phone: "+91 99999 00000",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    city: "Headquarters"
  }
};
