import React, { useState } from 'react';
import './CaseStudy.css';

export default function CaseStudy() {
  const [activeCodeTab, setActiveCodeTab] = useState('react');

  const metrics = [
    { value: '99%', label: 'Lighthouse Score' },
    { value: '50%', label: 'Workflow Efficiency' },
    { value: '40%', label: 'Database Load Drop' }
  ];

  const codeSnippets = {
    react: `// scheduler.js - React Patient Booking Hook
import { useState, useEffect } from 'react';

export function useBookingSlot(slotId) {
  const [status, setStatus] = useState('idle');
  const [ws, setWs] = useState(null);

  useEffect(() => {
    const socket = new WebSocket('ws://api.med.dev');
    setWs(socket);
    
    socket.onmessage = (e) => {
      const data = JSON.parse(e.data);
      if(data.slot === slotId) setStatus(data.status);
    };
    return () => socket.close();
  }, [slotId]);

  return { status, reserve: () => ws.send('reserve') };
}`,
    laravel: `// BookingController.php - Laravel Transaction Controller
namespace App\\Http\\Controllers;

use App\\Models\\Slot;
use Illuminate\\Support\\Facades\\DB;

class BookingController extends Controller {
  public function reserveSlot($slotId) {
    return DB::transaction(function () use ($slotId) {
      $slot = Slot::where('id', $slotId)
        ->lockForUpdate()
        ->firstOrFail();

      if ($slot->is_booked) {
        return response()->json(['error' => 'Conflict'], 409);
      }

      $slot->update(['is_booked' => true]);
      return response()->json(['status' => 'Reserved']);
    });
  }
}`
  };

  return (
    <section id="case-study" className="section-padding">
      <div className="section-title-wrapper">
        <span className="section-subtitle">System Review</span>
        <h2 className="section-title">Featured Case Study</h2>
        <div className="title-underline"></div>
      </div>

      <div className="case-study-card glass-card">
        <div className="case-study-content">
          <div className="case-badge">Lead Architect Case</div>
          
          <h3 className="case-title">MedicareHub Booking Portal</h3>
          
          <p className="case-desc">
            MedicareHub is a high-concurrency booking solution coordinating patient appointments across distributed clinics.
          </p>

          <div className="case-challenge">
            <h4 className="challenge-title">The Challenge</h4>
            <p>
              Under heavy loads, parallel schedulers triggered race conditions—booking identical slots for multiple users. API responses suffered from 4.5-second lags.
            </p>
          </div>

          <div className="case-solution">
            <h4 className="solution-title">The Solution</h4>
            <p>
              Decoupled into React hooks with direct WebSockets. Implemented database locking (`lockForUpdate`) in Laravel transactions paired with Redis locks to restrict scheduling conflicts.
            </p>
          </div>

          <div className="case-specs">
            <div className="spec-item">
              <strong>Role:</strong> Lead Full-Stack Architect
            </div>
            <div className="spec-item">
              <strong>Stack:</strong> React, Laravel, MySQL, Redis, WebSockets
            </div>
          </div>
        </div>

        {/* Dynamic Code IDE */}
        <div className="case-study-visual">
          <div className="ide-panel glass-card">
            <div className="ide-header">
              <div className="ide-tabs">
                <button 
                  className={`ide-tab-btn ${activeCodeTab === 'react' ? 'active' : ''}`}
                  onClick={() => setActiveCodeTab('react')}
                >
                  scheduler.js
                </button>
                <button 
                  className={`ide-tab-btn ${activeCodeTab === 'laravel' ? 'active' : ''}`}
                  onClick={() => setActiveCodeTab('laravel')}
                >
                  BookingController.php
                </button>
              </div>
              <span className="ide-indicator">UTF-8</span>
            </div>

            <div className="ide-body">
              <pre className="ide-code">
                <code>
                  {/* Highlight keywords manually to avoid external packages */}
                  {codeSnippets[activeCodeTab].split('\n').map((line, idx) => {
                    const isComment = line.trim().startsWith('//');
                    const isImport = line.trim().startsWith('import') || line.trim().startsWith('use ');
                    const isKeyword = line.trim().startsWith('export') || line.trim().startsWith('return') || line.trim().startsWith('class ');

                    let lineClass = '';
                    if (isComment) lineClass = 'code-comment';
                    else if (isImport) lineClass = 'code-keyword';
                    else if (isKeyword) lineClass = 'code-function';

                    return (
                      <div key={idx} className={`code-line ${lineClass}`}>
                        <span className="line-num-marker">{idx + 1}</span>
                        {line}
                      </div>
                    );
                  })}
                </code>
              </pre>
            </div>

            {/* Performance Indicators */}
            <div className="ide-footer">
              {metrics.map((m, idx) => (
                <div key={idx} className="ide-metric">
                  <span className="ide-metric-val">{m.value}</span>
                  <span className="ide-metric-lbl">{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
