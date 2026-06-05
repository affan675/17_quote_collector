<div align="center">

# ✨ Quotify – Your Daily Inspiration Hub

### A Modern Quote Collection Web Application with 410+ Curated Quotes

<br/>

[![HTML5](https://img.shields.io/badge/HTML5-E34C26?style=for-the-badge&logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://www.javascript.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com)

<br/>

[Live Demo](#-live-demo) • [Features](#-features) • [Screenshots](#-screenshots) • [Installation](#-installation) • [Usage](#-usage)

</div>

---

## 📖 About

**Quotify** is a sleek, modern web application designed to inspire and motivate users with a vast collection of carefully curated quotes. Featuring an elegant glassmorphic design, smooth animations, and an intuitive user interface, Quotify makes discovering wisdom both beautiful and effortless.

Whether you're seeking daily motivation or browsing through timeless words from great minds, Quotify delivers the perfect blend of functionality and aesthetics.

---

## ✨ Features

- 🎲 **Random Quote Generator** – Get inspired with one click
- 🔍 **Search & Browse** – Explore all 410+ quotes with powerful search functionality
- 🌓 **Theme Toggle** – Seamlessly switch between light and dark modes
- 📋 **Copy to Clipboard** – Share quotes instantly with one tap
- ✨ **Custom Cursor** – Interactive, animated cursor for enhanced UX
- 🎬 **Custom Preloader** – Beautiful loading animation
- 📱 **Fully Responsive** – Optimized for desktop, tablet, and mobile devices
- 🎨 **Glassmorphic Design** – Modern, minimalist UI with smooth effects
- ⚡ **Fast & Lightweight** – No dependencies, pure vanilla JavaScript
- 🎭 **Pagination** – Browse quotes in organized, easy-to-navigate pages
- 🔤 **Typography Excellence** – Premium Google Fonts (Playfair Display & Poppins)

---

## 🖼️ Screenshots

<div align="center">

### Random Quote Section
![Random Quote Section](./assets/screenshots/random_quote_section.JPG)
*Beautiful quote display with instant copy functionality*

### Browse All Quotes
![All Quotes View](./assets/screenshots/all_quotes.JPG)
*Search through 410+ inspirational quotes with pagination*

### Custom Cursor Experience
![Custom Cursor](./assets/screenshots/custom_cursor.JPG)
*Interactive custom cursor system for enhanced interaction*

### Loading State
![Custom Preloader](./assets/screenshots/custom_preloader.JPG)
*Elegant preloader animation with "Unfolding wisdom..." message*

</div>

---

## 🛠️ Tech Stack

| Technology | Purpose | Badge |
|-----------|---------|-------|
| **HTML5** | Semantic markup & structure | ![HTML5](https://img.shields.io/badge/HTML5-E34C26?logo=html5&logoColor=white) |
| **CSS3** | Styling, animations & glassmorphic effects | ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) |
| **JavaScript (ES6+)** | Interactivity & quote management | ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) |
| **Google Fonts** | Typography (Playfair Display & Poppins) | ![Google Fonts](https://img.shields.io/badge/Google%20Fonts-4285F4?logo=google&logoColor=white) |

**Key Features:**
- 🎨 CSS Gradients & Glassmorphism
- ✨ CSS Animations & Transitions
- 🔄 Responsive Design with Media Queries
- ⚡ Zero-dependency vanilla JavaScript
- 🎯 Event-driven architecture

---

## 📦 Installation

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required!

### Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/quotify.git
   cd quotify
   ```

2. **Open Locally**
   ```bash
   # Option 1: Simply open index.html in your browser
   open index.html
   
   # Option 2: Use a local server (Python)
   python -m http.server 8000
   
   # Option 3: Use Live Server extension in VS Code
   # Install "Live Server" extension and click "Go Live"
   ```

3. **Access the Application**
   - Local: `http://localhost:8000` (if using server)
   - Direct: Open `index.html` in your browser

---

## 🚀 Usage

### Getting Started

1. **Load the Application**
   - Open `index.html` in your web browser
   - Wait for the elegant preloader to complete

2. **Discover Quotes**
   - **Random Quote**: Click "New Quote" button to display random inspirational quotes
   - **Browse All**: Switch tabs to search through the complete 410+ quote collection
   - **Search**: Use the search bar to find quotes by text or author name

3. **Interact & Share**
   - **Copy**: Click the "📋 Copy" button to copy any quote to your clipboard
   - **Theme**: Toggle between light and dark modes with the theme button
   - **Navigation**: Seamlessly switch between Random and Browse modes

### Keyboard & Mouse
- **Custom Cursor**: Move your mouse to see the interactive cursor
- **Copy Toast**: Visual feedback when a quote is copied
- **Smooth Transitions**: All interactions are animated for visual feedback

---

## 📁 Folder Structure

```
quotify/
├── index.html              # Main HTML file
├── script.js               # Core JavaScript logic
├── style.css               # Main stylesheet with glassmorphic design
├── extra_quote.js          # Additional quotes database
├── README.md               # This file
├── assets/
│   └── screenshots/        # Project screenshots
│       ├── random_quote_section.JPG
│       ├── all_quotes.JPG
│       ├── custom_cursor.JPG
│       └── custom_preloader.JPG
└── LICENSE                 # MIT License
```

### File Descriptions

| File | Purpose |
|------|---------|
| `index.html` | Semantic HTML structure with header, sections, and accessibility attributes |
| `script.js` | JavaScript logic for quote functionality, search, pagination, and theme management |
| `style.css` | Complete styling including glassmorphism, animations, and responsive design |
| `extra_quote.js` | Extended quote database (can be modified to add custom quotes) |

---

## 🎨 Design Highlights

### Color Palette
- **Background**: Dark gradient (`#0f0f13`)
- **Accent Primary**: Purple (`#a78bfa`)
- **Accent Secondary**: Pink (`#f472b6`)
- **Glass Effect**: `rgba(255, 255, 255, 0.08)`

### Typography
- **Display Font**: Playfair Display (quotes & headers)
- **Body Font**: Poppins (navigation & text)
- **Font Weights**: 300, 400, 500, 600, 700

### Animations
- ✨ Smooth cursor animations
- 🔄 Fade transitions between quotes
- 🎬 Custom loader animation
- 📍 Button hover effects with glassmorphic feedback

---

## 🔮 Future Improvements

- [ ] 🔐 Local storage to save favorite quotes
- [ ] 📤 Share quotes directly to social media (Twitter, LinkedIn, Facebook)
- [ ] 🎯 Filter quotes by category/author
- [ ] 🌍 Multi-language support for international quotes
- [ ] 📊 Quote statistics dashboard
- [ ] ⭐ User ratings and favorites system
- [ ] 🔔 Daily quote notifications
- [ ] 📱 Native mobile app version
- [ ] 🎵 Audio playback of quotes
- [ ] 🖼️ Beautiful quote card export as images

---

## 📝 License

This project is licensed under the **MIT License** – see the [LICENSE](LICENSE) file for details.

You are free to use, modify, and distribute this project for personal and commercial purposes.

---

## 👤 Author

**Your Name**
- 🌐 Portfolio: [Your Website](https://yourwebsite.com)
- 💼 LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)
- 🐙 GitHub: [@yourusername](https://github.com/yourusername)

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. **Fork the Repository**
   ```bash
   git clone https://github.com/yourusername/quotify.git
   ```

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make Your Changes**
   - Add new quotes to `extra_quote.js`
   - Enhance features or fix bugs
   - Follow the existing code style

4. **Commit Your Changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```

5. **Push to Your Branch**
   ```bash
   git push origin feature/amazing-feature
   ```

6. **Open a Pull Request**
   - Describe your changes clearly
   - Include any relevant screenshots or details

---

## 💡 Tips & Tricks

### Adding Custom Quotes

Edit `extra_quote.js` and add quotes in this format:

```javascript
const extraQuotes = [
  { text: "Your quote here", author: "Author Name" },
  { text: "Another quote", author: "Another Author" },
];
```

### Customizing Colors

Modify the CSS variables in `style.css`:

```css
:root {
  --bg: #0f0f13;              /* Background color */
  --accent: #a78bfa;          /* Primary accent */
  --accent2: #f472b6;         /* Secondary accent */
  --text: #e0e0e0;            /* Text color */
}
```

### Deploying Online

Deploy to production services like:
- 🚀 **Netlify**: Connect your GitHub repo for auto-deployment
- 📦 **Vercel**: Optimized for static sites
- 🌐 **GitHub Pages**: Free hosting directly from GitHub
- ☁️ **AWS S3**: Static website hosting

---

## 📞 Support

Have questions or found a bug? 

- 🐛 **Report Issues**: [Open an Issue](https://github.com/yourusername/quotify/issues)
- 💬 **Discuss**: Start a discussion in the GitHub repository
- 📧 **Email**: [your-email@example.com](mailto:your-email@example.com)

---

## 🌟 Show Your Support

If you find Quotify helpful, please:
- ⭐ **Star this repository** on GitHub
- 🔗 **Share** with friends and colleagues
- 📣 **Mention** it in your projects
- 💝 **Contribute** improvements and ideas

---

<div align="center">

### ✨ Made with ❤️ and ☕

**[⬆ back to top](#-quotify--your-daily-inspiration-hub)**

</div>