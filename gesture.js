class GestureTracker {
    constructor() {
        this.lastPalm = null;
        this.lastTime = 0;
    }

    extractSignature(landmarks) {
        if (!landmarks) return null;

        const palm = landmarks[0];

        const now = performance.now();
        let velocity = 0;

        if (this.lastPalm) {
            const dx = palm.x - this.lastPalm.x;
            const dy = palm.y - this.lastPalm.y;
            velocity = Math.sqrt(dx * dx + dy * dy) / (now - this.lastTime) * 1000;
        }

        this.lastPalm = palm;
        this.lastTime = now;

        const fingerSpread =
            this.dist(landmarks[4], landmarks[8]) +
            this.dist(landmarks[8], landmarks[12]) +
            this.dist(landmarks[12], landmarks[16]);

        const angle = Math.atan2(landmarks[5].y - palm.y, landmarks[5].x - palm.x);

        return {
            palmX: palm.x,
            palmY: palm.y,
            velocity: velocity,
            fingerSpread: fingerSpread,
            angle: angle
        };
    }

    dist(a, b) {
        return Math.sqrt(
            (a.x - b.x) ** 2 +
            (a.y - b.y) ** 2 +
            (a.z - b.z) ** 2
        );
    }
}

window.GestureTracker = GestureTracker;
