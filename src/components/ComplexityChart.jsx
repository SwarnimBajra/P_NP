import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const generateData = () => {
    const data = [];
    for (let n = 1; n <= 10; n++) {
        data.push({
            n,
            P: n * Math.log2(n), // n log n approx
            P2: n * n, // n^2
            NP: Math.pow(2, n), // 2^n
        });
    }
    return data;
};

const ComplexityChart = () => {
    const data = generateData();

    return (
        <div style={{ width: '100%', height: 300, marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Complexity Growth</h3>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="n" stroke="var(--text-muted)" />
                    <YAxis stroke="var(--text-muted)" />
                    <Tooltip
                        contentStyle={{ backgroundColor: 'var(--bg-dark)', borderColor: 'var(--glass-border)' }}
                        itemStyle={{ color: 'var(--text-main)' }}
                    />
                    <Line type="monotone" dataKey="P" stroke="var(--color-p)" strokeWidth={3} name="P (N log N)" dot={false} />
                    <Line type="monotone" dataKey="NP" stroke="var(--color-np)" strokeWidth={3} name="NP (2^N)" dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ComplexityChart;
