# WebRallyNav Roadmap

## Core Features to Implement

### 1. Driving Mode
- **Route Selection Interface**: Create a driving page where users can select from available routes
- **Active Navigation**: Start driving mode with real-time route following
- **Pace Notes Integration**: Display pace notes visually during navigation
- **Audio Warnings**: Text-to-speech functionality for pace note announcements
- **Visual Alerts**: On-screen notifications and warnings for upcoming pace notes

### 2. Route Generation
- **Map-Based Route Creation**: Interactive map interface for adding waypoints
  - Click/tap to add points on the map
  - Automatic route calculation between waypoints
  - Route preview and editing capabilities
- **GPS-Based Route Recording**: Real-time route creation using device location
  - Start/stop recording functionality
  - Track actual driving path
  - Save recorded routes for future use

### 3. Pace Notes Management
- **Note Creation System**: Add pace notes to any point along a route
- **Note Types**: Categorize pace notes (turns, hazards, landmarks, etc.)
- **Custom Text**: User-defined text descriptions for each note
- **Icon System**: Visual icons to represent different note types
- **Positioning**: Precise placement of notes along route segments

### 4. Customization & Settings
- **Language Support**: 
  - Multi-language interface
  - Configurable text-to-speech language
  - Localized pace note terminology
- **Speech Settings**:
  - Adjustable speech speed/rate
  - Voice selection options
  - Volume controls
- **Display Preferences**:
  - Theme customization
  - Font size adjustments
  - Color scheme options

## Technical Implementation Notes
- Leverage Ionic React components for cross-platform compatibility
- Integrate with device GPS and location services
- Implement offline map capabilities for remote rally locations
- Use Web Speech API for text-to-speech functionality
- Store routes and pace notes locally with sync capabilities
