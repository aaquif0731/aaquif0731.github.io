
/* ==========================================
   AAQUIF.DEV
   SYNTHETIC VOICE ENGINE
   ========================================== */

(() => {

    "use strict";

    /* 01 — Browser Compatibility */

    const supported =

        "speechSynthesis" in window &&

        "SpeechSynthesisUtterance" in window;

    const synth = supported

        ? window.speechSynthesis

        : null;

    let voices = [];

    let selectedVoice = null;

    let currentUtterance = null;

    let currentText = "";

    let speed = 1;

    let state = "idle";

    let session = 0;

    let controls = {};

    /* 02 — Voice Selection */

    function loadVoices() {

        if (!supported) return;

        voices = synth.getVoices();

        const preferredVoices = [

            "Google UK English Male",

            "Microsoft Ryan Online",

            "Microsoft Guy Online",

            "Daniel",

            "Alex",

            "Arthur",

            "Google US English"

        ];

        selectedVoice = null;

        for (const name of preferredVoices) {

            const match = voices.find(

                voice => voice.name
                    .toLowerCase()
                    .includes(name.toLowerCase())

            );

            if (match) {

                selectedVoice = match;

                break;
            }
        }

        if (!selectedVoice) {

            selectedVoice = voices.find(

                voice => voice.lang === "en-GB"

            ) || voices.find(

                voice => voice.lang === "en-US"

            ) || voices.find(

                voice => voice.lang
                    .toLowerCase()
                    .startsWith("en")

            ) || null;
        }
    }

    /* 03 — Avatar Integration */

    function updateAvatar(active) {

        if (window.ParticleEngine) {

            window.ParticleEngine.setSpeaking(
                active
            );
        }
    }

    /* 04 — Update Audio Interface */

    function updateInterface(message) {

        if (controls.status) {

            controls.status.textContent = message;
        }

        if (controls.listen) {

            controls.listen.disabled =

                !supported ||

                !currentText ||

                state === "speaking";

            controls.listen.textContent =

                state === "paused"

                    ? "▶ Resume"

                    : "▶ Listen";
        }

        if (controls.pause) {

            controls.pause.disabled =

                !supported ||

                state !== "speaking";
        }

        if (controls.stop) {

            controls.stop.disabled =

                !supported ||

                state === "idle";
        }

        updateAvatar(state === "speaking");
    }

    /* 05 — Clean Narration Text */

    function cleanText(text) {

        return String(text || "")

            .replace(/\s+/g, " ")

            .replace(/[↗→←]/g, "")

            .trim();
    }

    /* 06 — Stop Narration */

    function stop(message = "Audio is off") {

        session++;

        state = "idle";

        currentUtterance = null;

        if (supported) {

            synth.cancel();
        }

        updateInterface(message);
    }

    /* 07 — Set Professional Topic */

    function setText(text) {

        stop();

        currentText = cleanText(text);

        updateInterface(

            supported

                ? "Ready to listen"

                : "Voice unavailable. Read below."

        );
    }

    /* 08 — Start Narration */

    function speak(text = currentText) {

        if (!supported) {

            updateInterface(

                "Voice is unavailable on this browser."

            );

            return;
        }

        const narration = cleanText(text);

        if (!narration) return;

        stop();

        currentText = narration;

        loadVoices();

        const activeSession = session;

        const utterance =

            new SpeechSynthesisUtterance(
                narration
            );

        currentUtterance = utterance;

        if (selectedVoice) {

            utterance.voice = selectedVoice;
        }

        utterance.lang = selectedVoice

            ? selectedVoice.lang

            : "en-GB";

        utterance.rate = speed;

        utterance.pitch = 0.95;

        utterance.volume = 1;

        /* Narration Started */

        utterance.onstart = () => {

            if (activeSession !== session) return;

            state = "speaking";

            updateInterface(
                "Digital avatar is speaking"
            );
        };

        /* Narration Paused */

        utterance.onpause = () => {

            if (activeSession !== session) return;

            state = "paused";

            updateInterface("Narration paused");
        };

        /* Narration Resumed */

        utterance.onresume = () => {

            if (activeSession !== session) return;

            state = "speaking";

            updateInterface(
                "Digital avatar is speaking"
            );
        };

        /* Narration Completed */

        utterance.onend = () => {

            if (activeSession !== session) return;

            state = "idle";

            currentUtterance = null;

            updateInterface(

                "Narration complete · Replay anytime"

            );
        };

        /* Error Handling */

        utterance.onerror = event => {

            if (activeSession !== session) return;

            state = "idle";

            currentUtterance = null;

            if (

                event.error === "canceled" ||

                event.error === "interrupted"

            ) {

                updateInterface("Audio is off");

                return;
            }

            updateInterface(

                "Audio unavailable. You can still read."

            );
        };

        try {

            state = "speaking";

            updateInterface(
                "Preparing narration..."
            );

            synth.speak(utterance);

        } catch (error) {

            state = "idle";

            currentUtterance = null;

            updateInterface(
                "Unable to play narration."
            );

            console.warn(
                "Voice engine:",
                error
            );
        }
    }

    /* 09 — Pause Narration */

    function pause() {

        if (!supported ||

            state !== "speaking") {

            return;
        }

        synth.pause();

        state = "paused";

        updateInterface("Narration paused");
    }

    /* 10 — Resume Narration */

    function resume() {

        if (!supported ||

            state !== "paused") {

            return;
        }

        if (synth.paused) {

            synth.resume();

            state = "speaking";

            updateInterface(

                "Digital avatar is speaking"

            );

        } else {

            speak(currentText);
        }
    }

    /* 11 — Playback Speed */

    function setSpeed(value) {

        const parsed = Number(value);

        if (!Number.isFinite(parsed)) return;

        speed = Math.min(

            1.5,

            Math.max(0.8, parsed)

        );

        if (state !== "idle") {

            stop(

                "Speed updated. Press Listen to replay."

            );
        }
    }

    /* 12 — Initialize Controls */

    function initialize() {

        controls = {

            listen: document.getElementById(
                "listenButton"
            ),

            pause: document.getElementById(
                "pauseButton"
            ),

            stop: document.getElementById(
                "stopButton"
            ),

            speed: document.getElementById(
                "voiceSpeed"
            ),

            status: document.getElementById(
                "voiceStatus"
            )

        };

        const content = document.getElementById(
            "topicContent"
        );

        if (content) {

            currentText = cleanText(
                content.textContent
            );
        }

        if (supported) {

            loadVoices();

            if (synth.addEventListener) {

                synth.addEventListener(

                    "voiceschanged",

                    loadVoices

                );
            }
        }

        /* Listen / Resume Button */

        controls.listen?.addEventListener(

            "click",

            () => {

                if (state === "paused") {

                    resume();

                } else {

                    speak();
                }
            }
        );

        /* Pause Button */

        controls.pause?.addEventListener(

            "click",

            pause

        );

        /* Stop Button */

        controls.stop?.addEventListener(

            "click",

            () => stop()

        );

        /* Speed Selector */

        controls.speed?.addEventListener(

            "change",

            event => {

                setSpeed(event.target.value);
            }
        );

        /* Stop Audio When Leaving */

        window.addEventListener(

            "pagehide",

            () => stop()

        );

        /* Initial Silent State */

        updateInterface(

            supported

                ? "Audio is off"

                : "Voice unavailable. Reading mode active."

        );
    }

    /* 13 — Public Voice Interface */

    window.VoiceEngine = {

        speak,

        pause,

        resume,

        stop,

        setText,

        setSpeed,

        isSupported() {

            return supported;
        },

        getState() {

            return state;
        },

        getVoice() {

            return selectedVoice

                ? selectedVoice.name

                : "Browser default";
        }
    };

    /* 14 — Start Voice Engine */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialize

        );

    } else {

        initialize();
    }

})();
