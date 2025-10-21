# Spotify Clone

A modern, responsive Spotify clone built with HTML, CSS, and JavaScript. This project replicates the core UI and functionality of Spotify's web player with a clean, professional design.

## Features

### 🎵 Music Player
- **Play/Pause Controls**: Full music player controls with play, pause, previous, and next track functionality
- **Progress Bar**: Interactive progress bar with click-to-seek functionality
- **Volume Control**: Adjustable volume slider with visual feedback
- **Track Information**: Displays current track title, artist, and album art

### 🎨 User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Theme**: Authentic Spotify dark theme with proper color schemes
- **Smooth Animations**: Hover effects, transitions, and loading animations
- **Modern Layout**: CSS Grid-based layout with sidebar navigation

### 🎯 Interactive Elements
- **Playlist Cards**: Clickable playlist cards with hover effects
- **Track Lists**: Interactive track items with play buttons
- **Navigation**: Sidebar navigation with active states
- **Search & Library**: Placeholder sections for future functionality

### ⌨️ Keyboard Controls
- **Spacebar**: Play/Pause
- **Left Arrow**: Previous track
- **Right Arrow**: Next track
- **Up Arrow**: Increase volume
- **Down Arrow**: Decrease volume

## File Structure

```
spotify-clone/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality and player logic
└── README.md           # Project documentation
```

## Getting Started

1. **Clone or Download** the project files to your local machine
2. **Open** `index.html` in your web browser
3. **Enjoy** the Spotify clone experience!

No build process or dependencies required - this is a pure HTML/CSS/JavaScript project.

## How to Use

### Basic Navigation
- Use the sidebar to navigate between Home, Search, and Library
- Click on playlist cards to view them (shows notifications)
- Use the header navigation buttons for back/forward

### Music Player
- Click the play button on any track to start playing
- Use the player controls at the bottom:
  - Play/Pause button (center)
  - Previous/Next track buttons
  - Progress bar (click to seek)
  - Volume slider
  - Like button (heart icon)

### Responsive Features
- On mobile devices, the sidebar automatically hides
- Playlist grid adjusts to different screen sizes
- Player controls remain accessible on all devices

## Technical Details

### CSS Features
- **CSS Grid**: Modern layout system for responsive design
- **Flexbox**: Flexible layouts for components
- **CSS Variables**: Consistent color scheme and spacing
- **Media Queries**: Responsive breakpoints for mobile/tablet
- **Custom Scrollbars**: Styled scrollbars for better UX

### JavaScript Features
- **ES6 Classes**: Modern JavaScript with class-based architecture
- **Event Handling**: Comprehensive event listeners for all interactions
- **Progress Simulation**: Simulated music progress for demo purposes
- **State Management**: Player state management and UI updates
- **Keyboard Controls**: Full keyboard navigation support

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive design for all screen sizes

## Customization

### Adding More Tracks
Edit the `tracks` array in `script.js`:

```javascript
this.tracks = [
    {
        title: "Your Song Title",
        artist: "Artist Name",
        duration: 180, // in seconds
        image: "path/to/image.jpg"
    },
    // ... more tracks
];
```

### Changing Colors
Modify the CSS variables in `styles.css`:

```css
:root {
    --spotify-green: #1DB954;
    --background-dark: #121212;
    --sidebar-dark: #000000;
}
```

### Adding Features
The modular JavaScript structure makes it easy to add new features:
- New player controls
- Playlist management
- Search functionality
- User authentication

## Future Enhancements

- **Real Audio**: Integrate with actual audio files or streaming APIs
- **User Accounts**: User authentication and profile management
- **Playlist Creation**: Build and manage custom playlists
- **Search Functionality**: Search through tracks and artists
- **Social Features**: Share playlists and follow friends
- **Offline Mode**: Download tracks for offline listening

## Contributing

Feel free to fork this project and add your own features! Some ideas:
- Add more interactive animations
- Implement a mini-player mode
- Add playlist shuffle and repeat
- Create a mobile-first design variant
- Add dark/light theme toggle

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

- **Design Inspiration**: Spotify web player
- **Icons**: Font Awesome 6.0
- **Fonts**: System fonts for optimal performance
- **Colors**: Spotify brand colors and design system

---

**Note**: This is a demo project for educational purposes. It doesn't include actual music playback or streaming functionality, but provides a complete UI/UX foundation that can be extended with real audio features.
