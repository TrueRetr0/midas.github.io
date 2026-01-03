# Midas - Remote Admin Utility

A professional, modern web portal for managing Roblox games remotely. Built with a stunning black and gold theme, featuring smooth animations and a fully responsive design.

## Features

### Homepage (`index.html`)
- **Stunning Animations**: Apple-style scroll-locked animations, typewriter effects, and parallax scrolling
- **Liquid Gold Background**: Dynamic canvas animation with flowing gold particles
- **Professional Design**: Clean, modern layout with black and gold color scheme
- **Fully Responsive**: Optimized for all devices from mobile to desktop
- **Sections**:
  - Hero section with animated cards
  - Feature showcase with scroll animations
  - About section with animated statistics
  - Pricing plans
  - Call-to-action section
  - Comprehensive footer

### Login Page (`login.html`)
- **Sleek Design**: Professional login interface with backdrop blur effects
- **Demo Credentials**: Username: `midas` / Password: `midas`
- **Features**:
  - Password visibility toggle
  - Remember me checkbox
  - Social login buttons (Discord, Google)
  - Animated background particles
  - Mobile-optimized layout

### Dashboard (`dashboard.html`)
- **YouTube Studio Style**: List-based game selection interface
- **Features**:
  - Top navigation with search functionality
  - Left sidebar with navigation options
  - Game statistics overview
  - Filter tabs (All Games, Active, Development, Archived)
  - Game cards with detailed information
  - Real-time player count updates

### Management Panel (`manage.html`)
- **Zyntex-Inspired Design**: Professional game server management interface
- **Features**:
  - Comprehensive sidebar navigation
  - Server statistics dashboard
  - Real-time monitoring:
    - Player count with live graph
    - Server logs
    - Health metrics
    - Memory usage, FPS, and data transfer
  - Live server chat
  - Active sessions table
  - Remote code execution panel
  - Server controls (Join, Shutdown, Invoke Event)

## Project Structure

```
midasadmin/
├── index.html              # Homepage
├── login.html              # Login page
├── dashboard.html          # Game selection dashboard
├── manage.html             # Game management panel
├── css/
│   ├── main.css           # Core styles and variables
│   ├── animations.css     # Animation definitions
│   ├── login.css          # Login page styles
│   ├── dashboard.css      # Dashboard styles
│   └── manage.css         # Management panel styles
├── js/
│   ├── main.js            # Homepage functionality
│   ├── animations.js      # Advanced scroll animations
│   ├── liquidGold.js      # Canvas liquid gold animation
│   ├── login.js           # Login authentication
│   ├── dashboard.js       # Dashboard functionality
│   └── manage.js          # Management panel functionality
├── assets/
│   ├── 0 - midasLogo.png  # Trident logo (place your logo here)
│   └── Midas.png          # Text logo (place your logo here)
└── README.md              # This file
```

## Setup Instructions

1. **Add Your Logos**:
   - Place your trident logo as `assets/0 - midasLogo.png`
   - Place your text logo as `assets/Midas.png`

2. **Open in Browser**:
   - Simply open `index.html` in any modern web browser
   - No build process required!

3. **Login**:
   - Navigate to the login page
   - Use credentials: `midas` / `midas`

## Color Scheme

- **Primary Gold**: `#D4AF37`
- **Light Gold**: `#F4E4B8`
- **Dark Gold**: `#B8960F`
- **Black Primary**: `#000000`
- **Black Secondary**: `#0A0A0A`
- **White Primary**: `#FFFFFF`

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Grid, Flexbox, and custom properties
- **JavaScript**: Vanilla JS (no frameworks required)
- **Font Awesome 6.5.1**: Icons
- **Canvas API**: Liquid gold animation

## Key Features

### Animations
- Scroll-triggered fade-ins and slide-ins
- Typewriter effects on hero text
- Parallax scrolling effects
- Floating card animations
- Smooth transitions and hover effects
- Counter animations
- Liquid gold particle system

### Responsive Design
All pages are fully responsive with breakpoints at:
- Desktop: 1400px+
- Laptop: 1024px - 1399px
- Tablet: 768px - 1023px
- Mobile: < 768px

### Accessibility
- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- Focus states on interactive elements
- Reduced motion support for accessibility

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Optimizations

- Debounced scroll events
- Throttled animation updates
- Lazy-loaded animations
- Optimized canvas rendering
- CSS containment
- Mobile-specific optimizations

## Authentication Flow

1. User visits the site
2. Clicks "Login" or "Get Started"
3. Enters credentials (midas/midas)
4. Redirects to game selection dashboard
5. Selects a game
6. Opens management panel for that game

## Future Enhancements

- Backend integration
- Real authentication system
- Live server data
- WebSocket connections for real-time updates
- File upload functionality
- Code syntax highlighting
- Advanced analytics
- User roles and permissions

## Notes

- Currently uses sessionStorage for demo authentication
- All server data is simulated for demonstration
- Remote code execution is UI-only (no actual execution)
- Chat and logs are simulated with random updates

## Credits

Design inspired by modern admin panels and the Zyntex interface, with a custom Midas-themed gold aesthetic.

## License

This is a demonstration project. All rights reserved.
