# 🎉 My Birthday Website - Setup Guide

## Overview
A beautiful, responsive birthday celebration website with countdown timer, photo gallery, achievements, guestbook, and gift options!

## 📁 Folder Structure
```
my birthday website/
├── index.html          # Main HTML file (all content)
├── style.css           # All styling and responsive design
├── script.js           # JavaScript functionality
├── images/             # (Optional) Folder for your photos
│   ├── photo1.jpg
│   ├── photo2.jpg
│   └── ...
└── README.md          # This file
```

## 🚀 How to Run Locally

### Option 1: Quick Start (Easiest)
1. Open `index.html` directly in your web browser
   - Double-click the `index.html` file, OR
   - Drag `index.html` into your browser window

### Option 2: Using Python (Recommended for testing)
1. Open Command Prompt (Windows) or Terminal (Mac/Linux)
2. Navigate to your project folder:
   ```bash
   cd "C:\Users\PC\Desktop\my birthday website"
   ```
3. Start a local server:
   - **Python 3.x:** `python -m http.server 8000`
   - **Python 2.x:** `python -m SimpleHTTPServer 8000`
4. Open your browser and go to: `http://localhost:8000`

### Option 3: Using Node.js (if installed)
1. Install a simple server: `npm install -g http-server`
2. Navigate to your folder and run: `http-server`
3. Open the URL shown (usually `http://localhost:8080`)

## 🎨 Customization Guide

### 1. **Change Birthday Date**
Edit `script.js` line 12:
```javascript
const birthdayDate = new Date('2026-03-21T00:00:00').getTime();
```
Change `2026-03-21` to your actual birthday date (format: YYYY-MM-DD)

### 2. **Add Your Photos**
Two ways to add photos:

**Method A: Using Placeholder Images (Current)**
- The gallery currently uses placeholder images
- They will display immediately

**Method B: Using Your Own Photos**
1. Create an `images` folder in your website directory
2. Add your photos to the `images` folder
3. In `index.html`, find the gallery section (around line 132)
4. Replace image URLs:
   ```html
   <!-- Before (placeholder) -->
   <img src="https://via.placeholder.com/300x300?text=Photo+1" alt="Memory 1">

   <!-- After (your image) -->
   <img src="images/photo1.jpg" alt="Memory 1">
   ```

### 3. **Customize Content**

**Hero Message** (index.html, line 46-50):
- Update welcome message and subtitle

**Achievements** (index.html, line 168-189):
- Replace emojis and text with your actual achievements
- Example:
  ```html
  <div class="achievement-card">
      <div class="achievement-icon">🎓</div>
      <h3>Your Achievement Title</h3>
      <p>Your achievement description here</p>
  </div>
  ```

**M-Pesa Number** (index.html, line 254):
- Replace `+254 700 123 456` with your actual M-Pesa number

**PayPal Link** (index.html, line 261):
- Replace `https://paypal.me/` with your actual PayPal link
- Example: `https://paypal.me/yourpaypalhandle`

### 4. **Change Colors**
Edit `style.css` lines 6-14 (color variables):
```css
:root {
    --primary-color: #ff6b9d;      /* Main pink - change this */
    --secondary-color: #c44569;    /* Darker pink - change this */
    --accent-color: #ffd89b;       /* Peach accent - change this */
    /* ... other colors ... */
}
```

Color suggestions:
- Blue theme: `#4A90E2`, `#2E5C8A`, `#87CEEB`
- Red theme: `#E74C3C`, `#C0392B`, `#F5B7B1`
- Purple theme: `#9B59B6`, `#6C3483`, `#D7BDE2`

### 5. **Customize Confetti**
Edit `script.js` line 42:
```javascript
const confettiEmojis = ['🎉', '🎊', '🎈', '🎁', '💝', '✨', '🌟', '⭐', '💫', '🎂', '🍰'];
```
- Add or remove emojis as desired
- Example: `['🎉', '🎂', '❤️', '🌹']`

## 🔐 Data Storage

**Guestbook Messages:**
- All messages are stored in your browser's **localStorage**
- Messages persist even after closing the browser
- Messages are specific to each device/browser
- Clearing browser data will delete messages
- Max 100 messages stored (older ones are automatically removed)

**To export messages:**
Open browser DevTools (F12) → Console → Paste:
```javascript
copy(JSON.stringify(JSON.parse(localStorage.getItem('birthdayMessages')), null, 2))
```

## 📱 Mobile Optimization
- ✅ Fully responsive on phones, tablets, and desktops
- ✅ Touch-friendly buttons and navigation
- ✅ Optimized font sizes for readability
- ✅ Smooth scrolling on all devices

## 🌍 Sharing Your Website

### Option 1: Share as Local File
- Share the entire `my birthday website` folder with friends
- They can open `index.html` directly

### Option 2: Host Online (Free Options)
1. **GitHub Pages:**
   - Push your folder to a GitHub repository
   - Enable GitHub Pages in settings
   - Share the `https://yourusername.github.io/my-birthday-website`

2. **Netlify (Easy upload):**
   - Go to `netlify.com/drop`
   - Drag and drop your website folder
   - Get instant live URL

3. **Firebase Hosting:**
   - Install Firebase CLI
   - Run `firebase deploy`
   - Get live URL

### Option 3: Email Link
- Use online tools to convert your local site
- Or use services like: surge.sh, vercel.com, or neocities.org

## 💡 Features Explained

| Feature | How It Works |
|---------|-------------|
| **Countdown Timer** | Automatically calculates days/hours/minutes/seconds until March 21 |
| **Confetti Animation** | Triggered on page load, form submission, and when birthday arrives |
| **Photo Gallery** | Instagram-style grid with hover effects |
| **Guestbook** | Uses browser storage to save visitor messages |
| **Responsive Design** | Auto-adjusts layout for mobile, tablet, desktop |
| **Smooth Scrolling** | Navigation links smoothly scroll to sections |

## ⚙️ Browser Compatibility
- ✅ Chrome, Firefox, Safari, Edge (latest versions)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)
- ✅ IE 11+ (basic support)

## 🆘 Troubleshooting

**Issue: Images not loading**
- Ensure image files are in the `images` folder
- Check file paths in `src` attributes match exactly
- Use `/images/photo.jpg` (with leading slash)

**Issue: Guestbook messages disappearing**
- Browser storage was cleared
- Try a different browser
- Increase localStorage in browser settings

**Issue: Confetti not appearing**
- Check browser console (F12) for errors
- Ensure JavaScript is enabled
- Try a different browser

**Issue: Countdown shows wrong time**
- Check the date format in `script.js`
- Ensure timezone is correct
- Date should be: `YYYY-MM-DD`

## 📚 Code Structure

- **HTML (index.html)**: Content structure and sections
- **CSS (style.css)**: All styling, animations, and responsive design
- **JavaScript (script.js)**: Countdown logic, confetti effects, guestbook functionality

Each file is heavily commented for easy customization!

## 🎁 Tips for Maximum Impact

1. **Add a personal touch:** Include meaningful photos and authentic achievements
2. **Test on mobile:** Check how it looks on different phone sizes
3. **Share the link early:** Give friends time to visit and leave messages
4. **Update M-Pesa/PayPal:** Make payment info clear and easy to access
5. **Add your own achievements:** Make the achievements section unique and inspiring
6. **Consider time zones:** Friends in different zones will see different countdown times

## 📞 Support

If you encounter any issues:
1. Check the Troubleshooting section above
2. Verify all file names are exact (case-sensitive)
3. Clear browser cache and reload (Ctrl+Shift+Delete)
4. Try a different browser

## 🎉 Enjoy Your Birthday!

Have an amazing celebration with your friends! Don't forget to check back on the guestbook to see all the love and messages from your loved ones flying in.

**Happy Birthday! 🎂💝✨**

---

*Made with 💜 - A beautiful way to celebrate with long-distance friends*
