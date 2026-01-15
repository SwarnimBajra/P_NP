import { motion } from 'framer-motion';

const Canvas = ({ points, lines, width = 400, height = 300, className }) => {
    return (
        <div className={`glass-panel ${className}`} style={{ width: '100%', height: '100%', minHeight: height, position: 'relative', overflow: 'hidden' }}>
            <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
                {/* Draw edges */}
                {lines.map((line, idx) => (
                    <motion.line
                        key={`line-${idx}`}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        x1={line.p1.x}
                        y1={line.p1.y}
                        x2={line.p2.x}
                        y2={line.p2.y}
                        stroke={line.color || 'white'}
                        strokeWidth={line.width || 2}
                        strokeLinecap="round"
                    />
                ))}

                {/* Draw points */}
                {points.map((p) => (
                    <motion.circle
                        key={p.id}
                        cx={p.x}
                        cy={p.y}
                        r={5} // radius
                        fill="white"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                    />
                ))}
            </svg>
        </div>
    );
};

export default Canvas;
