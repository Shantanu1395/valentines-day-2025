// ============================================
// GUNJANFLIX CONFIGURATION
// ============================================
// Edit this file to customize your Valentine's website
// IMPORTANT: Use hyphens instead of spaces in filenames (e.g. "my-photo.jpg" not "my photo.jpg")

const CONFIG = {
  siteName: "NetFlix",
  partnerName: "Gunjan",
  yourName: "Shanu",
  tagline: "A love story worth streaming",
  accentColor: "#E50914",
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
          description: "Your sleepy smile over evening coffee - my favorite view",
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
          title: "Sleepy Nights",
          description: "Those cozy evenings when we drifted off mid-movie",
          media: "videos/sleepy-nights.mov",
          type: "video",
          date: "Every Night",
          tags: ["Cozy", "Love"],
          match: "100%"
        },
        {
          title: "Chocolate Surprise",
          description: "Because you deserve sweetness every single day",
          media: "videos/choclate-1.mov",
          type: "video",
          date: "December 2024",
          tags: ["Sweet", "Surprise"],
          match: "100%"
        },
        {
          title: "Chocolate Craving",
          description: "The way your eyes light up for chocolate — unforgettable",
          media: "videos/choclate-2.mov",
          type: "video",
          date: "January 2025",
          tags: ["Sweet", "Funny"],
          match: "100%"
        }
      ]
    },

    // ============================================
    {
      name: "Our Adventures 🌍",
      items: [
        {
          title: "Mountain Escape",
          description: "Where we got lost and found each other all over again",
          media: "photos/Mountain-Escape.jpg",
          type: "photo",
          date: "July 2023",
          tags: ["Adventure", "Mountains"],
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
        },
        {
          title: "Into the Church",
          description: "Our first trip together post marriage — sore feet, happy hearts",
          media: "photos/adventures-1.jpg",
          type: "photo",
          date: "October 2023",
          tags: ["Travel"],
          match: "100%"
        },
        {
          title: "Uncharted Roads",
          description: "No map, no plan, just us and the open road",
          media: "photos/adventures-2.jpg",
          type: "photo",
          date: "October 2023",
          tags: ["Adventure", "Travel"],
          match: "99%"
        },
        {
          title: "Skyline Views",
          description: "The world looked so small from up there — but you felt so close",
          media: "photos/adventures-3.jpg",
          type: "photo",
          date: "October 2023",
          tags: ["Adventure", "Mountains"],
          match: "100%"
        },
        {
          title: "Chasing Sunsets",
          description: "That rush of adrenaline is better when shared with you",
          media: "videos/adventures-4.mov",
          type: "video",
          date: "October 2023",
          tags: ["Adventure", "Fun"],
          match: "100%"
        },
        {
          title: "Shooting the cans",
          description: "Golden hour shooting, smashing all the targets",
          media: "videos/adventures-5.mov",
          type: "video",
          date: "December 2024",
          tags: ["Adventure", "Travel"],
          match: "100%"
        },
        {
          title: "First Pasta Date",
          description: "We didn't find the trail — we made our own",
          media: "photos/adventures-6.jpg",
          type: "photo",
          date: "August 2025",
          tags: ["Adventure", "Hiking"],
          match: "100%"
        },
        {
          title: "Paradise Found",
          description: "Turns out paradise was wherever you were standing",
          media: "photos/adventures-7.jpg",
          type: "photo",
          date: "August 2025",
          tags: ["Adventure", "Travel"],
          match: "100%"
        },
        {
          title: "Summit Together",
          description: "We made it to the top — and the view was worth every step",
          media: "photos/adventures-8.jpg",
          type: "photo",
          date: "August 2025",
          tags: ["Adventure", "Mountains"],
          match: "100%"
        },
        {
          title: "Adventure Reel",
          description: "A montage of our wildest moments together",
          media: "videos/adventures-9.mov",
          type: "video",
          date: "August 2025",
          tags: ["Adventure", "Montage"],
          match: "100%"
        },
        {
          title: "Our first time on the beach",
          description: "Every trip with you feels like a honeymoon",
          media: "photos/adventures-10.jpg",
          type: "photo",
          date: "February 2026",
          tags: ["Adventure", "Travel"],
          match: "100%"
        },
        {
          title: "Mini Paragliding",
          description: "The best moments from our favourite trip, replayed",
          media: "videos/adventures-11.mov",
          type: "video",
          date: "December 2024",
          tags: ["Adventure", "Travel"],
          match: "100%"
        },
        {
          title: "Exploring Uncharted Routes Together",
          description: "New places, same butterflies — always with you",
          media: "videos/adventures-12.mp4",
          type: "video",
          date: "January 2025",
          tags: ["Adventure", "Explore"],
          match: "100%"
        }
      ]
    },

    // ============================================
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
        },
        {
          title: "Dressed Up For You",
          description: "You looked so stunning, I almost forgot how to speak",
          media: "photos/date-night-1.jpg",
          type: "photo",
          date: "September 2025",
          tags: ["Romantic", "Date"],
          match: "100%"
        },
        {
          title: "Our Favourite Table",
          description: "Same restaurant, same corner, same magic every time",
          media: "photos/date-night-2.jpg",
          type: "photo",
          date: "February 2026",
          tags: ["Date", "Food"],
          match: "100%"
        },
        {
          title: "Late Night Walks",
          description: "Nowhere to be, just you and me under the streetlights",
          media: "photos/date-night-3.jpg",
          type: "photo",
          date: "February 2026",
          tags: ["Romantic", "Night"],
          match: "100%"
        }
      ]
    },

    // ============================================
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
        },
        {
          title: "Your Warmth",
          description: "The way you make everyone feel at home — including me",
          media: "photos/reasons-i-love-you-1.jpg",
          type: "photo",
          date: "Always",
          tags: ["Love", "Warmth"],
          match: "100%"
        },
        {
          title: "Your Courage",
          description: "How you face the world head-on inspires me every day",
          media: "photos/reasons-i-love-you-2.jpg",
          type: "photo",
          date: "Always",
          tags: ["Love", "Admiration"],
          match: "100%"
        },
        {
          title: "Your Heart",
          description: "So big, so kind, so full of love — I'm lucky it chose me",
          media: "photos/reasons-i-love-you-3.jpg",
          type: "photo",
          date: "Always",
          tags: ["Love", "Kind"],
          match: "100%"
        },
        {
          title: "Your Eyes",
          description: "I see my whole future in them every time you look at me",
          media: "photos/reasons-i-love-you-4.jpg",
          type: "photo",
          date: "Forever",
          tags: ["Love", "Romantic"],
          match: "100%"
        }
      ]
    },

    // ============================================
    {
      name: "Our Moments ✨",
      items: [
        {
          title: "Golden Hour",
          description: "The light hit your face and time stood still",
          media: "photos/moments-1.jpg",
          type: "photo",
          date: "August 2025",
          tags: ["Moments", "Beautiful"],
          match: "100%"
        },
        {
          title: "Lazy Sunday",
          description: "No plans, no rush — just us and the morning light",
          media: "photos/moments-2.jpg",
          type: "photo",
          date: "2025",
          tags: ["Moments", "Cozy"],
          match: "100%"
        },
        {
          title: "Caught Mid-Laugh",
          description: "My favourite sound captured in a single frame",
          media: "photos/moments-3.jpg",
          type: "photo",
          date: "2025",
          tags: ["Moments", "Joy"],
          match: "100%"
        },
        {
          title: "The Little Things",
          description: "It's always the small moments that mean the most",
          media: "photos/moments-4.jpg",
          type: "photo",
          date: "2025",
          tags: ["Moments", "Love"],
          match: "100%"
        },
        {
          title: "Perfectly Imperfect",
          description: "Messy hair, real smiles — this is us",
          media: "photos/moments-5.jpg",
          type: "photo",
          date: "2025",
          tags: ["Moments", "Real"],
          match: "100%"
        },
        {
          title: "A Quiet Moment",
          description: "Sometimes we don't need words — just being together is enough",
          media: "photos/moments-6.jpg",
          type: "photo",
          date: "2025",
          tags: ["Moments", "Peace"],
          match: "100%"
        },
        {
          title: "Second Date, First Technically :)",
          description: "You turn ordinary days into my favourite memories",
          media: "photos/moments-7.jpg",
          type: "photo",
          date: "2025",
          tags: ["Moments", "Love"],
          match: "100%"
        }
      ]
    },

    // ============================================
    {
      name: "Friends & Family 👨‍👩‍👧‍👦",
      items: [
        {
          title: "Our Crew",
          description: "The people who make our story even richer",
          media: "photos/family-and-friends-1.jpg",
          type: "photo",
          date: "2025",
          tags: ["Friends", "Family"],
          match: "100%"
        },
        {
          title: "Squad Goals",
          description: "Laughing louder when we're all together",
          media: "photos/family-and-friends-2.jpg",
          type: "photo",
          date: "2025",
          tags: ["Friends", "Fun"],
          match: "100%"
        },
        {
          title: "Family Ties",
          description: "Where we come from, and where we're going — together",
          media: "photos/family-and-friends-3.jpg",
          type: "photo",
          date: "2025",
          tags: ["Family", "Love"],
          match: "100%"
        },
        {
          title: "Group Trips",
          description: "Some friendships are forever — ours is proof",
          media: "photos/family-and-friends-4.jpg",
          type: "photo",
          date: "August 2025",
          tags: ["Friends", "Group"],
          match: "100%"
        },
        {
          title: "The one with friends",
          description: "Every milestone is sweeter with the people we love",
          media: "photos/family-and-friends-5.jpg",
          type: "photo",
          date: "October 2025",
          tags: ["Family", "Celebration"],
          match: "100%"
        },
        {
          title: "Brother's always right",
          description: "We always team up — and we always win",
          media: "photos/family-and-friends-6.jpg",
          type: "photo",
          date: "October 2025",
          tags: ["Friends", "Fun"],
          match: "100%"
        },
        {
          title: "Sunday Brunch",
          description: "Good food, great people, the best conversations",
          media: "photos/family-and-friends-7.jpg",
          type: "photo",
          date: "November 2025",
          tags: ["Family", "Food"],
          match: "100%"
        },
        {
          title: "All Together",
          description: "A room full of love and a heart full of gratitude",
          media: "photos/family-and-friends-8.jpg",
          type: "photo",
          date: "November 2025",
          tags: ["Family", "Friends"],
          match: "100%"
        },
        {
          title: "The one with dadiji",
          description: "To the friends who became family along the way",
          media: "photos/family-and-friends-9.jpg",
          type: "photo",
          date: "October 2025",
          tags: ["Friends", "Celebration"],
          match: "100%"
        },
        {
          title: "The unexplored temple",
          description: "The best weekends are the ones spent with our favourites",
          media: "photos/family-and-friends-10.jpg",
          type: "photo",
          date: "October 2025",
          tags: ["Friends", "Weekend"],
          match: "100%"
        }
      ]
    },

    // ============================================
    {
      name: "Candid Moments 📸",
      items: [
        {
          title: "Unposed & Perfect",
          description: "No filter needed — you're beautiful just being you",
          media: "photos/candid-moments-1.jpg",
          type: "photo",
          date: "October 2025",
          tags: ["Candid", "Natural"],
          match: "100%"
        },
        {
          title: "Caught You Looking",
          description: "That glance when you thought I wasn't watching",
          media: "photos/candid-moments-2.jpg",
          type: "photo",
          date: "December 2025",
          tags: ["Candid", "Romantic"],
          match: "100%"
        },
        {
          title: "Lost In Thought",
          description: "I wonder what you were thinking — probably about food",
          media: "photos/candid-moments-3.jpg",
          type: "photo",
          date: "November 2025",
          tags: ["Candid", "Funny"],
          match: "100%"
        },
        {
          title: "Real & Raw",
          description: "The unscripted moments are always the best ones",
          media: "photos/candid-moments-4.jpg",
          type: "photo",
          date: "October 2025",
          tags: ["Candid", "Real"],
          match: "100%"
        }
      ]
    },

    // ============================================
    {
      name: "Festivals & Celebrations 🎉",
      items: [
        {
          title: "Lights & Love",
          description: "Every festival shines brighter because you're beside me",
          media: "photos/festivals-1.jpg",
          type: "photo",
          date: "2025",
          tags: ["Festival", "Celebration"],
          match: "100%"
        },
        {
          title: "Festive Glow",
          description: "Dressed in traditions, wrapped in each other",
          media: "photos/festivals-2.jpg",
          type: "photo",
          date: "October 2025",
          tags: ["Festival", "Traditional"],
          match: "100%"
        },
        {
          title: "Colours of Joy",
          description: "Life is colourful when you celebrate it together",
          media: "photos/festivals-3.jpg",
          type: "photo",
          date: "October 2025",
          tags: ["Festival", "Joy"],
          match: "100%"
        },
        {
          title: "Together in Every Season",
          description: "No matter the festival, you're my constant celebration",
          media: "photos/festivals-4.jpg",
          type: "photo",
          date: "2025",
          tags: ["Festival", "Love"],
          match: "100%"
        },
        {
          title: "Festival Nights",
          description: "Sparklers in hand, stars in your eyes — pure magic",
          media: "photos/festivals-9.jpg",
          type: "photo",
          date: "October 2025",
          tags: ["Festival", "Night"],
          match: "100%"
        }
      ]
    },

    // ============================================
    {
      name: "A plea to be forever with you 💍",
      items: [
        {
          title: "A Letter For You",
          description: "Click to read...",
          media: "photos/moments-1.jpg",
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
  // PUZZLE (2x2 sliding puzzle - easier!)
  // ============================================
  puzzle: {
    image: "photos/date-night-1.jpg",
    title: "Complete Our Memory",
    subtitle: "Slide the tiles to reveal our special moment!",
    successMessage: "You did it! Every piece of our story fits perfectly together ❤️"
  },

  // ============================================
  // QUIZ
  // ============================================
  quiz: {
    title: "How Well Do You Know Us?",
    subtitle: "A NETFLIX INTERACTIVE SPECIAL",
    questions: [
      {
        question: "What always makes Gunjan smile no matter what?",
        options: ["Chocolate", "A bad joke from Shanu", "Surprise gifts", "All of the above"],
        correct: 3
      },
      {
        question: "What's our go-to comfort activity together?",
        options: ["Watching shows", "Cooking together", "Long drives", "Gaming"],
        correct: 0
      },
      {
        question: "If we were a Netflix genre, what would we be?",
        options: ["Action-Adventure", "Romantic Comedy", "Documentary", "Thriller"],
        correct: 0
      },
      {
        question: "What's the best part of our trips?",
        options: ["The destination", "The playlists", "Getting hilariously lost", "Snack stops"],
        correct: 2
      },
      {
        question: "What does Gunjan do when she's really happy?",
        options: ["Quiet smile", "Dances spontaneously", "Calls everyone she knows", "Hugs his Shanu"],
        correct: 3
      },
      {
        question: "How do we usually settle disagreements?",
        options: ["Saying sorry!", "Whoever hugs first wins", "Sleep solves everything", "We never disagree"],
        correct: 1
      },
      {
        question: "What would our couple movie be titled?",
        options: ["The Perfect Match", "Two Hearts, One WiFi", "Love & Other Adventures", "The Endless Season"],
        correct: 2
      }
    ],
    results: {
      perfect: "SOULMATE STATUS 💯 You know us better than Netflix knows your watch history!",
      great: "SUPERFAN 🌟 You're practically part of our story!",
      good: "TRUE FAN 💕 You know us pretty well!",
      okay: "CASUAL VIEWER 😄 Time to binge-watch our love story!"
    }
  },

  // ============================================
  // TOP 10 COUNTDOWN
  // ============================================
  top10: {
    title: "Top 10 Reasons I Love You",
    items: [
      { number: 10, reason: "Your terrible jokes that somehow always make me laugh", media: "photos/candid-moments-3.jpg" },
      { number: 9, reason: "The way your eyes light up when you see me", media: "photos/date-night-2.jpg" },
      { number: 8, reason: "How you make everyone around you feel special and loved", media: "photos/family-and-friends-1.jpg" },
      { number: 7, reason: "Your fearless spirit on every adventure we take", media: "photos/adventures-3.jpg" },
      { number: 6, reason: "Those little moments which last for eternity", media: "photos/moments-6.jpg" },
      { number: 5, reason: "Your quiet strength when things get tough", media: "photos/reasons-i-love-you-2.jpg" },
      { number: 4, reason: "The way you dress ethnically", media: "photos/festivals-1.jpg" },
      { number: 3, reason: "Your heart — so big it could hold the whole world", media: "photos/reasons-i-love-you-3.jpg" },
      { number: 2, reason: "Every quiet moment we share says more than words ever could", media: "photos/moments-5.jpg" },
      { number: 1, reason: "You chose me. And I'd choose you in every single lifetime.", media: "photos/Our-Greatest-Adventure.jpg" }
    ]
  },

  // ============================================
  // RELATIONSHIP TIMELINE
  // ============================================
  timeline: [
    { date: "29 June 2024", title: "The Beginning", description: "Where our story began — First time we got on a call", emoji: "💫" },
    { date: "Early 2023", title: "First Adventures", description: "Beach sunsets, first dances, and falling deeper every single day", emoji: "🌅" },
    { date: "Mid 2023", title: "The Explorer Phase", description: "Mountains, waterfalls, airports — adventure became our love language", emoji: "🏔️" },
    { date: "2024", title: "Growing Together", description: "Date nights, celebrations, and building our own little world", emoji: "🌱" },
    { date: "Early 2025", title: "Stronger Than Ever", description: "Festivals, road trips, and friends who became family", emoji: "💪" },
    { date: "Late 2025", title: "The Candid Era", description: "Unposed moments, lazy Sundays, and loving every imperfect detail", emoji: "📸" },
    { date: "Feb 2026", title: "Valentine's Forever", description: "This isn't just a day — it's a promise for every season ahead", emoji: "💍" }
  ],

  // ============================================
  // COMING SOON
  // ============================================
  comingSoon: [
    { title: "Season 2026: The Grand Adventure", description: "New destinations, new memories, same love — coming this year", tag: "COMING SOON" },
    { title: "Episode: Our Dream Home", description: "A place that's truly ours, filled with love and laughter", tag: "IN DEVELOPMENT" },
    { title: "Special: Around the World Together", description: "Every country, every culture, every sunset — with you", tag: "WISHLIST" },
    { title: "Series Finale: Growing Old Together", description: "Spoiler alert: there's no finale. This show runs forever.", tag: "RENEWED FOREVER" }
  ],

  // ============================================
  // CHOOSE OUR NEXT ADVENTURE
  // ============================================
  chooseAdventure: {
    question: "What Should Our Next Adventure Be?",
    description: "Choose wisely... or don't. Every path leads to us.",
    options: [
      {
        title: "Beach Paradise",
        emoji: "🏖️",
        description: "Crystal waters, golden sand, and cocktails at sunset. Swimming by day, stargazing by night. Pure tropical bliss.",
        tagline: "Rating: ☀️☀️☀️☀️☀️"
      },
      {
        title: "Mountain Retreat",
        emoji: "🏔️",
        description: "Cozy cabins, misty mornings, and trails to breathtaking views. Hot cocoa by the fire and stargazing with no city lights.",
        tagline: "Rating: ❄️❄️❄️❄️❄️"
      },
      {
        title: "City Escape",
        emoji: "🌃",
        description: "Rooftop bars, hidden cafés, art galleries, and getting wonderfully lost in streets we've never walked. The world is our playground.",
        tagline: "Rating: 🌟🌟🌟🌟🌟"
      }
    ]
  },

  // ============================================
  // FINAL LOVE LETTER (opens from the last card)
  // ============================================
  letterForYou: {
    title: "A Letter For You, Gunjan",
    message: `Dear Gunjan,

If our love story were a Netflix series, we'd be the show everyone binge-watches. The one with plot twists, adventure, laughter, and those quiet moments that make everything worthwhile.

You're the person I want to share every sunrise and sunset with. The one whose hand I want to hold through every adventure. The one who makes ordinary days extraordinary.

Every moment with you is a scene I want to replay forever. Every laugh, every conversation, every shared silence.

This isn't just a Valentine's gift — it's a reminder that you're my favourite person, my best friend, my adventure partner, and my home.

I love you more than all the movies, shows, and memories we could ever stream.

Here's to us, to forever, and to writing more chapters of our story together.

All my love,
Your Forever Valentine ❤️

P.S. - I'll always be your 100% match.`
  }
};
