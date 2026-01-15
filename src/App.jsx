import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import AlgoP from './components/AlgoP';
import AlgoNP from './components/AlgoNP';
import ComplexityChart from './components/ComplexityChart';
import { generatePoints } from './utils/algorithms';

function App() {
  const [nodeCount, setNodeCount] = useState(6);
  const [points, setPoints] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  // Ref to canvas container to get dimensions? Hardcoded for simplicity now
  const width = 400;
  const height = 300;

  const handleReset = () => {
    setIsRunning(false);
    const newPoints = generatePoints(nodeCount, width, height);
    setPoints(newPoints);
  };

  useEffect(() => {
    handleReset();
  }, [nodeCount]);

  return (
    <div className="layout-container">
      <Hero />

      {/* Controls */}
      <div className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <label style={{ fontWeight: 600 }}>Problem Size (N): {nodeCount}</label>
          <input
            type="range"
            min="4"
            max="10"
            value={nodeCount}
            onChange={(e) => setNodeCount(parseInt(e.target.value))}
            disabled={isRunning}
            style={{ accentColor: 'var(--color-p)', width: '200px' }}
          />
        </div>

        <button
          onClick={() => setIsRunning(!isRunning)}
          style={{
            padding: '0.8rem 2rem',
            background: isRunning ? 'var(--color-np)' : 'var(--color-p)',
            color: 'white',
            borderRadius: 'var(--radius-sm)',
            fontWeight: 700,
            fontSize: '1rem',
            transition: 'transform 0.2s',
            boxShadow: '0 0 15px rgba(0,0,0,0.3)'
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          {isRunning ? 'Stop Race' : 'Start Race'}
        </button>

        <button
          onClick={handleReset}
          className="glass-panel"
          style={{
            padding: '0.8rem 1.5rem',
            color: 'white',
            fontWeight: 500
          }}
        >
          New Graph
        </button>
      </div>

      {/* Visualization Area */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <AlgoP points={points} />
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <AlgoNP points={points} isRunning={isRunning} />
        </div>
      </div>

      <ComplexityChart />

      <footer style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>
        <p>Interactive Complexity Explorer &copy; 2026</p>
      </footer>
    </div>
  );
}

export default App;
