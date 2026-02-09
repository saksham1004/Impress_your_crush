# 💕 Valentine's Day Website - Will You Be My Valentine? 💕

A cute, kawaii-themed interactive Valentine's Day website to ask your special someone to be your Valentine!

## ✨ Features

- 🎨 Adorable kawaii theme with pink gradients and hearts
- 🎭 Interactive "No" button that runs away from the mouse
- 🎉 Celebration animations with confetti and floating hearts when "Yes" is clicked
- 💌 Custom love letter reveal with your personal message
- 📱 Fully responsive design
- 🌸 Smooth animations and theme transitions

## 🎁 How to Add Your GIFs

1. Place your GIF files in the same folder as the HTML file
2. Name them as follows (or update the HTML file with your chosen names):
   - `initial-cute.gif` - The cute GIF on the first screen
   - `celebration.gif` - The celebration GIF after she says Yes
   - `letter.gif` - The sweet GIF in the love letter

3. **To remove the instruction text under the GIFs**, edit `index.html` and delete or comment out these lines:
   ```html
   <p class="gif-instruction">👆 Replace 'initial-cute.gif' with your cute GIF</p>
   ```

## 🚀 How to Host This Website (FREE!)

### Option 1: GitHub Pages (Recommended)

1. Create a GitHub account at https://github.com
2. Create a new repository (name it anything you like, e.g., "valentine-2024")
3. Upload all files (`index.html`, `styles.css`, `script.js`, and your GIF files)
4. Go to Settings → Pages
5. Under "Source", select "main" branch
6. Click Save
7. Your site will be available at: `https://yourusername.github.io/repository-name`

### Option 2: Netlify (Easiest)

1. Go to https://www.netlify.com
2. Sign up for a free account
3. Drag and drop your entire folder onto the Netlify dashboard
4. Netlify will give you a URL like: `https://random-name-12345.netlify.app`
5. You can customize this URL in the site settings

### Option 3: Vercel

1. Go to https://vercel.com
2. Sign up for a free account
3. Click "Add New" → "Project"
4. Import your code or upload files
5. Deploy and get your link!

### Option 4: Surge.sh (For Command Line Users)

```bash
npm install -g surge
cd path/to/your/folder
surge
```

## 📧 Sharing the Link

Once deployed, you'll get a URL like:
- `https://yourusername.github.io/valentine`
- `https://my-valentine.netlify.app`

You can:
- Email this link directly to her
- Shorten it using https://bit.ly for a cleaner look
- Customize the domain name in most hosting platforms

## 🎨 Customization Tips

### Change Colors
Edit `styles.css` and modify the color values:
```css
/* Pink theme colors */
#ff69b4  /* Hot pink */
#ff1493  /* Deep pink */
#ffc0cb  /* Light pink */
```

### Modify the Love Letter
Edit the text in `index.html` under the `letter-body` section.

### Add More Animations
The CSS file includes various animations you can customize or add more!

## 🌟 Features Breakdown

1. **Question Screen**: Initial cute screen with yes/no buttons
2. **Evasive No Button**: Moves away when mouse gets close
3. **Celebration Screen**: Appears after clicking Yes with confetti and hearts
4. **Letter Screen**: Reveals your custom love message

## 💝 Tips for the Perfect Experience

- Use high-quality, cute kawaii GIFs for the best effect
- Test the site on your phone to ensure it looks good on mobile
- Consider adding your favorite song in the background (you can add an audio element to the HTML)
- Share the link at the perfect moment! 

## 🛠️ Technical Details

- **Pure HTML, CSS, and JavaScript** - No frameworks needed
- **No server required** - Runs entirely in the browser
- **Mobile responsive** - Works on all devices
- **Fast loading** - Optimized for quick deployment

## 💖 Good Luck!

I hope she says yes! This website is made with love, and I'm sure she'll appreciate the effort! 🥰

---

**Note**: Make sure all files are in the same folder when uploading to hosting services!
