# 🖥️ CCTV AI Dashboard

The interactive frontend for the CCTV AI Detection System, built with **Next.js**.
This dashboard provides real-time monitoring of CCTV feeds, displays AI detection overlays (weapons, accidents), and allows users to provide feedback to improve the system.

## ✨ Features
- **Real-time Monitoring**: View low-latency video streams from multiple CCTV cameras.
- **AI Overlays**: Bounding boxes and labels for detected objects (Weapons, Accidents) with confidence scores.
- **Alert System**: Visual notifications when high-confidence threads are detected.
- **Accuracy Feedback**: Interactive mechanism to mark detections as "Correct" or "Incorrect" to help fine-tune the model.
- **Responsive Design**: optimized for diverse screen sizes.

## 🛠️ Technology Stack
- **Framework**: [Next.js](https://nextjs.org/) (React)
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **API Integration**: REST API (connecting to Backend & AI services)

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your machine.
- The **Backend** and **AI** services should be running for full functionality.

### Installation
1. Navigate to the dashboard directory:
   ```bash
   cd dashboard
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application
Start the development server:
```bash
npm run dev
```
The dashboard will be available at [http://localhost:3000](http://localhost:3000).

## ⚙️ Configuration
Configuration for backend endpoints can be found in `lib/` or `app/` (depending on implementation specifics).
- **Default Backend URL**: `http://localhost:5000`
- **Default AI URL**: `http://localhost:5001` (proxied via Backend)

## 📂 Project Structure
- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable UI components (VideoPlayer, AlertBox, etc.).
- `lib/`: Utility functions and API clients.
- `public/`: Static assets.
