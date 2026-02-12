// ============================================
// GUNJANFLIX CONFIGURATION
// ============================================
// Edit this file to customize your Valentine's website
// Just update the text, add your photo/video paths, and you're done!

const CONFIG = {
  siteName: "NetFlix",
  partnerName: "Gunjan",
  yourName: "Shanu",
  tagline: "A love story worth streaming",
  accentColor: "#E50914", // Netflix red - feel free to change
  finalMessage: "Every moment with you deserves an entire season ❤️"
};

const CONTENT = {
  // ============================================
  // HERO SECTION (big banner at the top)
  // ============================================
  hero: {
    title: "Our Greatest Adventure",
    description: "Every moment with you is my favorite scene. Press play to relive our memories.",
    media: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1920&q=80", // Replace with your photo
    type: "photo", // "photo" or "video"
    badge: "TOP 10 IN MY HEART"
  },

  // ============================================
  // PROFILE SELECTION SCREEN
  // ============================================
  profiles: [
    { 
      name: "Gunjan", 
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" // Replace with her photo
    },
    { 
      name: "Shanu", 
      image: "" // Empty = shows heart icon
    }
  ],

  // ============================================
  // CONTENT CATEGORIES (rows of memories)
  // ============================================
  categories: [
    {
      name: "Trending in Our Hearts 💕",
      items: [
        {
          title: "Beach Sunset",
          description: "That perfect evening when the sky matched your beauty",
          media: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80",
          type: "photo",
          date: "March 2023",
          tags: ["Romantic", "Travel", "Beach"],
          match: "100%"
        },
        {
          title: "Coffee Mornings",
          description: "Your sleepy smile over morning coffee - my favorite view",
          media: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500&q=80",
          type: "photo",
          date: "Every Day",
          tags: ["Daily Life", "Cozy"],
          match: "100%"
        },
        {
          title: "First Dance",
          description: "You stepped on my feet and I loved every second",
          media: "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&q=80",
          type: "photo",
          date: "December 2022",
          tags: ["Romantic", "Dance", "Special"],
          match: "100%"
        },
        {
          title: "City Lights",
          description: "Late night walks under the city lights with you",
          media: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=500&q=80",
          type: "photo",
          date: "October 2023",
          tags: ["Romance", "Night"],
          match: "98%"
        }
      ]
    },
    {
      name: "Our Adventures 🌍",
      items: [
        {
          title: "Mountain Escape",
          description: "Where we got lost and found each other all over again",
          media: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80",
          type: "photo",
          date: "July 2023",
          tags: ["Adventure", "Mountains", "Travel"],
          match: "100%"
        },
        {
          title: "Road Trip",
          description: "Miles of highways and your playlist on repeat",
          media: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&q=80",
          type: "photo",
          date: "June 2023",
          tags: ["Travel", "Adventure"],
          match: "99%"
        },
        {
          title: "Hidden Waterfall",
          description: "That secret spot we'll never tell anyone about",
          media: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=500&q=80",
          type: "photo",
          date: "August 2023",
          tags: ["Nature", "Adventure"],
          match: "100%"
        },
        {
          title: "Airport Goodbye",
          description: "The hardest hug, but we knew we'd meet again soon",
          media: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&q=80",
          type: "photo",
          date: "September 2023",
          tags: ["Travel", "Emotional"],
          match: "100%"
        }
      ]
    },
    {
      name: "Date Nights 🕯️",
      items: [
        {
          title: "Rooftop Dinner",
          description: "Candlelight, good food, and the best company",
          media: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80",
          type: "photo",
          date: "January 2024",
          tags: ["Romantic", "Food", "Date"],
          match: "100%"
        },
        {
          title: "Movie Night",
          description: "We didn't watch the movie, we just talked the whole time",
          media: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&q=80",
          type: "photo",
          date: "November 2023",
          tags: ["Cozy", "Date"],
          match: "100%"
        },
        {
          title: "Stargazing",
          description: "Under the stars, you outshined them all",
          media: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=500&q=80",
          type: "photo",
          date: "May 2023",
          tags: ["Romantic", "Night"],
          match: "100%"
        }
      ]
    },
    {
      name: "Reasons I Love You 💖",
      items: [
        {
          title: "Your Laugh",
          description: "It's contagious and makes everything better",
          media: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&q=80",
          type: "photo",
          date: "Always",
          tags: ["Love", "Joy"],
          match: "100%"
        },
        {
          title: "Your Kindness",
          description: "The way you care for everyone around you",
          media: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=500&q=80",
          type: "photo",
          date: "Every Day",
          tags: ["Love", "Kind"],
          match: "100%"
        },
        {
          title: "Your Strength",
          description: "How you face challenges with grace and courage",
          media: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&q=80",
          type: "photo",
          date: "Always",
          tags: ["Admiration", "Strong"],
          match: "100%"
        },
        {
          title: "Your Dreams",
          description: "And how you inspire me to chase mine too",
          media: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=500&q=80",
          type: "photo",
          date: "Forever",
          tags: ["Love", "Inspiration"],
          match: "100%"
        }
      ]
    },
    {
      name: "Coming Soon: Forever With You 💍",
      items: [
        {
          title: "A Letter For You",
          description: "Click to read...",
          media: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=500&q=80",
          type: "photo",
          date: "Valentine's Day 2025",
          tags: ["Special", "Love Letter"],
          match: "100%",
          isLetter: true
        }
      ]
    }
  ],

  // ============================================
  // FINAL LOVE LETTER (opens from the last card)
  // ============================================
  letterForYou: {
    title: "A Letter For You, Gunjan",
    message: `Dear Gunjan,

If our love story were a Netflix series, we'd be the show everyone binge-watches. The one with plot twists, adventure, laughter, and those quiet moments that make everything worthwhile.

You're the person I want to share every sunrise and sunset with. The one whose hand I want to hold through every adventure. The one who makes ordinary days extraordinary.

Every moment with you is a scene I want to replay forever. Every laugh, every conversation, every shared silence.

This isn't just a Valentine's gift — it's a reminder that you're my favorite person, my best friend, my adventure partner, and my home.

I love you more than all the movies, shows, and memories we could ever stream.

Here's to us, to forever, and to writing more chapters of our story together.

All my love,
Your Forever Valentine ❤️

P.S. - I'll always be your 100% match.`
  }
};
