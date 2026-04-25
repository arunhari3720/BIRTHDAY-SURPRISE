# 🎂 Birthday Surprise App

A magical, interactive birthday surprise website built with **React**, **Vite**, and **Tailwind CSS**.

## ✨ Features

- 📸 **Photo Upload** — drag & drop or click to upload; stored locally in `localStorage`, never sent anywhere
- 🎂 **Animated Birthday Cake** — flickering candle flames, click to cut with a knife animation
- 🎊 **Confetti Cannon** — canvas-based multi-shape confetti shower
- 🎈 **Balloons** — animated balloons floating up the screen
- 🎆 **Fireworks** — emoji particle explosions
- 🎵 **Music Notes** — floating animated music symbols
- 💖 **Emoji Rain** — falling birthday emojis from the top
- 💌 **Rotating Wishes** — 12 birthday messages with dot indicators
- 🌌 **Star Field** — animated twinkling background with nebula glow
- 📱 **Responsive** — works on mobile and desktop

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
birthday-surprise/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── public/
│   └── cake.svg              # Favicon
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Root component + confetti canvas
    ├── index.css             # Tailwind + global styles + keyframes
    ├── components/
    │   ├── StarField.jsx     # Animated star background
    │   ├── EntryScreen.jsx   # Name input + photo upload form
    │   ├── SurpriseScreen.jsx# Main birthday reveal screen
    │   ├── BirthdayCake.jsx  # SVG cake with flickering flames
    │   ├── CakeCutModal.jsx  # Knife animation overlay
    │   ├── WishBoard.jsx     # Cycling birthday wish messages
    │   ├── EffectsPanel.jsx  # All effect trigger buttons
    │   └── PhotoUpload.jsx   # Drag & drop photo uploader
    ├── hooks/
    │   ├── useConfetti.js    # Canvas confetti engine
    │   └── useLocalStorage.js# Persistent local storage hook
    └── utils/
        └── constants.js      # Wishes, emojis, colors data
```

## 🎨 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18.3 | UI components |
| Vite | 5.4 | Build tool & dev server |
| Tailwind CSS | 3.4 | Utility-first styling |
| Canvas API | — | Confetti particle system |
| localStorage | — | Persist uploaded photo |

## 🔒 Privacy

All uploaded photos are stored **only on your device** using the browser's `localStorage`. No data is ever sent to any server.

## 🛠️ Customization

- **Add wishes**: Edit `src/utils/constants.js` → `BIRTHDAY_WISHES` array
- **Change colors**: Edit `tailwind.config.js` → `theme.extend.colors.candy`
- **Tweak animations**: All keyframes are in `src/index.css` and `tailwind.config.js`
- **Candle count**: Edit `src/components/BirthdayCake.jsx`

## 📜 License

MIT — free to use and customize!
