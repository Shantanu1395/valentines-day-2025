// ============================================
// GUNJANFLIX CONFIGURATION
// ============================================
// Edit this file to customize your Valentine's website
// Just update the text, add your photo/video paths, and you're done!
// IMPORTANT: Use hyphens instead of spaces in filenames (e.g. "my-photo.jpg" not "my photo.jpg")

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
    media: "photos/Our-Greatest-Adventure.jpg",
    type: "photo",
    badge: "TOP 10 IN MY HEART"
  },

  // ============================================
  // PROFILE SELECTION SCREEN
  // ============================================
  profiles: [
    {
      name: "Gunjan",
      image: "photos/Gunjan.jpg"
    },
    {
      name: "Shanu",
      image: "photos/Shanu.jpg"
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
          media: "photos/Beach-Sunset.jpg",
          type: "photo",
          date: "March 2023",
          tags: ["Romantic", "Travel", "Beach"],
          match: "100%"
        },
        {
          title: "Coffee Evening",
          description: "Your sleepy smile over morning coffee - my favorite view",
          media: "photos/Coffee-Evening.jpg",
          type: "photo",
          date: "Every Day",
          tags: ["Daily Life", "Cozy"],
          match: "100%"
        },
        {
          title: "First Dance",
          description: "You stepped on my feet and I loved every second",
          media: "videos/First-Dance.MOV",
          thumbnail: "photos/First-Dance-Thumbnail.jpg",
          type: "video",
          date: "December 2022",
          tags: ["Romantic", "Dance", "Special"],
          match: "100%"
        },
        {
          title: "Chemistry",
          description: "Our chemistry is like a Netflix series, we just can't get enough of each other",
          media: "photos/diwali-moment-1.jpg",
          type: "photo",
          date: "October 2023",
          tags: ["Romance", "Night"],
          match: "98%"
        },
        {
          title: "Sleepy Nights",
          description: "Your sleepy smile over hazy dreams - my favorite view",
          media: "videos/sleepy-nights.mov",
          type: "video",
          date: "October 2023",
          tags: ["Romance", "Night"],
          match: "98%"
        },
        {
          title: "Endless Fights",
          description: "Fighting with you is very annoying but I love the fact that we can fight and make up and then fight again",
          media: "photos/endless-fights.jpg",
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
          media: "photos/Mountain-Escape.jpg",
          type: "photo",
          date: "July 2023",
          tags: ["Adventure", "Mountains", "Travel"],
          match: "100%"
        },
        {
          title: "Hidden Waterfall",
          description: "That secret spot we'll never tell anyone about",
          media: "photos/Hidden-Waterfall.jpg",
          type: "photo",
          date: "August 2023",
          tags: ["Nature", "Adventure"],
          match: "100%"
        },
        {
          title: "Airport Goodbye",
          description: "The hardest hug, but we knew we'd meet again soon",
          media: "photos/Airport-Goodbye.jpg",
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
          media: "photos/Rooftop-Dinner.jpg",
          type: "photo",
          date: "January 2024",
          tags: ["Romantic", "Food", "Date"],
          match: "100%"
        }
      ]
    },
    {
      name: "Reasons I Love You 💖",
      items: [
        {
          title: "Your Smile",
          description: "It's contagious and makes everything better",
          media: "photos/Your-Laugh.jpg",
          type: "photo",
          date: "Always",
          tags: ["Love", "Joy"],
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
          date: "Valentine's Day 2026",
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
