# 🎵 Swaraa - Where Music Breathes

A modern, responsive music discovery and social platform built with React and Vite. Discover albums, connect with music lovers, and build your perfect playlists.

![Swaraa Logo](./public/assets/images/Swaraa.jpg)

## ✨ Features

### 🎼 Music Discovery
- **Album Browsing**: Explore thousands of albums with rich metadata
- **Advanced Search**: Find music by title, artist, genre, or year
- **Genre Filtering**: Browse by your favorite music genres
- **Featured Collections**: Curated playlists and trending albums

### 🎵 Music Player
- **Modal Music Player**: Beautiful full-screen player interface
- **Album Playback**: Play entire albums with track navigation
- **Progress Control**: Seek through tracks with visual progress bar
- **Volume Control**: Adjustable volume with visual feedback
- **Queue Management**: View and manage upcoming tracks

### 👥 Social Features
- **User Profiles**: Create and customize your music profile
- **Activity Feed**: See what the community is discovering
- **Album Ratings**: Rate and review your favorite albums
- **Music Sharing**: Share discoveries with friends

### 📱 Modern Interface
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark/Light Themes**: Beautiful gradient designs and modern UI
- **Smooth Animations**: Engaging hover effects and transitions
- **Accessibility**: Screen reader friendly and keyboard navigable

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Retro6727/SwaraaApp.git
   cd SwaraaApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 7
- **Styling**: Tailwind CSS 4, Custom CSS
- **Icons**: React Icons (Font Awesome)
- **Routing**: React Router DOM 7
- **State Management**: React Context API
- **Audio**: HTML5 Audio API
- **Fonts**: Google Fonts (Allura, Great Vibes, Quicksand, Jura)

## 📁 Project Structure

```
swaraa/
├── public/
│   ├── assets/
│   │   └── images/
│   │       └── Swaraa.jpg
│   └── vite.svg
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AlbumCard.jsx
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Login.jsx
│   │   └── ...
│   ├── contexts/           # React Context providers
│   │   ├── UserContext.jsx
│   │   └── MusicContext.jsx
│   ├── data/              # Sample data and mock APIs
│   │   ├── sampleMusic.js
│   │   └── musicdata.json
│   ├── pages/             # Main page components
│   │   ├── MusicHomepage.jsx
│   │   ├── BrowseAlbums.jsx
│   │   ├── Controls.jsx
│   │   └── ...
│   ├── services/          # API services and utilities
│   │   ├── MusicService.js
│   │   └── SpotifyService.js
│   ├── utils/             # Helper functions
│   ├── App.jsx            # Main app component
│   ├── main.jsx          # App entry point
│   └── index.css         # Global styles
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Key Features Explained

### Music Player Integration
The music player is seamlessly integrated into the browsing experience:
- Click the green play button on any album card
- Full-screen modal player opens with album artwork
- Navigate through tracks with previous/next controls
- Visual progress bar with seek functionality
- Volume control and playlist preview

### Context-Based State Management
- **UserContext**: Manages authentication and user preferences
- **MusicContext**: Handles global music playback state
- Seamless data flow between components

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Adaptive layouts for all screen sizes
- Touch-friendly controls and navigation

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
# Music API Keys (Optional)
VITE_SPOTIFY_CLIENT_ID=your_spotify_client_id
VITE_SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
VITE_LASTFM_API_KEY=your_lastfm_api_key
```

### Adding Real Music Data
1. **Spotify Integration**: Add your Spotify API credentials
2. **Audio Files**: Place MP3 files in `public/music/` directory
3. **Update Sample Data**: Modify `src/data/sampleMusic.js`

## 🎨 Customization

### Themes and Styling
- Modify `src/index.css` for global styles
- Update Tailwind configuration in `tailwind.config.js`
- Customize color schemes and gradients

### Adding New Features
- Create components in `src/components/`
- Add new pages in `src/pages/`
- Extend contexts for global state management

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Design Inspiration**: Modern music streaming platforms
- **Icons**: Font Awesome via React Icons
- **Fonts**: Google Fonts
- **Sample Images**: Unsplash and placeholder services

## 📞 Contact

**Project Maintainer**: Retro6727  
**Repository**: [https://github.com/Retro6727/SwaraaApp](https://github.com/Retro6727/SwaraaApp)

---

**Swaraa** - Where Music Breathes 🎵