# 💕 NetFlix - A Valentine's Love Story

A beautiful Netflix-style website to surprise your loved one with your photos, videos, and memories.

## 🎬 What You'll See

1. **Splash Screen** - Netflix-style intro with your site name
2. **Profile Selection** - "Who's watching?" with personalized profiles
3. **Hero Banner** - Full-screen featured memory with play buttons
4. **Content Rows** - Scrollable categories of your photos and videos
5. **Detail Modal** - Click any card to view full photo/video with your personal notes
6. **Love Letter** - Special hidden final message (last card in the last row)

## 🚀 Quick Start

### Step 1: Add Your Photos & Videos

1. Drop your photos into the `photos/` folder
2. Drop your videos into the `videos/` folder

**Example:**
```
photos/
  ├── beach-sunset.jpg
  ├── our-first-date.jpg
  └── gunjan-profile.jpg

videos/
  ├── dance-video.mp4
  └── trip-highlights.mp4
```

### Step 2: Update Content

Open `content.js` and customize:

1. **CONFIG section** - Update names, site title, colors
2. **Hero section** - Change the main banner photo/video and text
3. **Profiles** - Add her actual photo path
4. **Categories** - Replace placeholder paths with your actual file paths
5. **Love Letter** - Write your personal message

**Example edit:**
```javascript
// Before (placeholder)
media: "https://images.unsplash.com/photo-..."

// After (your photo)
media: "photos/beach-sunset.jpg"
```

### Step 3: Open in Browser

Simply double-click `index.html` or open it in your browser:
```bash
open index.html
```

That's it! No server needed, no installation required.

## 📝 Editing Guide

### Basic Configuration

```javascript
const CONFIG = {
  siteName: "NetFlix",        // Change this to any name
  partnerName: "Gunjan",          // Her name
  yourName: "My Love",            // Your name
  accentColor: "#E50914"          // Netflix red (or choose your own)
};
```

### Adding a New Memory

Copy this template and add to any category:

```javascript
{
  title: "Memory Title",
  description: "Your personal note about this moment",
  media: "photos/your-photo.jpg",    // or videos/your-video.mp4
  type: "photo",                     // or "video"
  date: "January 2024",
  tags: ["Romantic", "Travel"],
  match: "100%"
}
```

### Creating a New Category Row

```javascript
{
  name: "Our Favorite Places 🌍",
  items: [
    // Add your memories here
  ]
}
```

## 🎨 Customization Tips

### Change Colors
In `content.js`, update `accentColor`:
```javascript
accentColor: "#FF69B4"  // Pink
accentColor: "#9D4EDD"  // Purple
accentColor: "#E50914"  // Netflix Red (default)
```

### Change Profile Photos
```javascript
profiles: [
  { 
    name: "Gunjan", 
    image: "photos/her-photo.jpg"  // Replace this
  },
  { 
    name: "My Love", 
    image: ""  // Leave empty for heart icon
  }
]
```

### Edit the Final Love Letter
```javascript
letterForYou: {
  title: "A Letter For You, Gunjan",
  message: `Write your heartfelt message here.
  
  It can be multiple paragraphs.
  
  Make it personal and special.
  
  All my love,
  Your Name ❤️`
}
```

## 📱 Mobile Friendly

The website is fully responsive and works beautifully on:
- 📱 Phones
- 📱 Tablets
- 💻 Laptops
- 🖥️ Desktops

## 💡 Tips for Best Experience

1. **Photos**: Use landscape photos (wider than tall) for best card display
2. **Videos**: Keep videos short (under 1 minute) for quick loading
3. **File names**: Use simple names without spaces (use hyphens: `beach-sunset.jpg`)
4. **Hero image**: Choose your most beautiful/special photo for the hero banner
5. **Love letter**: Save this for last - it's the final reveal!

## 🎁 Presenting to Your Partner

### Option 1: On Her Device
- Send her the folder
- Tell her to open `index.html`

### Option 2: On Your Device
- Open `index.html` on your laptop/tablet
- Hand it to her and say "I made something for you"

### Option 3: Host Online (Advanced)
You can upload to Netlify, Vercel, or GitHub Pages for a live URL.

## 🔧 Troubleshooting

**Photos not showing?**
- Check that file paths in `content.js` match actual file names
- Make sure photos are in the `photos/` folder
- File paths are case-sensitive: `Photo.jpg` ≠ `photo.jpg`

**Videos not playing?**
- Use `.mp4` format for best compatibility
- Keep file sizes reasonable (under 50MB)

**Want to reset?**
- Just replace `content.js` with the original sample version

## 📂 File Structure

```
ValentinesWebsite/
├── index.html          ← Open this in browser
├── content.js          ← Edit this with your content
├── photos/             ← Drop photos here
│   └── (your photos)
├── videos/             ← Drop videos here
│   └── (your videos)
└── README.md           ← You're reading this!
```

## ❤️ Make It Yours

This template is designed to be reusable. Want to make one for someone else?

1. Copy the entire folder
2. Edit `CONFIG` in `content.js`
3. Replace photos/videos
4. Update all the text

## 🎉 Credits

Built with love for Gunjan ❤️

**Tech Stack:**
- Pure HTML, CSS, and JavaScript
- No frameworks, no dependencies
- Works offline, no server needed
- Netflix-inspired design

---

## 📞 Need Help?

If something's not working:
1. Check the browser console for errors (F12)
2. Verify file paths in `content.js` match your actual files
3. Make sure `index.html` and `content.js` are in the same folder

---

**Happy Valentine's Day! 💕**


cd /Users/ssaini/Documents/Playground/ValentinesWebsite && python3 -m http.server 8080 --bind 0.0.0.0
http://192.168.1.3:8080