
/* ==========================================
   AAQUIF.DEV
   DIGITAL PARTICLE ENGINE
   ========================================== */

(() => {

    "use strict";

    const TAU = Math.PI * 2;
    const GOLDEN_ANGLE = 2.399963229728653;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const mobile = window.matchMedia(
        "(max-width: 760px)"
    ).matches;

    let speaking = false;
    let speechEnergy = 0;
    let animationId = null;

    const scenes = [];

    /* 01 — Mathematical Utilities */

    function random(min, max) {
        return min + Math.random() * (max - min);
    }

    function lerp(a, b, amount) {
        return a + (b - a) * amount;
    }

    function gaussian(value, center, width) {
        return Math.exp(
            -Math.pow((value - center) / width, 2)
        );
    }

    /* 02 — Particle Universe */

    function createUniverse(count) {

        const particles = [];

        for (let i = 0; i < count; i++) {

            const y = 1 - 2 * (i + 0.5) / count;

            const angle = i * GOLDEN_ANGLE;

            const radius = Math.sqrt(1 - y * y);

            const depth = Math.pow(
                Math.random(),
                0.45
            );

            const scale = random(0.45, 1.05) * depth;

            particles.push({

                x: Math.cos(angle) * radius * scale,

                y: y * scale,

                z: Math.sin(angle) * radius * scale,

                size: random(0.25, 1.1),

                opacity: random(0.15, 0.9),

                phase: random(0, TAU),

                speed: random(0.5, 1.5)

            });
        }

        return particles;
    }

    /* 03 — Procedural Human Avatar */

    function createHuman(count) {

        const particles = [];

        const headCount = Math.floor(count * 0.82);

        for (let i = 0; i < headCount; i++) {

            let y = 1 - 2 * (i + 0.5) / headCount;

            const angle = i * GOLDEN_ANGLE;

            const radius = Math.sqrt(1 - y * y);

            let x = Math.cos(angle) * radius;

            let z = Math.sin(angle) * radius;

            // Overall head proportions

            x *= 0.73;
            z *= 0.77;

            // Jaw and chin

            if (y < -0.25) {

                x *= 1 + (y + 0.25) * 0.32;
            }

            // Facial features

            if (z > 0) {

                const eyes =

                    gaussian(
                        Math.abs(x),
                        0.28,
                        0.14
                    ) *

                    gaussian(y, 0.18, 0.09);

                const nose =

                    gaussian(x, 0, 0.11) *

                    gaussian(y, -0.04, 0.24);

                const mouth =

                    gaussian(x, 0, 0.26) *

                    gaussian(y, -0.43, 0.045);

                const cheeks =

                    gaussian(
                        Math.abs(x),
                        0.39,
                        0.16
                    ) *

                    gaussian(y, -0.12, 0.18);

                const brow =

                    gaussian(
                        Math.abs(x),
                        0.28,
                        0.18
                    ) *

                    gaussian(y, 0.31, 0.07);

                z -= eyes * 0.19;

                z += nose * 0.27;

                z -= mouth * 0.09;

                z += cheeks * 0.08;

                z += brow * 0.06;
            }

            particles.push({

                x,

                y: y + 0.25,

                z,

                size: random(0.3, 0.95),

                opacity: random(0.25, 0.95),

                phase: random(0, TAU),

                speed: random(0.6, 1.4),

                jaw: y < -0.35 && z > 0

            });
        }

        /* Neck and Shoulder Particles */

        for (let i = headCount; i < count; i++) {

            const progress = Math.random();

            const angle = random(0, TAU);

            const width = 0.22 + progress * 0.85;

            particles.push({

                x: Math.cos(angle) * width,

                y: -0.68 - progress * 0.65,

                z: Math.sin(angle) *
                   (0.23 + progress * 0.16),

                size: random(0.2, 0.85),

                opacity: random(0.1, 0.6) *
                         (1 - progress * 0.5),

                phase: random(0, TAU),

                speed: random(0.5, 1.2),

                jaw: false

            });
        }

        return particles;
    }

    /* 04 — Rendering Scene */

    class ParticleScene {

        constructor(canvas, type) {

            this.canvas = canvas;

            this.ctx = canvas.getContext("2d");

            if (!this.ctx) {
                return;
            }

            this.type = type;

            this.width = 0;

            this.height = 0;

            this.pixelRatio = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            this.mouseX = 0;

            this.mouseY = 0;

            this.smoothX = 0;

            this.smoothY = 0;

            this.rotation = 0;

            this.visible = true;

            this.energy = 0;

            this.particles = type === "human"

                ? createHuman(mobile ? 2600 : 5200)

                : createUniverse(mobile ? 1800 : 3600);

            this.resize();

            this.bindEvents();

            if ("ResizeObserver" in window) {

                this.resizeObserver = new ResizeObserver(
                    () => {
                        this.resize();
                        this.render(0, 0);
                    }
                );

                this.resizeObserver.observe(canvas);

            } else {

                window.addEventListener(
                    "resize",
                    () => this.resize()
                );
            }

            if ("IntersectionObserver" in window) {

                this.observer = new IntersectionObserver(
                    entries => {

                        this.visible =
                            entries[0].isIntersecting;
                    }
                );

                this.observer.observe(canvas);
            }
        }

        /* 05 — Responsive Canvas */

        resize() {

            const rect =
                this.canvas.getBoundingClientRect();

            if (!rect.width || !rect.height) {
                return;
            }

            this.width = rect.width;

            this.height = rect.height;

            this.canvas.width = Math.round(
                this.width * this.pixelRatio
            );

            this.canvas.height = Math.round(
                this.height * this.pixelRatio
            );

            this.ctx.setTransform(

                this.pixelRatio,
                0,
                0,
                this.pixelRatio,
                0,
                0

            );
        }

        /* 06 — Cursor Interaction */

        bindEvents() {

            this.canvas.addEventListener(
                "pointermove",
                event => {

                    const rect =
                        this.canvas.getBoundingClientRect();

                    this.mouseX =

                        ((event.clientX - rect.left) /
                        rect.width - 0.5) * 2;

                    this.mouseY =

                        ((event.clientY - rect.top) /
                        rect.height - 0.5) * 2;
                }
            );

            this.canvas.addEventListener(
                "pointerleave",
                () => {

                    this.mouseX = 0;

                    this.mouseY = 0;
                }
            );
        }

        /* 07 — Ambient Lighting */

        drawGlow(centerX, centerY, radius) {

            const gradient =
                this.ctx.createRadialGradient(

                    centerX,
                    centerY,
                    0,

                    centerX,
                    centerY,
                    radius

                );

            gradient.addColorStop(
                0,
                "rgba(205,220,255,0.075)"
            );

            gradient.addColorStop(
                0.4,
                "rgba(180,200,255,0.025)"
            );

            gradient.addColorStop(
                1,
                "rgba(180,200,255,0)"
            );

            this.ctx.fillStyle = gradient;

            this.ctx.fillRect(
                0,
                0,
                this.width,
                this.height
            );
        }

        /* 08 — Main Rendering Engine */

        render(time, delta) {

            if (!this.ctx ||
                !this.width ||
                !this.height ||
                !this.visible) {

                return;
            }

            const ctx = this.ctx;

            const isHuman = this.type === "human";

            const motion = !reducedMotion.matches;

            ctx.clearRect(
                0,
                0,
                this.width,
                this.height
            );

            this.smoothX = lerp(

                this.smoothX,
                motion ? this.mouseX : 0,
                0.06

            );

            this.smoothY = lerp(

                this.smoothY,
                motion ? this.mouseY : 0,
                0.06

            );

            this.energy = lerp(

                this.energy,

                isHuman && speaking && motion
                    ? speechEnergy
                    : 0,

                0.1

            );

            if (motion && !isHuman) {

                this.rotation += delta * 0.00012;
            }

            const yaw = isHuman

                ? Math.sin(time * 0.0004) *
                  (motion ? 0.12 : 0) +
                  this.smoothX * 0.35

                : this.rotation +
                  this.smoothX * 0.5;

            const pitch =
                this.smoothY * 0.22;

            const cosY = Math.cos(yaw);

            const sinY = Math.sin(yaw);

            const cosP = Math.cos(pitch);

            const sinP = Math.sin(pitch);

            const centerX = this.width / 2;

            const centerY = this.height / 2;

            const scale = isHuman

                ? Math.min(
                    this.width * 0.39,
                    this.height * 0.32
                  )

                : Math.min(
                    this.width * 0.44,
                    this.height * 0.44
                  );

            this.drawGlow(
                centerX,
                centerY,
                scale * 1.8
            );

            for (const particle of this.particles) {

                let x = particle.x;

                let y = particle.y;

                let z = particle.z;

                const wave = motion

                    ? Math.sin(
                        time * 0.001 *
                        particle.speed +
                        particle.phase
                      )

                    : 0;

                if (isHuman) {

                    const vibration =
                        this.energy * wave * 0.045;

                    x += vibration * 0.3;

                    z += vibration * 0.5;

                    if (particle.jaw) {

                        y -= this.energy * 0.055;

                        y += vibration;
                    }

                } else {

                    const pulse =
                        1 + wave * 0.035;

                    x *= pulse;

                    y *= pulse;

                    z *= pulse;
                }

                // Rotate around Y axis

                const rotatedX =
                    x * cosY + z * sinY;

                let rotatedZ =
                    z * cosY - x * sinY;

                // Rotate around X axis

                const rotatedY =
                    y * cosP - rotatedZ * sinP;

                rotatedZ =
                    y * sinP + rotatedZ * cosP;

                // Perspective projection

                const perspective =
                    4 / (4 - rotatedZ);

                const screenX =

                    centerX +
                    rotatedX * scale * perspective;

                const screenY =

                    centerY -
                    rotatedY * scale * perspective;

                const depthLight =

                    0.48 +
                    (rotatedZ + 1) * 0.25;

                const twinkle =

                    0.85 + wave * 0.15;

                const opacity = Math.min(

                    1,

                    Math.max(

                        0.035,

                        particle.opacity *
                        depthLight *
                        twinkle

                    )

                );

                const size = Math.max(

                    0.2,

                    particle.size *
                    perspective *
                    (1 + this.energy * 0.15)

                );

                ctx.fillStyle =

                    `rgba(225,235,255,${opacity})`;

                ctx.beginPath();

                ctx.arc(

                    screenX,
                    screenY,
                    size,
                    0,
                    TAU

                );

                ctx.fill();
            }
        }
    }

    /* 09 — Initialize Particle Scenes */

    function initialize() {

        const universeCanvas =
            document.getElementById("particleCanvas");

        const avatarCanvas =
            document.getElementById("avatarCanvas");

        if (universeCanvas) {

            scenes.push(

                new ParticleScene(
                    universeCanvas,
                    "universe"
                )

            );
        }

        if (avatarCanvas) {

            scenes.push(

                new ParticleScene(
                    avatarCanvas,
                    "human"
                )

            );
        }

        startAnimation();
    }

    /* 10 — Animation Loop */

    let lastTime = 0;

    function animate(time) {

        const delta = lastTime

            ? Math.min(time - lastTime, 40)

            : 16;

        lastTime = time;

        if (speaking) {

            speechEnergy =

                0.35 +

                Math.abs(
                    Math.sin(time * 0.009) *
                    Math.cos(time * 0.017)
                ) * 0.65;

        } else {

            speechEnergy *= 0.9;
        }

        scenes.forEach(scene => {

            scene.render(time, delta);
        });

        animationId = null;

        if (!reducedMotion.matches &&
            !document.hidden) {

            animationId =
                requestAnimationFrame(animate);
        }
    }

    function startAnimation() {

        if (animationId !== null ||
            document.hidden) {

            return;
        }

        lastTime = 0;

        animationId =
            requestAnimationFrame(animate);
    }

    /* 11 — Voice Integration Interface */

    window.ParticleEngine = {

        setSpeaking(value) {

            speaking = Boolean(value);

            const panel =
                document.querySelector(".avatar-panel");

            if (panel) {

                panel.classList.toggle(
                    "speaking",
                    speaking
                );
            }

            startAnimation();
        },

        refresh() {

            scenes.forEach(scene => {

                scene.resize();

                scene.visible = true;
            });

            startAnimation();
        }
    };

    /* 12 — Performance Optimization */

    document.addEventListener(

        "visibilitychange",

        () => {

            if (document.hidden) {

                if (animationId !== null) {

                    cancelAnimationFrame(animationId);
                }

                animationId = null;

            } else {

                startAnimation();
            }
        }
    );

    reducedMotion.addEventListener(

        "change",

        () => {

            startAnimation();
        }
    );

    /* 13 — Start Engine */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialize

        );

    } else {

        initialize();
    }

})();
