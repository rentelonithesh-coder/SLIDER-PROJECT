import React, { useState, useRef } from 'react';
import {
  MapPin, Battery, Bluetooth, Sun, Smartphone, Signal,
  Radio, Plane, Share2, Settings, Wifi, Cast,
  Monitor, Shield, Moon, Scissors, Volume2, Volume1, VolumeX
} from 'lucide-react';

const QUICK_ACTIONS = [
  { id: 'wifi', label: 'Wi-Fi', icon: Wifi, defaultActive: true },
  { id: 'bluetooth', label: 'Bluetooth', icon: Bluetooth },
  { id: 'airplane', label: 'Airplane', icon: Plane },
  { id: 'battery', label: 'Battery', icon: Battery },
  { id: 'location', label: 'Location', icon: MapPin },
  { id: 'focus', label: 'Focus', icon: Moon },
  { id: 'project', label: 'Project', icon: Monitor },
  { id: 'hotspot', label: 'Hotspot', icon: Radio },
];

export default function ActionCenter() {
  const [brightness, setBrightness] = useState(80);
  const [volume, setVolume] = useState(50);
  const [active, setActive] = useState(new Set(['wifi']));

  const audioRef = useRef(null);

  const toggle = (id) => {
    setActive(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const playBeep = () => {
    if (volume === 0) return;

    if (!audioRef.current) {
      audioRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }

    const ctx = audioRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.frequency.value = 500;
    gain.gain.value = volume / 1000;

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  };

  const getIcon = () => {
    if (volume === 0) return <VolumeX size={18} />;
    if (volume < 50) return <Volume1 size={18} />;
    return <Volume2 size={18} />;
  };

  return (
    <div className="screen">

      {/* Panel */}
      <div className="panel">

        {/* Notifications */}
        <div className="notifications">
          <div className="notif-header">
            <span>Notifications</span>
            <button>Clear all</button>
          </div>

          <div className="notif-body">
            <p>No new notifications</p>
          </div>
        </div>

        {/* Quick Settings */}
        <div className="quick-settings">

          <div className="tiles">
            {QUICK_ACTIONS.map(item => {
              const isActive = active.has(item.id);

              return (
                <button
                  key={item.id}
                  onClick={() => toggle(item.id)}
                  className={`tile ${isActive ? "active" : ""}`}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Sliders */}
          <div className="sliders">

            <div className="slider-row">
              <Sun size={18} />
              <input
                type="range"
                value={brightness}
                onChange={(e) => setBrightness(e.target.value)}
              />
            </div>

            <div className="slider-row">
              {getIcon()}
              <input
                type="range"
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                onMouseUp={playBeep}
              />
            </div>

          </div>

        </div>
      </div>

      {/* CSS */}
      <style>{`
        .screen {
          height: 100vh;
          display: flex;
          justify-content: flex-end;
          background: url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070') center/cover;
          font-family: 'Segoe UI', sans-serif;
        }

        .panel {
          width: 380px;
          height: 100%;
          backdrop-filter: blur(25px);
          background: rgba(30,30,30,0.6);
          border-left: 1px solid rgba(255,255,255,0.1);
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          color: white;
        }

        .notifications {
          background: rgba(255,255,255,0.05);
          border-radius: 16px;
          padding: 12px;
          flex: 1;
        }

        .notif-header {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          margin-bottom: 10px;
        }

        .notif-body {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100%;
          color: #aaa;
        }

        .quick-settings {
          background: rgba(255,255,255,0.05);
          border-radius: 16px;
          padding: 12px;
        }

        .tiles {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }

        .tile {
          background: rgba(255,255,255,0.08);
          border-radius: 14px;
          padding: 10px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          align-items: flex-start;
          font-size: 11px;
          transition: 0.2s;
        }

        .tile:hover {
          background: rgba(255,255,255,0.15);
          transform: scale(1.05);
        }

        .tile.active {
          background: #0078d4;
        }

        .sliders {
          margin-top: 14px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .slider-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        input[type="range"] {
          width: 100%;
          height: 4px;
          background: #555;
          border-radius: 10px;
          appearance: none;
        }

        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}