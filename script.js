const video = document.getElementById("video");
const canvas = document.getElementById("output");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const gestureTracker = new GestureTracker();
const generator = new TesseractGenerator(canvas);
const gallery = new Gallery();

let lastCapture = 0;

function start() {
    const hands = new Hands({
        locateFile: f => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${f}`
    });

    hands.setOptions({
        maxNumHands: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.7
    });

    hands.onResults(res => {
        if (!res.multiHandLandmarks[0]) return;

        const sig = gestureTracker.extractSignature(res.multiHandLandmarks[0]);
        generator.applySignature(sig);

        // Auto-capture every 5 seconds if a hand is present
        if (performance.now() - lastCapture > 5000) {
            const img = generator.capture();
            gallery.add(img);
            lastCapture = performance.now();
        }
    });

    const cam = new Camera(video, {
        onFrame: async () => await hands.send({ image: video }),
        width: 640,
        height: 480
    });

    cam.start();
}

start();
