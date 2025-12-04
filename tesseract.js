class TesseractGenerator {
    constructor(canvas) {
        this.canvas = canvas;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, canvas.width / canvas.height, 0.1, 1000);
        this.camera.position.z = 5;

        this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        this.renderer.setSize(canvas.width, canvas.height);

        const geometry = new THREE.BoxGeometry(1, 1, 1, 20, 20, 20);
        const material = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            wireframe: true,
            transparent: true,
            opacity: 0.6
        });

        this.cube = new THREE.Mesh(geometry, material);
        this.scene.add(this.cube);

        this.particles = this.makeParticles();
        this.scene.add(this.particles);

        this.animate();
    }

    makeParticles() {
        const count = 300;
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 4;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            size: 0.02,
            transparent: true
        });

        return new THREE.Points(geometry, material);
    }

    applySignature(sig) {
        if (!sig) return;

        this.cube.rotation.x += sig.velocity * 0.0005;
        this.cube.rotation.y += sig.angle * 0.03;

        const scale = (sig.fingerSpread * 0.8) + 0.5;
        this.cube.scale.set(scale, scale, scale);

        const hue = (sig.velocity * 10) % 360;
        this.cube.material.color.setHSL(hue / 360, 0.8, 0.5);
        this.particles.material.color.setHSL(hue / 360, 1, 0.8);
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));
        this.renderer.render(this.scene, this.camera);
    }

    capture() {
        return this.canvas.toDataURL("image/png");
    }
}

window.TesseractGenerator = TesseractGenerator;
