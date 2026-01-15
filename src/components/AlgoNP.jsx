import { useState, useEffect, useRef } from 'react';
import Canvas from './Canvas';
import { solveTSPGenerator, dist } from '../utils/algorithms';

const AlgoNP = ({ points, isRunning, onFinish }) => {
    const [lines, setLines] = useState([]);
    const [bestDist, setBestDist] = useState(Infinity);
    const [checked, setChecked] = useState(0);
    const workerRef = useRef(null);

    useEffect(() => {
        // Reset when points change
        setLines([]);
        setBestDist(Infinity);
        setChecked(0);

        // Stop any existing generator logic if we were using a true worker, 
        // but here we just rely on effect cleanup or isRunning flag?
        // Since it's an async generator loop, it's hard to cancel purely without a flag.
        let active = true;

        async function run() {
            if (!isRunning || points.length < 2) return;

            const generator = solveTSPGenerator(points);

            for await (const result of generator) {
                if (!active) break;

                setChecked(result.checked);
                if (result.bestDist < Infinity) {
                    setBestDist(result.bestDist);
                }

                // Visualize Current Path (Red/Pink) or Best Path (Green/Gold)
                // If it's a "best" update, show it clearly. 
                // If it's a "checking" update, show the checking path.

                const pathPoints = result.path;
                const newLines = [];

                // Convert path nodes to lines
                for (let i = 0; i < pathPoints.length - 1; i++) {
                    newLines.push({
                        p1: pathPoints[i],
                        p2: pathPoints[i + 1],
                        color: result.isBest ? 'var(--color-np)' : 'rgba(255,255,255,0.2)', // Best: Red/Pink, Checking: faint
                        width: result.isBest ? 3 : 1
                    });
                }

                setLines(newLines);

                if (result.finished && onFinish) {
                    onFinish();
                }
            }
        }

        run();

        return () => { active = false; };
    }, [points, isRunning, onFinish]);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="np-text">NP (TSP Brute Force)</h3>
                <span className="glass-panel" style={{ padding: '0.2rem 0.5rem', fontSize: '0.8rem' }}>
                    Checks: {checked}
                </span>
            </div>

            <Canvas
                points={points}
                lines={lines}
                width={400}
                height={300}
            />
        </div>
    );
};

export default AlgoNP;
