# Firefighter Competition Judging App 🚒

Mobile-first MVP for judging firefighter competitions. Built with React, Tailwind CSS, and Lucide React.

## Features

- **Zone Selection**: Choose between 4 competition zones (Rescat, Màniga, Físic, Teòric)
- **Dynamic Evaluation**: Different criteria for each zone (Boolean, Rating, Text, Select)
- **Photo Evidence**: Capture photos for each criterion using native camera
- **Validation**: Ensures all required fields are filled before submission
- **Mobile-First Design**: Optimized for touch devices with large tap targets

## Tech Stack

- React 18
- Vite
- Tailwind CSS 3
- Lucide React (icons)

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. Select a **Zone** from the dropdown
2. Choose a **Group/Team**
3. Set the **Date**
4. Fill in the evaluation criteria that appear
5. Optionally add photos as evidence
6. Click **"Enviar Avaluació"** to submit

The evaluation data will be logged to the console.

## Project Structure

```
src/
├── components/
│   └── JudgingApp.jsx    # Main application component
├── App.jsx               # App entry point
├── index.css             # Tailwind directives
└── main.jsx              # React DOM render
```

## License

MIT
