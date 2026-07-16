// Galactic Sound FX Engine synthesized natively with the HTML5 Web Audio API
// No assets to fetch, absolutely zero size, instantaneous loading & infinite sci-fi customizability!

let audioCtx = null;
let galacticSoundEnabled = false;

function initAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function toggleGalacticSound() {
    initAudioContext();
    galacticSoundEnabled = !galacticSoundEnabled;
    const soundIcon = document.getElementById('soundIcon');
    if (galacticSoundEnabled) {
        soundIcon.className = "fas fa-volume-up";
        playSound('ignite');
        // Let's also start a low humming sound of a lightsaber in the background!
        startAmbientHum();
    } else {
        soundIcon.className = "fas fa-volume-mute";
        stopAmbientHum();
    }
}

let ambientOsc = null;
let ambientGain = null;

function startAmbientHum() {
    if (!galacticSoundEnabled || ambientOsc) return;
    try {
        ambientOsc = audioCtx.createOscillator();
        ambientGain = audioCtx.createGain();

        // Low sci-fi engine hum
        ambientOsc.type = 'sawtooth';
        ambientOsc.frequency.setValueAtTime(55, audioCtx.currentTime); // Low A hum

        // Add low pass filter for that deep smooth star wars hover sound
        const lpFilter = audioCtx.createBiquadFilter();
        lpFilter.type = 'lowpass';
        lpFilter.frequency.setValueAtTime(150, audioCtx.currentTime);

        ambientGain.gain.setValueAtTime(0.005, audioCtx.currentTime);

        ambientOsc.connect(lpFilter);
        lpFilter.connect(ambientGain);
        ambientGain.connect(audioCtx.destination);

        ambientOsc.start();
    } catch (e) {
        console.error("Audio error: ", e);
    }
}

function stopAmbientHum() {
    if (ambientOsc) {
        try {
            ambientOsc.stop();
            ambientOsc.disconnect();
        } catch(e){}
        ambientOsc = null;
    }
}

function playSound(type) {
    if (!galacticSoundEnabled) return;
    initAudioContext();
    const now = audioCtx.currentTime;

    try {
        if (type === 'click') {
            // Sci-fi high tech click
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1500, now);
            osc.frequency.exponentialRampToValueAtTime(150, now + 0.1);

            gain.gain.setValueAtTime(0.03, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(now + 0.12);
        }
        else if (type === 'hover') {
            // Lightsaber hum sweep
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(80, now);
            osc.frequency.exponentialRampToValueAtTime(120, now + 0.15);

            gain.gain.setValueAtTime(0.015, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(now + 0.16);
        }
        else if (type === 'ignite') {
            // Lightsaber ignition sound! PSSSHHHH-WOOOMM
            const osc1 = audioCtx.createOscillator();
            const osc2 = audioCtx.createOscillator();
            const gain1 = audioCtx.createGain();
            const gain2 = audioCtx.createGain();

            // High ignition sizzle
            osc1.type = 'sawtooth';
            osc1.frequency.setValueAtTime(220, now);
            osc1.frequency.exponentialRampToValueAtTime(880, now + 0.1);
            osc1.frequency.exponentialRampToValueAtTime(110, now + 0.4);
            gain1.gain.setValueAtTime(0.03, now);
            gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

            // Deep hum swoop
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(50, now);
            osc2.frequency.exponentialRampToValueAtTime(150, now + 0.15);
            osc2.frequency.exponentialRampToValueAtTime(65, now + 0.5);
            gain2.gain.setValueAtTime(0.05, now);
            gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

            osc1.connect(gain1);
            gain1.connect(audioCtx.destination);
            osc2.connect(gain2);
            gain2.connect(audioCtx.destination);

            osc1.start();
            osc2.start();
            osc1.stop(now + 0.5);
            osc2.stop(now + 0.6);
        }
        else if (type === 'success') {
            // Majestic R2-D2 happy chirp sequence!
            const notes = [600, 900, 1200, 800, 1500];
            const durations = [0.08, 0.08, 0.08, 0.08, 0.15];
            let accumulatedTime = 0;

            notes.forEach((freq, idx) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + accumulatedTime);

                gain.gain.setValueAtTime(0.02, now + accumulatedTime);
                gain.gain.exponentialRampToValueAtTime(0.001, now + accumulatedTime + durations[idx]);

                osc.connect(gain);
                gain.connect(audioCtx.destination);

                osc.start(now + accumulatedTime);
                osc.stop(now + accumulatedTime + durations[idx]);
                accumulatedTime += durations[idx] - 0.02;
            });
        }
    } catch (e) {
        console.error("Failed to synthesize Web Audio: ", e);
    }
}
