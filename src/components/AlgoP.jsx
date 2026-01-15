import { useMemo } from 'react';
import Canvas from './Canvas';
import { calculateMST } from '../utils/algorithms';

const AlgoP = ({ points }) => {
    // P is fast, so we calculate instantly
    const edges = useMemo(() => {
        const mst = calculateMST(points);
        return mst.map(edge => ({
            p1: edge.source,
            p2: edge.target,
            color: 'var(--color-p)',
            width: 2
        }));
    }, [points]);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="p-text">Polynomial (MST)</h3>
                <span className="glass-panel" style={{ padding: '0.2rem 0.5rem', fontSize: '0.8rem' }}>
                    Steps: ~{points.length * Math.log(points.length).toFixed(0)}
                </span>
            </div>

            <Canvas
                points={points}
                lines={edges}
                width={400}
                height={300}
            />
        </div>
    );
};

export default AlgoP;
