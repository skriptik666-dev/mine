# Minecraft Pirate Launcher - Specification

## Project Overview
- **Type**: Web-based Minecraft Launcher (Next.js)
- **Purpose**: Configure and download cracked Minecraft (Java & Bedrock)
- **Target Users**: Players wanting pirated Minecraft access

## UI/UX Specification

### Layout
- Full-screen dark themed launcher
- Centered card (max-width: 500px)
- Logo/title at top
- Form fields in vertical stack
- Large "PLAY" button at bottom

### Color Palette
- Background: `#0f0f0f` (near black)
- Card background: `#1a1a1a`
- Primary accent: `#62bf47` (Minecraft green)
- Secondary: `#3d3d3d` (dark gray)
- Text primary: `#ffffff`
- Text secondary: `#888888`
- Border: `#333333`

### Typography
- Font: "VT323" (pixel/monospace style) from Google Fonts
- Fallback: monospace
- Title: 48px
- Labels: 18px
- Inputs: 16px

### Components
1. **Logo/Title**: "MINECRAFT LAUNCHER" with blocky style
2. **Edition Selector**: Two buttons (Java / Bedrock) - toggle style
3. **Nickname Input**: Text field with placeholder "Введите никнейм"
4. **Version Dropdown**: Shows latest versions only
5. **Skin Selector**: 
   - For Java: Input for skin URL or "Стандартный скин"
   - For Bedrock: Cape selector option
6. **Play Button**: Large green button with "ИГРАТЬ" text

### Animations
- Button hover: brightness increase + scale(1.02)
- Card: subtle box-shadow glow on hover
- Edition toggle: smooth background transition

## Functionality Specification

### Java Edition
- Versions: Latest stable (1.21.x series)
- Auth: Offline mode (pirate) - no authentication needed
- Download link: Popular cracked launcher (TLauncher, LiquidBounce, etc.)
- Display: Installation instructions

### Bedrock Edition
- Get latest Bedrock download links from web search
- Show official Microsoft Store version if available
- Provide third-party launcher links (BedrockLauncher, etc.)
- Auto-install dependencies info

### User Flow
1. Select edition (Java/Bedrock)
2. Enter nickname
3. Select version
4. Optionally configure skin
5. Click PLAY → Shows download/install instructions

## Acceptance Criteria
- [ ] Dark theme renders correctly
- [ ] Edition toggle switches between Java/Bedrock
- [ ] Nickname input accepts text
- [ ] Version dropdown shows latest versions
- [ ] PLAY button shows appropriate instructions/download links
- [ ] Responsive on mobile
- [ ] No console errors
