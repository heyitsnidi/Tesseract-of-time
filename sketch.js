let angle = 0;
let particles = [];

function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);

    // create floating ambient particles
    for (let i = 0; i < 90; i++) {
        particles.push(new Particle());
    }
}

function draw() {
    background(0, 0, 0, 255);

    // subtle deep-space glow
    push();
    noStroke();
    fill(20, 50, 120, 40);
    sphere(width * 0.6);
    pop();

    // floating space dust
    for (let p of particles) {
        p.update();
        p.show();
    }

    rotateX(angle * 0.65);
    rotateY(angle * 0.45);

    drawTesseract();

    angle += 0.003;
}

// -------------------------------------
// TESSERACT DRAWING (FUTURISTIC EDGES)
// -------------------------------------
function drawTesseract() {
    let s = 180;
    let points = [
        createVector(-s, -s, -s),
        createVector(s, -s, -s),
        createVector(s, s, -s),
        createVector(-s, s, -s),
        createVector(-s, -s, s),
        createVector(s, -s, s),
        createVector(s, s, s),
        createVector(-s, s, s)
    ];

    // OUTER FRAME — glowing tesseract cube
    stroke(130, 160, 255, 200);
    strokeWeight(2.5);
    noFill();

    // cube edges
    connectEdges(points);

    // INNER CUBE — dimension shift
    push();
    scale(0.55);
    stroke(80, 120, 255, 180);
    strokeWeight(1.8);
    connectEdges(points);
    pop();

    // dimension lines linking cubes
    stroke(120, 180, 255, 140);
    strokeWeight(1.2);
    for (let i = 0; i < 8; i++) {
        let outer = points[i];
        push();
        let inner = p5.Vector.mult(outer, 0.55);
        line(outer.x, outer.y, outer.z, inner.x, inner.y, inner.z);
        pop();
    }
}

// draw cube edges
function connectEdges(pts) {
    let edges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    for (let e of edges) {
        line(
            pts[e[0]].x, pts[e[0]].y, pts[e[0]].z,
            pts[e[1]].x, pts[e[1]].y, pts[e[1]].z
        );
    }
}

// -------------------------------------
// AMBIENT SPACE PARTICLES
// -------------------------------------
class Particle {
    constructor() {
        this.pos = createVector(
            random(-width, width),
            random(-height, height),
            random(-800, 800)
        );
        this.speed = random(0.05, 0.2);
        this.size = random(1, 3);
        this.color = color(150, 180, 255, random(60, 150));
    }

    update() {
        this.pos.z += this.speed;

        if (this.pos.z > 800) {
            this.pos.z = -800;
            this.pos.x = random(-width, width);
            this.pos.y = random(-height, height);
        }
    }

    show() {
        push();
        translate(this.pos.x, this.pos.y, this.pos.z);
        noStroke();
        fill(this.color);
        sphere(this.size);
        pop();
    }
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}
