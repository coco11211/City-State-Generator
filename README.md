# City State Generator

A feature-rich desktop application for generating procedural cities with realistic governance, economies, crime systems, and legal frameworks. Built with Electron, React, and TypeScript.

![Dark Mode UI](https://img.shields.io/badge/UI-Dark%20Mode-blueviolet)
![Platform](https://img.shields.io/badge/Platform-Windows%2011-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

### Procedural Generation
- **Complete City Systems**: Generates cities with interconnected systems including governance, economy, crime, and laws
- **Realistic Districts**: Multiple district types (residential, commercial, industrial, government, recreational)
- **Detailed Buildings**: Each district contains unique buildings with properties like value, age, and capacity
- **Geographic Diversity**: Various terrain types, climates, and natural resources

### Governance System
- **Political Structures**: Democracy, oligarchy, technocracy, corporatocracy, and autocracy
- **Leaders & Council**: Detailed political figures with backgrounds, traits, and approval ratings
- **Political Factions**: Multiple factions with ideologies, influence levels, and goals
- **Active Policies**: Economic, social, security, environmental, and infrastructure policies
- **Stability Metrics**: Track corruption, stability, and approval ratings

### Economy System
- **GDP & Growth**: Realistic economic indicators including GDP per capita and growth rates
- **Labor Market**: Unemployment tracking, workforce distribution, and industry employment
- **Industries**: Primary, secondary, and tertiary sectors with growth trends
- **Businesses**: Detailed business entities with revenue and employee data
- **Wealth Distribution**: Gini coefficient and income inequality metrics
- **Public Budget**: Allocation across education, healthcare, infrastructure, security, welfare, and administration
- **Taxation**: Variable tax rates affecting public services

### Crime System
- **Crime Statistics**: Detailed tracking of theft, assault, murder, fraud, cybercrime, organized crime, drug trafficking, and corruption
- **Criminal Organizations**: Gangs, cartels, mafias, syndicates, and terrorist groups with territories and activities
- **Active Investigations**: Case management with status tracking and priority levels
- **Crime Trends**: Historical data showing increases or decreases in crime types
- **Hotspot Identification**: Districts with elevated crime rates

### Legal System
- **Constitution**: Foundational legal principles
- **Legal Codes**: Common law, civil law, religious law, customary law, or mixed systems
- **Protected Freedoms**: Enumerated civil liberties and rights
- **Law Enforcement**: Police force management, prison systems, effectiveness metrics
- **Judicial System**: Courts, judges, case backlogs, conviction rates, and fairness metrics
- **Active Laws**: Comprehensive legal framework with penalties and enforcement levels
- **Legal Cases**: Recent and ongoing cases with verdicts and status

### Beautiful Dark Mode UI
- **Figma-level Design**: Modern, polished interface with attention to detail
- **Smooth Animations**: Framer Motion powered transitions and interactions
- **Data Visualization**: Charts, progress bars, and interactive maps
- **Responsive Layout**: Adapts to different window sizes
- **Intuitive Navigation**: Sidebar navigation with quick access to all systems

## System Requirements

- **Operating System**: Windows 11 (also compatible with Windows 10, macOS, and Linux)
- **RAM**: 4 GB minimum, 8 GB recommended
- **Storage**: 500 MB available space
- **Display**: 1280x800 minimum resolution, 1920x1080 recommended

## Installation

### Option 1: Download Installer (Recommended for Windows 11)

1. Download the latest installer from the [Releases](../../releases) page
2. Run the installer (`.exe` file)
3. Follow the installation wizard
4. Launch "City State Generator" from your Start Menu or Desktop

### Option 2: Build from Source

#### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

#### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/coco11211/City-State-Generator.git
   cd City-State-Generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run in development mode**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Package for Windows 11**
   ```bash
   npm run package
   ```

   The installer will be created in the `release` folder.

## Usage

### Generating a City

1. **Launch the Application**: Open City State Generator
2. **Generate New City**: Click the "Generate New City" button
3. **Wait for Generation**: The procedural generation takes a few seconds
4. **Explore Your City**: Navigate through different tabs to explore all systems

### Navigation

The sidebar provides quick access to different views:
- **Overview**: General city information, key statistics, and highlights
- **Governance**: Political structure, leaders, factions, and policies
- **Economy**: GDP, industries, businesses, wealth distribution, and budget
- **Crime**: Crime statistics, criminal organizations, investigations, and trends
- **Laws**: Legal system, constitution, enforcement, judicial system, and active laws
- **Districts**: Interactive map and detailed information about each district

### Saving and Loading Cities

- **Save City**: Click the "Save City" button in the sidebar
- **Load Saved City**: Click on any saved city in the sidebar's "Saved Cities" section
- **Automatic Persistence**: Cities are saved to your local AppData folder

### Tips for Exploration

- Hover over elements to see additional information
- Click on districts in the map view to explore them
- Look for color-coded indicators (green = good, yellow = moderate, red = concerning)
- Compare multiple generated cities to see the variety

## Architecture

### Technology Stack

- **Frontend**: React 18 with TypeScript
- **Desktop Framework**: Electron 28
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Build Tool**: Vite
- **Styling**: CSS-in-JS with custom design system

### Project Structure

```
City-State-Generator/
├── electron/           # Electron main process
│   ├── main.ts        # Main process entry point
│   └── preload.js     # Preload script for IPC
├── src/
│   ├── components/    # React components
│   │   ├── ui/       # Reusable UI components
│   │   └── views/    # Main view components
│   ├── engine/       # Procedural generation engine
│   │   ├── cityGenerator.ts
│   │   └── nameGenerator.ts
│   ├── styles/       # Global styles
│   ├── types.ts      # TypeScript type definitions
│   ├── store.ts      # State management
│   ├── App.tsx       # Main React component
│   └── main.tsx      # React entry point
├── dist/             # Build output
├── release/          # Packaged installers
└── package.json      # Project configuration
```

### Procedural Generation Algorithm

The city generator uses seeded random number generation to create deterministic, reproducible cities:

1. **Geography & Climate**: Terrain type, elevation, natural resources, and climate zones
2. **Districts**: Procedurally placed districts with appropriate zoning
3. **Buildings**: Generated based on district type and population density
4. **Governance**: Political system selection with leader generation
5. **Economy**: Industry distribution, business creation, and wealth calculation
6. **Laws**: Legal framework based on governance type
7. **Crime**: Crime rates influenced by economy and governance factors

## Development

### Available Scripts

- `npm run dev`: Start development server with hot reload
- `npm run build`: Build for production
- `npm run package`: Create Windows installer
- `npm start`: Start Electron app in production mode

### Adding New Features

The codebase is modular and easy to extend:

1. **New Generation Systems**: Add to `src/engine/cityGenerator.ts`
2. **New UI Views**: Create components in `src/components/views/`
3. **New Data Types**: Define in `src/types.ts`
4. **New UI Components**: Add to `src/components/ui/`

### Customizing the Design

The design system uses CSS variables defined in `src/styles/globals.css`. You can customize:
- Colors (accent colors, backgrounds, borders, text)
- Spacing and sizing
- Border radius values
- Animation timings
- Shadows

## Performance

- **Generation Time**: 1-3 seconds per city
- **Memory Usage**: ~200-400 MB
- **Smooth Animations**: 60 FPS with hardware acceleration
- **Efficient Rendering**: Virtual scrolling for large lists
- **Fast Startup**: < 2 seconds from launch to ready

## Troubleshooting

### Application won't start
- Ensure you have the latest Windows updates installed
- Check that you meet the minimum system requirements
- Try running as administrator

### Cities not saving
- Check that the application has write permissions
- Verify available disk space
- Check AppData folder: `%APPDATA%/city-state-generator/saves`

### Performance issues
- Close other resource-intensive applications
- Ensure graphics drivers are up to date
- Reduce window size if running on lower-end hardware

### Generation takes too long
- This is normal for the first generation (JIT compilation)
- Subsequent generations should be faster
- Check CPU usage in Task Manager

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Electron](https://www.electronjs.org/)
- UI powered by [React](https://reactjs.org/)
- Animations by [Framer Motion](https://www.framer.com/motion/)
- State management with [Zustand](https://github.com/pmndrs/zustand)

## Roadmap

Future enhancements planned:
- [ ] Historical timeline showing city evolution
- [ ] Citizen simulation with individual stories
- [ ] International relations with neighboring cities
- [ ] Natural disasters and crisis management
- [ ] Export cities to JSON/CSV
- [ ] Comparison tool for multiple cities
- [ ] Custom city templates
- [ ] Modding support

## Support

For support, please:
- Open an issue on GitHub
- Check the troubleshooting section above
- Review closed issues for similar problems

---

**Enjoy generating your procedural cities!** 🏙️
