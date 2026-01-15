
// Generate random points in a canvas
export const generatePoints = (count, width, height, padding = 20) => {
    const points = [];
    for (let i = 0; i < count; i++) {
        points.push({
            id: i,
            x: padding + Math.random() * (width - 2 * padding),
            y: padding + Math.random() * (height - 2 * padding),
        });
    }
    return points;
};

// Distance between two points
export const dist = (p1, p2) => {
    return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
};

// P: Prim's Algorithm for MST (Polynomial Time)
// Returns list of edges {source, target}
export const calculateMST = (points) => {
    if (points.length === 0) return [];

    const unreached = new Set(points.map(p => p.id));
    const reached = new Set();
    const edges = [];

    // Start with first point
    reached.add(points[0].id);
    unreached.delete(points[0].id);

    while (unreached.size > 0) {
        let minDist = Infinity;
        let closestEdge = null;
        let nextNode = -1;

        // For every reached node, find closest unreached node
        reached.forEach(rId => {
            const p1 = points.find(p => p.id === rId);
            unreached.forEach(uId => {
                const p2 = points.find(p => p.id === uId);
                const d = dist(p1, p2);
                if (d < minDist) {
                    minDist = d;
                    closestEdge = { source: p1, target: p2 };
                    nextNode = uId;
                }
            });
        });

        if (closestEdge) {
            edges.push(closestEdge);
            reached.add(nextNode);
            unreached.delete(nextNode);
        }
    }

    return edges;
};

// NP: Permutations for TSP
// This is a generator to visualize the process
export async function* solveTSPGenerator(points) {
    const start = points[0];
    const others = points.slice(1);
    const n = others.length;

    let minDistance = Infinity;
    let bestPath = [];
    let updateCounter = 0;

    // Heap's algorithm for permutations (iterative to yield)
    // Simplified: Recursive with yield is easier to write, 
    // but for visualization of "trying" we can just pick random permutations 
    // or simple lexicographic to show "work". 
    // For small N (<10), recursion is fine.

    // Actually, let's just do a naive permutation generator

    const permute = async function* (arr, m = []) {
        if (arr.length === 0) {
            yield [start, ...m, start];
        } else {
            for (let i = 0; i < arr.length; i++) {
                const curr = arr.slice();
                const next = curr.splice(i, 1);
                yield* permute(curr.slice(), m.concat(next));
            }
        }
    };

    // This implementation is truly O(N!) so be careful with N > 8 or 9
    // We will guard this in UI

    // To avoid freezing UI, we only yield every X iterations or just yield all for small N
    // But to "Visualize" it fast, we can't yield EVERY path if N is 8 (40k paths).
    // We yield "best so far" or "current attempt" periodically.

    // Better Approach for Viz:
    // Randomly sample paths (Monte Carlo) or just show it working hard?
    // No, exact solution is required for true NP hard demo.

    // Let's implement a standard recursive search that yields

    let count = 0;

    function calculatePathDist(path) {
        let d = 0;
        for (let i = 0; i < path.length - 1; i++) {
            d += dist(path[i], path[i + 1]);
        }
        return d;
    }

    // Recursive Permutation
    const indices = others.map((_, i) => i); // [0, 1, 2...] refering to 'others' array

    // Generator for Heap's Algorithm (non-recursive stack based is best but hard to implement quickly)
    // Let's stick to a simple recursive one but yield

    async function* recurse(currentPath, remainingIndices) {
        if (remainingIndices.length === 0) {
            count++;
            // Complete circuit
            const path = [start, ...currentPath.map(i => others[i]), start];
            const d = calculatePathDist(path);

            if (d < minDistance) {
                minDistance = d;
                bestPath = path;
                // Yield new best found
                yield { path, isBest: true, checked: count, bestDist: minDistance };
            }

            // Yield "looking" animation every 1000 checks?
            if (count % 500 === 0) {
                yield { path, isBest: false, checked: count, bestDist: minDistance };
                // Small delay to allow react render
                await new Promise(r => setTimeout(r, 0));
            }

            return;
        }

        for (let i = 0; i < remainingIndices.length; i++) {
            const nextIndex = remainingIndices[i];
            const newRemaining = remainingIndices.filter((_, idx) => idx !== i);
            yield* recurse([...currentPath, nextIndex], newRemaining);
        }
    }

    yield* recurse([], indices);

    // Final yield
    yield { path: bestPath, isBest: true, checked: count, bestDist: minDistance, finished: true };
}
