'use client';

import { useState, useEffect } from 'react';

// Mock Data for initial view
const CAMERAS = [
  { id: 'cam1', name: 'Front Gate', ip: '192.168.1.101' },
  { id: 'cam2', name: 'Living Room', ip: '192.168.1.102' },
  { id: 'local', name: 'Local Camera', ip: 'Localhost' }
];

export default function Dashboard() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [activeCameras, setActiveCameras] = useState<string[]>(['cam1']); // Simulating active streams
  const API_URL = 'http://localhost:5000';

  useEffect(() => {
    // Poll for status or alerts (mocked for now)
    const interval = setInterval(() => {
      // Fetch alerts logic here
      // setAlerts(prev => [...prev, newAlert]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleCamera = async (camId: string) => {
    if (activeCameras.includes(camId)) {
      // Stop
      await fetch(`${API_URL}/stop_stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ camera_id: camId })
      });
      setActiveCameras(prev => prev.filter(id => id !== camId));
    } else {
      // Start
      await fetch(`${API_URL}/start_stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ camera_id: camId, rtsp_url: camId === 'local' ? 0 : camId }) // '0' for local webcam as test
      });
      setActiveCameras(prev => [...prev, camId]);
    }
  };

  const submitFeedback = async (camId: string, isCorrect: boolean) => {
    try {
      await fetch(`${API_URL}/submit_feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          camera_id: camId,
          feedback: isCorrect ? 'correct' : 'incorrect',
          timestamp: Date.now()
        })
      });
      alert(`Feedback sent: ${isCorrect ? 'Correct' : 'Incorrect'}`);
    } catch (error) {
      console.error('Error sending feedback:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5 bg-gray-900 border-b border-gray-800 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
          CCTV Sentinel AI
        </h1>
        <div className="flex items-center gap-4">
          <span className="flex items-center text-sm text-green-400">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
            System Operational
          </span>
        </div>
      </header>

      {/* Main Grid */}
      <main className="p-8 grid grid-cols-12 gap-6">

        {/* Camera Feed Section */}
        <section className="col-span-12 lg:col-span-9 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-200">Live Feeds</h2>
            <div className="text-sm text-gray-500">Processing Node: GPU-01</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAMERAS.map(cam => (
              <div key={cam.id} className="relative group rounded-xl overflow-hidden bg-gray-900 border border-gray-800 shadow-lg transition-all hover:border-gray-700">
                {/* Header Overlay */}
                <div className="absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/80 to-transparent z-10 flex justify-between">
                  <span className="text-xs font-medium text-gray-300 bg-gray-800/50 px-2 py-1 rounded backdrop-blur-md">{cam.name}</span>
                  <span className="text-xs font-mono text-gray-400">{cam.ip}</span>
                </div>

                {/* Video Feed */}
                <div className="aspect-video bg-black flex items-center justify-center relative">
                  {activeCameras.includes(cam.id) ? (
                    <img
                      src={`${API_URL}/video_feed/${cam.id}`}
                      alt={cam.name}
                      className="w-full h-full object-cover"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  ) : (
                    <div className="text-gray-600 flex flex-col items-center">
                      <svg className="w-12 h-12 mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                      <span>Feed Inactive</span>
                    </div>
                  )}

                  {/* Bounding Box Overlay (Simulated via CSS if getting coordinates, or baked in image) */}
                  {/* AI confidence badge */}
                  {activeCameras.includes(cam.id) && (
                    <div className="absolute bottom-4 right-4 flex flex-col items-end space-y-2">
                      {/* Feedback Buttons */}
                      <div className="flex space-x-2">
                        <button
                          onClick={() => submitFeedback(cam.id, true)}
                          className="bg-green-600/80 hover:bg-green-500 text-white text-xs px-2 py-1 rounded backdrop-blur-md"
                        >
                          ✓ Correct
                        </button>
                        <button
                          onClick={() => submitFeedback(cam.id, false)}
                          className="bg-red-600/80 hover:bg-red-500 text-white text-xs px-2 py-1 rounded backdrop-blur-md"
                        >
                          ✗ Incorrect
                        </button>
                      </div>

                      <div className="bg-black/60 backdrop-blur text-xs px-2 py-1 rounded border border-green-500/30 text-green-400 flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        AI: Scanning...
                      </div>
                    </div>
                  )}
                </div>

                {/* Controls */}
                <div className="p-4 bg-gray-900 flex justify-between items-center border-t border-gray-800">
                  <button
                    onClick={() => toggleCamera(cam.id)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeCameras.includes(cam.id) ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
                  >
                    {activeCameras.includes(cam.id) ? 'Stop Feed' : 'Connect'}
                  </button>
                  <div className="text-xs text-gray-500">
                    Confidence: <span className="text-gray-300">--%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sidebar: Alerts & Stats */}
        <aside className="col-span-12 lg:col-span-3 space-y-6">
          {/* Stats Card */}
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Detection Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 p-3 rounded-lg text-center">
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-xs text-gray-500 mt-1">Weapons</div>
              </div>
              <div className="bg-gray-800/50 p-3 rounded-lg text-center">
                <div className="text-2xl font-bold text-white">0</div>
                <div className="text-xs text-gray-500 mt-1">Accidents</div>
              </div>
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="bg-gray-900 rounded-xl border border-gray-800 shadow-sm h-[60vh] flex flex-col">
            <div className="p-4 border-b border-gray-800">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Recent Alerts</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
              {alerts.length === 0 ? (
                <div className="text-center text-gray-600 text-sm py-10">No recent alerts</div>
              ) : (
                alerts.map((alert, i) => (
                  <div key={i} className="bg-red-500/5 border border-red-500/20 p-3 rounded-lg flex items-start gap-3">
                    <div className="mt-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <div>
                      <div className="text-sm font-bold text-red-400">Weapon Detected</div>
                      <div className="text-xs text-gray-500">Camera 1 • 10:42 AM</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>

      </main>
    </div>
  );
}
