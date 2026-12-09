(function() {
    'use strict';

    const config = window.CELOE_THEME_CONFIG;
    if (!config) {
        console.error('[CeLOE Overhaul] window.CELOE_THEME_CONFIG tidak ditemukan. Pastikan src/config.js dimuat lebih dulu.');
        return;
    }

    const originalTabTitle = document.title || 'Dashboard';

    const sharedState = {
        closestDeadline: null,
        urgentQuoteApplied: false,
        targetElement: null,
        cursorTrailEnabled: true,
        firefliesEnabled: true,
        uiSfxEnabled: true,
        applyMoodFn: null,
        toggleRadioFn: null,
        toggleDiveFn: null,
        resetDiveFn: null,
        addNoteFn: null,
        exportVaultFn: null,
        importVaultFn: null,
        toggleModeFn: null,
        toggleZenFn: null,
        toggleSfxFn: null
    };

    /* ===========================
       APPLY CONFIG TO CSS CUSTOM PROPERTIES
       =========================== */
    function applyConfigVariables() {
        const root = document.documentElement.style;
        root.setProperty('--rose-primary', config.primary);
        root.setProperty('--rose-dark', config.primaryDark);
        root.setProperty('--rose-light', config.primaryLight);
        root.setProperty('--ivory', config.ivory);
        root.setProperty('--dossier-accent', config.primary);
        root.setProperty('--wallpaper-silk', `url('${config.wallpaperSilk}')`);
        root.setProperty('--wallpaper-velvet', `url('${config.wallpaperVelvet}')`);
        root.setProperty('--silk-pos', config.silkPos || 'center 30%');
        root.setProperty('--silk-zoom', String(config.silkZoom || 1.0));
        root.setProperty('--velvet-pos', config.velvetPos || 'center 30%');
        root.setProperty('--velvet-zoom', String(config.velvetZoom || 1.0));
        root.setProperty('--logo-height', config.customLogoHeight || '38px');
        if (config.charCard && config.charCard.portraitPos) {
            root.setProperty('--portrait-pos', config.charCard.portraitPos);
        }
        if (config.a11yButton && config.a11yButton.filterCss) {
            root.setProperty('--a11y-filter', config.a11yButton.filterCss);
        }
    }

    /* ===========================
       SUBTLE ZZZ TERMINAL UI SFX ENGINE
       =========================== */
    const sfxEngine = (function() {
        let ctx = null;

        function getCtx() {
            if (!sharedState.uiSfxEnabled) return null;
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return null;
            if (!ctx) ctx = new AudioContextClass();
            if (ctx.state === 'suspended') ctx.resume();
            return ctx;
        }

        return {
            click: function() {
                const c = getCtx();
                if (!c) return;
                const now = c.currentTime;
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(980, now);
                osc.frequency.exponentialRampToValueAtTime(1420, now + 0.032);
                gain.gain.setValueAtTime(0.035, now);
                gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.035);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(now);
                osc.stop(now + 0.038);
            },
            whoosh: function() {
                const c = getCtx();
                if (!c) return;
                const now = c.currentTime;
                const osc = c.createOscillator();
                const gain = c.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(240, now);
                osc.frequency.exponentialRampToValueAtTime(620, now + 0.13);
                gain.gain.setValueAtTime(0.001, now);
                gain.gain.linearRampToValueAtTime(0.045, now + 0.04);
                gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.14);
                osc.connect(gain);
                gain.connect(c.destination);
                osc.start(now);
                osc.stop(now + 0.15);
            },
            chime: function() {
                const c = getCtx();
                if (!c) return;
                const now = c.currentTime;
                const notes = [523.25, 659.25, 783.99, 1046.5];
                notes.forEach(function(freq, i) {
                    const osc = c.createOscillator();
                    const gain = c.createGain();
                    osc.type = 'sine';
                    osc.frequency.value = freq;
                    const t = now + i * 0.055;
                    gain.gain.setValueAtTime(0.001, t);
                    gain.gain.linearRampToValueAtTime(0.045, t + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.45);
                    osc.connect(gain);
                    gain.connect(c.destination);
                    osc.start(t);
                    osc.stop(t + 0.48);
                });
            }
        };
    })();

    function loadFxPrefs() {
        const savedCursor = localStorage.getItem('celoe_cursor_trail_v13');
        sharedState.cursorTrailEnabled = savedCursor !== null ? savedCursor === '1' : Boolean(config.ambientFx?.cursorTrailDefault);

        const savedFireflies = localStorage.getItem('celoe_fireflies_v13');
        sharedState.firefliesEnabled = savedFireflies !== null ? savedFireflies === '1' : Boolean(config.ambientFx?.firefliesDefault);

        const savedSfx = localStorage.getItem('celoe_ui_sfx_v15');
        sharedState.uiSfxEnabled = savedSfx !== null ? savedSfx === '1' : Boolean(config.ambientFx?.uiSfxDefault);

        document.body.classList.toggle('celoe-no-cursor-trail', !sharedState.cursorTrailEnabled);
        document.body.classList.toggle('celoe-no-fireflies', !sharedState.firefliesEnabled);
    }

    function applyCustomBrand() {
        if (config.customLogoUrl) {
            document.querySelectorAll('.navbar-brand img, .navbar .logo img, a.navbar-brand img').forEach(function(img) {
                if (img.src !== config.customLogoUrl) {
                    img.src = config.customLogoUrl;
                    img.removeAttribute('srcset');
                    img.classList.add('celoe-custom-logo');
                }
            });
        }
        if (config.customLogoHref) {
            document.querySelectorAll('a.navbar-brand, .navbar .logo a').forEach(function(link) {
                link.href = config.customLogoHref;
            });
        }
    }

    function initWallpaperLayers() {
        if (document.getElementById('celoe-wallpaper-stage')) return;

        const stage = document.createElement('div');
        stage.id = 'celoe-wallpaper-stage';

        const silkLayer = document.createElement('div');
        silkLayer.id = 'celoe-bg-silk';
        silkLayer.className = 'celoe-bg-layer';

        const velvetLayer = document.createElement('div');
        velvetLayer.id = 'celoe-bg-velvet';
        velvetLayer.className = 'celoe-bg-layer';

        stage.appendChild(silkLayer);
        stage.appendChild(velvetLayer);
        document.body.insertBefore(stage, document.body.firstChild);

        const depth = config.parallaxDepth || 14;
        let rafPending = false;
        let targetPx = 0;
        let targetPy = 0;

        window.addEventListener('mousemove', function(e) {
            const nx = (e.clientX / window.innerWidth) - 0.5;
            const ny = (e.clientY / window.innerHeight) - 0.5;
            targetPx = (-nx * depth).toFixed(2);
            targetPy = (-ny * depth).toFixed(2);

            if (!rafPending) {
                rafPending = true;
                requestAnimationFrame(function() {
                    document.documentElement.style.setProperty('--bg-px', targetPx + 'px');
                    document.documentElement.style.setProperty('--bg-py', targetPy + 'px');
                    rafPending = false;
                });
            }
        }, { passive: true });
    }

    /* ===========================
       AMBIENT GLASS FIREFLIES & CURSOR RING
       =========================== */
    function initAmbientFireflies() {
        if (document.getElementById('celoe-firefly-canvas')) return;

        const canvas = document.createElement('canvas');
        canvas.id = 'celoe-firefly-canvas';
        document.body.insertBefore(canvas, document.body.firstChild);

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', function() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const count = config.ambientFx?.fireflyCount || 24;
        const particles = Array.from({ length: count }, function(_, i) {
            return {
                x: Math.random() * width,
                y: Math.random() * height,
                r: 1.4 + Math.random() * 2.6,
                vx: (Math.random() - 0.5) * 0.35,
                vy: -0.15 - Math.random() * 0.32,
                phase: Math.random() * Math.PI * 2,
                isRose: i % 2 === 0
            };
        });

        function drawFrame() {
            ctx.clearRect(0, 0, width, height);
            if (sharedState.firefliesEnabled && !document.hidden) {
                for (let i = 0; i < particles.length; i++) {
                    const p = particles[i];
                    p.x += p.vx + Math.sin(p.phase) * 0.14;
                    p.y += p.vy;
                    p.phase += 0.02;

                    if (p.y < -10) { p.y = height + 10; p.x = Math.random() * width; }
                    if (p.x < -10) p.x = width + 10;
                    if (p.x > width + 10) p.x = -10;

                    const alpha = 0.25 + ((Math.sin(p.phase * 1.4) + 1) * 0.3);
                    const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.5);
                    if (p.isRose) {
                        grad.addColorStop(0, `rgba(255, 133, 169, ${alpha.toFixed(2)})`);
                        grad.addColorStop(1, 'rgba(207, 79, 118, 0)');
                    } else {
                        grad.addColorStop(0, `rgba(255, 253, 247, ${alpha.toFixed(2)})`);
                        grad.addColorStop(1, 'rgba(255, 217, 229, 0)');
                    }

                    ctx.fillStyle = grad;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            requestAnimationFrame(drawFrame);
        }
        requestAnimationFrame(drawFrame);
    }

    function initCursorTrailRing() {
        if (document.getElementById('celoe-cursor-ring')) return;

        const ring = document.createElement('div');
        ring.id = 'celoe-cursor-ring';

        const dot = document.createElement('div');
        dot.id = 'celoe-cursor-dot';

        document.body.appendChild(ring);
        document.body.appendChild(dot);

        let mouseX = -100, mouseY = -100, ringX = -100, ringY = -100;

        window.addEventListener('mousemove', function(e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (sharedState.cursorTrailEnabled) {
                dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
            }
        }, { passive: true });

        document.addEventListener('mouseover', function(e) {
            if (!sharedState.cursorTrailEnabled) return;
            const interactive = e.target.closest('a, button, input, textarea, [role="button"], .dashboard-card, .celoe-cmd-item');
            ring.classList.toggle('hovering', Boolean(interactive));
        }, { passive: true });

        function animateCursor() {
            if (sharedState.cursorTrailEnabled) {
                ringX += (mouseX - ringX) * 0.22;
                ringY += (mouseY - ringY) * 0.22;
                ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
            }
            requestAnimationFrame(animateCursor);
        }
        requestAnimationFrame(animateCursor);
    }

    /* ===========================
       HOLLOW DIVE POMODORO TIMER & STREAK
       =========================== */
    function getTodayKey() {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function getDiveStreak() {
        try {
            const raw = localStorage.getItem('celoe_hollow_dive_streak_v15');
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.date === getTodayKey()) return parsed.count || 0;
            }
        } catch (e) {}
        return 0;
    }

    function incrementDiveStreak() {
        const nextCount = getDiveStreak() + 1;
        try {
            localStorage.setItem('celoe_hollow_dive_streak_v15', JSON.stringify({ date: getTodayKey(), count: nextCount }));
        } catch (e) {}
        return nextCount;
    }

    function createHollowDiveWidget() {
        const presets = config.hollowDive?.presets || [{ id: '25-5', label: '25/5m', focusMin: 25, breakMin: 5 }];
        let presetIdx = 0;
        let phase = 'focus';
        let remainingSec = presets[0].focusMin * 60;
        let running = false;
        let intervalId = null;

        const box = document.createElement('div');
        box.id = 'celoe-hollow-dive';
        box.title = 'Hollow Dive Pomodoro • Fokus & Streak Harian';

        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'celoe-mini-circle-btn';
        playBtn.textContent = '▶';

        const phaseLabel = document.createElement('span');
        phaseLabel.style.cssText = 'font-size: 0.72rem; color: #ffd9e5;';
        phaseLabel.textContent = '🤿 Dive';

        const timerText = document.createElement('span');
        timerText.id = 'celoe-dive-timer-text';

        const modeBtn = document.createElement('button');
        modeBtn.type = 'button';
        modeBtn.className = 'celoe-mini-ghost-btn';
        modeBtn.textContent = presets[0].label;

        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'celoe-mini-ghost-btn';
        resetBtn.textContent = '↺';

        const streakBadge = document.createElement('span');
        streakBadge.id = 'celoe-dive-streak-badge';
        streakBadge.textContent = '🔥 ' + getDiveStreak();

        function formatMmSs(sec) {
            const m = Math.floor(sec / 60);
            const s = sec % 60;
            return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        }

        function syncDisplay() {
            timerText.textContent = formatMmSs(remainingSec);
            phaseLabel.textContent = phase === 'focus' ? '🤿 Dive' : '🍵 Rest';
            box.classList.toggle('diving', running && phase === 'focus');
            box.classList.toggle('on-break', running && phase === 'break');
            streakBadge.textContent = '🔥 ' + getDiveStreak();
        }

        function pauseTimer() {
            running = false;
            if (intervalId) { clearInterval(intervalId); intervalId = null; }
            playBtn.textContent = '▶';
            syncDisplay();
        }

        function handlePhaseComplete() {
            pauseTimer();
            sfxEngine.chime();
            spawnRosePetals(18);
            if (phase === 'focus') {
                streakBadge.textContent = '🔥 ' + incrementDiveStreak();
                phase = 'break';
                remainingSec = presets[presetIdx].breakMin * 60;
                const quoteEl = document.getElementById('celoe-char-quote');
                if (quoteEl && config.hollowDive?.completeQuotes) {
                    const pool = config.hollowDive.completeQuotes;
                    quoteEl.textContent = pool[Math.floor(Math.random() * pool.length)];
                }
            } else {
                phase = 'focus';
                remainingSec = presets[presetIdx].focusMin * 60;
            }
            syncDisplay();
        }

        function toggleDive() {
            sfxEngine.click();
            if (running) {
                pauseTimer();
            } else {
                running = true;
                playBtn.textContent = '⏸';
                syncDisplay();
                intervalId = setInterval(function() {
                    if (remainingSec > 0) {
                        remainingSec--;
                        syncDisplay();
                    } else {
                        handlePhaseComplete();
                    }
                }, 1000);
            }
        }

        function resetDive() {
            sfxEngine.click();
            pauseTimer();
            phase = 'focus';
            remainingSec = presets[presetIdx].focusMin * 60;
            syncDisplay();
        }

        sharedState.toggleDiveFn = toggleDive;
        sharedState.resetDiveFn = resetDive;
        sharedState.syncDiveStreakFn = syncDisplay;

        playBtn.addEventListener('click', toggleDive);
        resetBtn.addEventListener('click', resetDive);
        modeBtn.addEventListener('click', function() {
            sfxEngine.click();
            pauseTimer();
            presetIdx = (presetIdx + 1) % presets.length;
            modeBtn.textContent = presets[presetIdx].label;
            phase = 'focus';
            remainingSec = presets[presetIdx].focusMin * 60;
            syncDisplay();
        });

        syncDisplay();
        box.append(playBtn, phaseLabel, timerText, modeBtn, resetBtn, streakBadge);
        return box;
    }

    /* ===========================
       HOLLOW RADIO (WEB AUDIO API SYNTH)
       =========================== */
    function createHollowRadioPlayer() {
        let audioCtx = null;
        let isPlaying = false;
        let masterGain = null;
        let activeNodes = [];
        let loopTimer = null;
        let presetIdx = 0;

        const presets = [
            { id: 'pad', name: '🌸 Warm Rose Pad' },
            { id: 'rain', name: '🌧️ Rain & Glass' },
            { id: 'lofi', name: '🎧 Lo-Fi Pulse' }
        ];

        function stopAudio() {
            isPlaying = false;
            if (loopTimer) { clearInterval(loopTimer); loopTimer = null; }
            activeNodes.forEach(function(node) {
                try {
                    if (node.stop) node.stop();
                    if (node.disconnect) node.disconnect();
                } catch (e) {}
            });
            activeNodes = [];
        }

        function startPreset(presetId, volume) {
            stopAudio();
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;

            if (!audioCtx) audioCtx = new AudioContextClass();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            masterGain = audioCtx.createGain();
            masterGain.gain.value = volume;
            masterGain.connect(audioCtx.destination);
            activeNodes.push(masterGain);
            isPlaying = true;

            if (presetId === 'pad') {
                [220, 261.63, 329.63, 392.0].forEach(function(f, idx) {
                    const osc = audioCtx.createOscillator();
                    const filter = audioCtx.createBiquadFilter();
                    const gain = audioCtx.createGain();

                    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
                    osc.frequency.value = f;
                    osc.detune.value = (idx - 1.5) * 6;
                    filter.type = 'lowpass';
                    filter.frequency.value = 520;
                    gain.gain.value = 0.08;

                    osc.connect(filter);
                    filter.connect(gain);
                    gain.connect(masterGain);
                    osc.start();
                    activeNodes.push(osc, filter, gain);
                });
            } else if (presetId === 'rain') {
                const bufferSize = audioCtx.sampleRate * 2;
                const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
                const data = buffer.getChannelData(0);
                for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

                const noise = audioCtx.createBufferSource();
                noise.buffer = buffer;
                noise.loop = true;

                const filter = audioCtx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.value = 780;
                filter.Q.value = 0.7;

                const gain = audioCtx.createGain();
                gain.gain.value = 0.22;

                noise.connect(filter);
                filter.connect(gain);
                gain.connect(masterGain);
                noise.start();
                activeNodes.push(noise, filter, gain);
            } else if (presetId === 'lofi') {
                const chords = [
                    [261.63, 329.63, 392.0, 493.88],
                    [220.0, 261.63, 329.63, 392.0],
                    [174.61, 220.0, 261.63, 349.23],
                    [196.0, 246.94, 293.66, 392.0]
                ];
                let step = 0;
                function triggerChord() {
                    if (!isPlaying || !audioCtx) return;
                    const now = audioCtx.currentTime;
                    chords[step % chords.length].forEach(function(freq) {
                        const osc = audioCtx.createOscillator();
                        const filter = audioCtx.createBiquadFilter();
                        const env = audioCtx.createGain();

                        osc.type = 'triangle';
                        osc.frequency.value = freq;
                        filter.type = 'lowpass';
                        filter.frequency.value = 640;

                        env.gain.setValueAtTime(0.001, now);
                        env.gain.linearRampToValueAtTime(0.065, now + 0.35);
                        env.gain.exponentialRampToValueAtTime(0.001, now + 2.3);

                        osc.connect(filter);
                        filter.connect(env);
                        env.connect(masterGain);
                        osc.start(now);
                        osc.stop(now + 2.4);
                    });
                    step++;
                }
                triggerChord();
                loopTimer = setInterval(triggerChord, 2500);
            }
        }

        const radioBox = document.createElement('div');
        radioBox.id = 'celoe-hollow-radio';
        radioBox.title = 'Hollow Radio • Offline Ambient Synth';

        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'celoe-mini-circle-btn';
        playBtn.textContent = '▶';

        const bars = document.createElement('div');
        bars.className = 'celoe-radio-bars';
        bars.innerHTML = '<span></span><span></span><span></span>';

        const presetBtn = document.createElement('button');
        presetBtn.type = 'button';
        presetBtn.className = 'celoe-mini-ghost-btn';
        presetBtn.textContent = presets[0].name;

        const volSlider = document.createElement('input');
        volSlider.type = 'range';
        volSlider.id = 'celoe-radio-vol';
        volSlider.min = '0';
        volSlider.max = '0.8';
        volSlider.step = '0.02';
        volSlider.value = String(config.hollowRadio?.defaultVolume || 0.25);

        function togglePlay() {
            sfxEngine.click();
            if (isPlaying) {
                stopAudio();
                playBtn.textContent = '▶';
                radioBox.classList.remove('playing');
            } else {
                startPreset(presets[presetIdx].id, parseFloat(volSlider.value));
                playBtn.textContent = '⏸';
                radioBox.classList.add('playing');
            }
        }

        sharedState.toggleRadioFn = togglePlay;
        playBtn.addEventListener('click', togglePlay);
        presetBtn.addEventListener('click', function() {
            sfxEngine.click();
            presetIdx = (presetIdx + 1) % presets.length;
            presetBtn.textContent = presets[presetIdx].name;
            if (isPlaying) startPreset(presets[presetIdx].id, parseFloat(volSlider.value));
        });
        volSlider.addEventListener('input', function() {
            if (masterGain && audioCtx) masterGain.gain.setValueAtTime(parseFloat(volSlider.value), audioCtx.currentTime);
        });

        radioBox.append(playBtn, bars, presetBtn, volSlider);
        return radioBox;
    }

    /* ===========================
       COURSE CARD HOVER OVERLAY & TIMELINE SCANNER
       =========================== */
    function enhanceCourseCards() {
        document.querySelectorAll('.dashboard-card').forEach(function(card) {
            const imgContainer = card.querySelector('.dashboard-card-img') || card.querySelector('.card-img-top');
            if (!imgContainer || imgContainer.querySelector('.celoe-course-hover-overlay')) return;

            const cardText = card.textContent || '';
            const pctMatch = cardText.match(/(\d+)\s*%\s*Course Completed/i) || cardText.match(/(\d+)\s*%/);
            const pct = pctMatch ? Math.min(100, Math.max(0, parseInt(pctMatch[1], 10))) : 0;

            const courseLink = card.querySelector('a.coursename') || card.querySelector('a[href*="course/view.php"]');
            const href = courseLink ? courseLink.href : '#';

            const radius = 22;
            const circumference = 2 * Math.PI * radius;
            const offset = circumference - (pct / 100) * circumference;

            const overlay = document.createElement('div');
            overlay.className = 'celoe-course-hover-overlay';
            overlay.innerHTML =
                `<div class="celoe-ring-wrap">
                    <svg width="56" height="56" viewBox="0 0 56 56">
                        <circle cx="28" cy="28" r="${radius}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="5"></circle>
                        <circle cx="28" cy="28" r="${radius}" fill="none" stroke="#ff85a9" stroke-width="5" stroke-linecap="round" stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
                    </svg>
                    <span class="celoe-ring-pct">${pct}%</span>
                </div>
                <span class="celoe-overlay-tag">${pct >= 100 ? '✦ Completed' : (pct > 0 ? '⚡ In Progress' : '🌱 Not Started')}</span>`;

            if (href && href !== '#') {
                overlay.style.cursor = 'pointer';
                overlay.addEventListener('click', function() {
                    sfxEngine.click();
                    window.location.href = href;
                });
            }
            imgContainer.appendChild(overlay);
        });
    }

    const MONTH_MAP = {
        january: 0, februari: 1, february: 1, march: 2, maret: 2, april: 3,
        may: 4, mei: 4, june: 5, juni: 5, july: 6, juli: 6, august: 7, agustus: 7,
        september: 8, october: 9, oktober: 9, november: 10, december: 11, desember: 11
    };

    function parseDateText(text) {
        if (!text) return null;
        const clean = text.replace(/\s+/g, ' ').trim();
        const now = new Date();
        if (/\b(today|hari ini)\b/i.test(clean)) return new Date(now.getFullYear(), now.getMonth(), now.getDate());
        if (/\b(tomorrow|besok)\b/i.test(clean)) return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

        const match = clean.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
        if (match && Object.prototype.hasOwnProperty.call(MONTH_MAP, match[2].toLowerCase())) {
            return new Date(parseInt(match[3], 10), MONTH_MAP[match[2].toLowerCase()], parseInt(match[1], 10));
        }
        return null;
    }

    function extractEventTitle(item, itemText) {
        const links = item.querySelectorAll('a');
        for (let i = 0; i < links.length; i++) {
            const t = links[i].textContent.replace(/\s+/g, ' ').trim();
            if (t && !links[i].classList.contains('btn') && !/^(add submission|attempt quiz|view|submit|edit submission)/i.test(t)) return t;
        }
        const lines = itemText.split('\n').map(s => s.trim()).filter(s => s && !/^\d{1,2}:\d{2}$/.test(s) && !/^(add submission|attempt quiz)/i.test(s));
        return lines[0] || 'Upcoming Activity';
    }

    function scanTimelineDeadlines() {
        const timelineContainer = document.querySelector('.block_timeline [data-region="event-list-content"]') || document.querySelector('.block_timeline');
        if (!timelineContainer) return null;

        const now = Date.now();
        const events = [];
        const seenItems = new Set();

        timelineContainer.querySelectorAll('[data-region="event-list-group-date"], h5, .h5, h4, .h4, strong, div').forEach(function(headerEl) {
            if (headerEl.children.length > 2) return;
            const tsAttr = headerEl.getAttribute('data-timestamp');
            const baseDate = (tsAttr && !isNaN(parseInt(tsAttr, 10)))
                ? new Date(parseInt(tsAttr, 10) * 1000)
                : (headerEl.textContent.trim().length <= 45 ? parseDateText(headerEl.textContent.trim()) : null);

            if (!baseDate) return;

            let items = [];
            let probe = headerEl;
            while (probe && probe !== timelineContainer) {
                let nextSib = probe.nextElementSibling;
                while (nextSib) {
                    if (nextSib.matches?.('.edw-timeline-event-list-item, .list-group-item, [data-region="event-list-item"]')) {
                        items.push(nextSib);
                    } else if (nextSib.querySelectorAll) {
                        const found = nextSib.querySelectorAll('.edw-timeline-event-list-item, .list-group-item, [data-region="event-list-item"]');
                        if (found.length > 0) { found.forEach(el => items.push(el)); break; }
                    }
                    if (nextSib.textContent && parseDateText(nextSib.textContent.trim().slice(0, 40))) break;
                    nextSib = nextSib.nextElementSibling;
                }
                if (items.length > 0) break;
                probe = probe.parentElement;
            }

            items.forEach(function(item) {
                if (seenItems.has(item)) return;
                seenItems.add(item);

                const itemText = item.textContent || '';
                const timeMatch = itemText.match(/\b(\d{1,2}):(\d{2})\b/);
                const dueTime = new Date(
                    baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(),
                    timeMatch ? parseInt(timeMatch[1], 10) : 23,
                    timeMatch ? parseInt(timeMatch[2], 10) : 59, 0
                ).getTime();

                if (dueTime > now) {
                    let title = extractEventTitle(item, itemText);
                    if (title.length > 44) title = title.slice(0, 42) + '…';
                    events.push({ title, dueTime, element: item });
                }
            });
        });

        events.sort((a, b) => a.dueTime - b.dueTime);
        return events[0] || null;
    }

    function formatCountdown(msDiff) {
        if (msDiff <= 0) return 'Due Now!';
        const totalSec = Math.floor(msDiff / 1000);
        const days = Math.floor(totalSec / 86400);
        const hours = Math.floor((totalSec % 86400) / 3600);
        const mins = Math.floor((totalSec % 3600) / 60);
        const secs = totalSec % 60;
        return days > 0
            ? `${days}h ${hours}j ${String(mins).padStart(2, '0')}m`
            : `${String(hours).padStart(2, '0')}j ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}d`;
    }

    function escapeHtml(str) {
        return String(str).replace(/&/g, '&').replace(/</g, '<').replace(/>/g, '>').replace(/"/g, '"');
    }

    function updateDeadlineUI() {
        if (!config.hollowAlert?.enabled) return;
        const pill = document.getElementById('celoe-deadline-pill');
        if (!pill) return;

        const nextEv = scanTimelineDeadlines();
        sharedState.closestDeadline = nextEv;

        if (!nextEv) {
            pill.classList.remove('hollow-threat');
            pill.innerHTML = '<span>✨ Timeline Clear • Tidak ada deadline mendesak</span>';
            sharedState.targetElement = null;
            if (document.title !== originalTabTitle) document.title = originalTabTitle;
            return;
        }

        sharedState.targetElement = nextEv.element;
        const diffMs = nextEv.dueTime - Date.now();
        const hoursLeft = diffMs / (1000 * 60 * 60);
        const isUrgent = hoursLeft <= config.hollowAlert.urgentHours;
        const isTabAlert = hoursLeft > 0 && hoursLeft <= (config.hollowAlert.tabAlertHours || 48);

        if (isTabAlert) {
            const alertTitle = config.hollowAlert.tabAlertTitle || '⚠️ [Deadline <48j] Dashboard';
            if (document.title !== alertTitle) document.title = alertTitle;
        } else if (document.title !== originalTabTitle) {
            document.title = originalTabTitle;
        }

        if (isUrgent) {
            pill.classList.add('hollow-threat');
            pill.innerHTML = `<span>⚠️ HOLLOW THREAT: ${escapeHtml(nextEv.title)}</span><span class="celoe-countdown-timer">${formatCountdown(diffMs)}</span>`;
            if (!sharedState.urgentQuoteApplied && config.hollowAlert.urgentQuotes?.length) {
                const quoteEl = document.getElementById('celoe-char-quote');
                const quoteBox = document.getElementById('celoe-char-quote-box');
                if (quoteEl) {
                    const pool = config.hollowAlert.urgentQuotes;
                    quoteEl.textContent = pool[Math.floor(Math.random() * pool.length)];
                }
                if (quoteBox) quoteBox.classList.add('urgent-quote');
                sharedState.urgentQuoteApplied = true;
            }
        } else {
            pill.classList.remove('hollow-threat');
            pill.innerHTML = `<span>⏳ Next: ${escapeHtml(nextEv.title)}</span><span class="celoe-countdown-timer">${formatCountdown(diffMs)}</span>`;
        }
    }

    /* ===========================
       COMMAND PALETTE, CHARACTER CARD, HERO, STICKY NOTES & COMPANION
       =========================== */
    function initCommandPalette() {
        if (document.getElementById('celoe-cmd-backdrop')) return;

        const backdrop = document.createElement('div');
        backdrop.id = 'celoe-cmd-backdrop';
        backdrop.innerHTML = `
            <div id="celoe-cmd-modal">
                <div id="celoe-cmd-input-wrap">
                    <span style="font-size: 1.05rem; color: var(--rose-primary); font-weight: 800;">⌘</span>
                    <input id="celoe-cmd-input" type="text" autocomplete="off" placeholder="Cari mata kuliah, mulai Hollow Dive, backup Vault, atau ganti mood...">
                    <span class="celoe-cmd-tag">ESC</span>
                </div>
                <div id="celoe-cmd-list"></div>
            </div>`;
        document.body.appendChild(backdrop);

        const input = document.getElementById('celoe-cmd-input');
        const listEl = document.getElementById('celoe-cmd-list');
        let selectedIdx = 0;
        let filteredCommands = [];

        function collectCommands() {
            const cmds = [
                { title: 'Start / Pause Hollow Dive Pomodoro', sub: `Mulai atau jeda sesi fokus (Streak: ${getDiveStreak()})`, tag: 'Focus', action: () => sharedState.toggleDiveFn?.() },
                { title: 'Toggle Theme: Rose Silk / Velvet Dark', sub: 'Ubah mode kaca terang atau gelap', tag: 'Theme', action: () => sharedState.toggleModeFn?.() },
                { title: 'Toggle Spook Shack Zen Mode', sub: 'Redupkan elemen sekunder & fokus ke Timeline', tag: 'Focus', action: () => sharedState.toggleZenFn?.() },
                { title: 'Play / Pause Hollow Radio', sub: 'Putar atau hentikan ambient audio offline', tag: 'Audio', action: () => sharedState.toggleRadioFn?.() },
                { title: 'Buat Sticky Note Baru', sub: 'Tambah catatan cepat di Spook Shack Board', tag: 'Note', action: () => { sharedState.addNoteFn?.(); document.getElementById('celoe-sticky-board')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); } },
                { title: 'Export Spook Shack Vault (.json)', sub: 'Unduh backup Sticky Notes & preferensi', tag: 'Vault', action: () => sharedState.exportVaultFn?.() },
                { title: 'Import Spook Shack Vault (.json)', sub: 'Pulihkan data dari file backup .json', tag: 'Vault', action: () => sharedState.importVaultFn?.() }
            ];

            document.querySelectorAll('.dashboard-card a.coursename').forEach(link => {
                const name = link.textContent.replace(/\s+/g, ' ').trim();
                if (name) cmds.push({ title: name, sub: 'Buka halaman mata kuliah', tag: 'Course', action: () => { window.location.href = link.href; } });
            });
            return cmds;
        }

        function renderList(query) {
            const q = (query || '').toLowerCase().trim();
            const all = collectCommands();
            filteredCommands = q ? all.filter(c => c.title.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q)) : all;
            if (selectedIdx >= filteredCommands.length) selectedIdx = 0;
            listEl.innerHTML = '';

            if (!filteredCommands.length) {
                listEl.innerHTML = '<div style="padding: 20px; text-align: center; font-size: 0.84rem; color: var(--text-muted); font-weight: 600;">Tidak ada perintah yang cocok~</div>';
                return;
            }

            filteredCommands.forEach((cmd, idx) => {
                const row = document.createElement('div');
                row.className = 'celoe-cmd-item' + (idx === selectedIdx ? ' selected' : '');
                row.innerHTML = `
                    <div style="display: flex; flex-direction: column; gap: 2px; min-width: 0;">
                        <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-main);">${escapeHtml(cmd.title)}</span>
                        <span style="font-size: 0.72rem; color: var(--text-muted); opacity: 0.85;">${escapeHtml(cmd.sub)}</span>
                    </div>
                    <span class="celoe-cmd-tag">${escapeHtml(cmd.tag)}</span>`;
                row.addEventListener('click', () => { sfxEngine.click(); closePalette(); cmd.action(); });
                listEl.appendChild(row);
            });
        }

        function openPalette() {
            sfxEngine.whoosh();
            selectedIdx = 0;
            input.value = '';
            renderList('');
            backdrop.classList.add('open');
            setTimeout(() => input.focus(), 30);
        }

        function closePalette() { backdrop.classList.remove('open'); }
        sharedState.openCommandPalette = openPalette;

        backdrop.addEventListener('click', e => { if (e.target === backdrop) closePalette(); });
        input.addEventListener('input', () => { selectedIdx = 0; renderList(input.value); });
        input.addEventListener('keydown', e => {
            if (e.key === 'ArrowDown' && filteredCommands.length) { e.preventDefault(); selectedIdx = (selectedIdx + 1) % filteredCommands.length; renderList(input.value); }
            else if (e.key === 'ArrowUp' && filteredCommands.length) { e.preventDefault(); selectedIdx = (selectedIdx - 1 + filteredCommands.length) % filteredCommands.length; renderList(input.value); }
            else if (e.key === 'Enter' && filteredCommands[selectedIdx]) { e.preventDefault(); const c = filteredCommands[selectedIdx]; sfxEngine.click(); closePalette(); c.action(); }
            else if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
        });

        document.addEventListener('keydown', e => {
            if ((e.altKey || e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                backdrop.classList.contains('open') ? closePalette() : openPalette();
            } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
                closePalette();
            }
        });
    }

    function buildCharacterCard() {
        if (!config.charCard?.enabled) return null;

        const card = document.createElement('div');
        card.id = 'celoe-char-card';
        card.style.cssText = 'width: 100%; max-width: 1140px; box-sizing: border-box; margin-top: 14px;';

        const sheen = document.createElement('div');
        sheen.id = 'celoe-char-sheen';
        card.appendChild(sheen);

        if (config.charCard.tilt3D) {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--sheen-x', `${((x / rect.width) * 100).toFixed(1)}%`);
                card.style.setProperty('--sheen-y', `${((y / rect.height) * 100).toFixed(1)}%`);
                card.style.transform = `perspective(1100px) rotateX(${(-((y / rect.height) - 0.5) * 3.4).toFixed(2)}deg) rotateY(${(((x / rect.width) - 0.5) * 4.2).toFixed(2)}deg)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
            });
        }

        const portraitBox = document.createElement('div');
        portraitBox.id = 'celoe-char-portrait-box';
        portraitBox.innerHTML = `
            <img src="${config.charCard.portrait}" alt="${escapeHtml(config.charCard.name)}">
            <div style="position: absolute; top: 10px; left: 10px; padding: 3px 10px; border-radius: 999px; background: linear-gradient(135deg, #f59e0b, #d97706); color: #FFFDF7; font-size: 0.72rem; font-weight: 800;">RANK ${escapeHtml(config.charCard.rank)}</div>
            <div id="celoe-mood-corner" style="position: absolute; top: 10px; right: 10px; padding: 3px 9px; border-radius: 999px; background: rgba(20, 6, 12, 0.78); border: 1px solid rgba(255, 198, 216, 0.45); color: #FFFDF7; font-size: 0.64rem; font-weight: 800;">😏 SMUG MODE</div>
            <div style="position: absolute; inset: auto 0 0 0; padding: 20px 12px 9px 12px; background: linear-gradient(180deg, transparent 0%, rgba(20, 6, 12, 0.92) 100%); color: #ffd9e5; font-size: 0.68rem; font-weight: 800; text-transform: uppercase; text-align: center;">✦ ${escapeHtml(config.charCard.faction)}</div>`;

        const rightBody = document.createElement('div');
        rightBody.style.cssText = 'flex: 1; min-width: 280px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px;';

        const headerBar = document.createElement('div');
        headerBar.style.cssText = 'display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;';
        headerBar.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <h4 id="celoe-char-name">${escapeHtml(config.charCard.name)}</h4>
                <span class="badge">${escapeHtml(config.charCard.specialty)}</span>
                <span style="font-size: 0.68rem; font-weight: 800; text-transform: uppercase; color: var(--rose-primary);">• ${escapeHtml(config.charCard.game)}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                <button type="button" class="celoe-dossier-tab active" data-tab="bio">Agent Bio</button>
                <button type="button" class="celoe-dossier-tab" data-tab="gear">W-Engine & Titles</button>
                <button type="button" class="celoe-dossier-tab" data-tab="ik">Inter-Knot Links</button>
            </div>`;

        const moodBar = document.createElement('div');
        moodBar.className = 'celoe-mood-bar';
        moodBar.innerHTML = '<span style="font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: var(--text-muted); margin-right: 4px;">Yuzuha Vibe:</span>';

        let currentMoodKey = localStorage.getItem('celoe_yuzuha_mood_v13') || 'smug';
        if (!config.charCard.moods[currentMoodKey]) currentMoodKey = 'smug';
        let activeQuotePool = config.charCard.moods[currentMoodKey].quotes;
        let qIdx = 0;

        const quoteBox = document.createElement('div');
        quoteBox.id = 'celoe-char-quote-box';
        quoteBox.innerHTML = `
            <p id="celoe-char-quote">${escapeHtml(activeQuotePool[0])}</p>
            <button type="button" id="celoe-next-quote-btn" style="cursor: pointer; flex-shrink: 0; padding: 6px 14px; border-radius: 999px; background: linear-gradient(135deg, var(--rose-primary), var(--rose-dark)); border: 1px solid rgba(255, 214, 227, 0.35); color: #FFFDF7; font-size: 0.74rem; font-weight: 700;">↻ Quote</button>`;

        function applyMoodTheme(moodKey, updateQuote) {
            const m = config.charCard.moods[moodKey];
            if (!m) return;
            currentMoodKey = moodKey;
            localStorage.setItem('celoe_yuzuha_mood_v13', moodKey);
            document.documentElement.style.setProperty('--dossier-accent', m.accent);
            document.documentElement.style.setProperty('--dossier-glow', m.glow);
            const corner = portraitBox.querySelector('#celoe-mood-corner');
            if (corner) corner.textContent = m.badge;
            moodBar.querySelectorAll('.celoe-mood-pill').forEach(btn => btn.classList.toggle('active', btn.dataset.mood === moodKey));
            activeQuotePool = m.quotes;
            if (updateQuote) {
                sfxEngine.chime();
                qIdx = 0;
                const qEl = quoteBox.querySelector('#celoe-char-quote');
                if (qEl) qEl.textContent = activeQuotePool[0];
            }
        }
        sharedState.applyMoodFn = applyMoodTheme;

        Object.keys(config.charCard.moods).forEach(key => {
            const pill = document.createElement('button');
            pill.type = 'button';
            pill.className = 'celoe-mood-pill' + (key === currentMoodKey ? ' active' : '');
            pill.dataset.mood = key;
            pill.textContent = config.charCard.moods[key].label;
            pill.addEventListener('click', () => applyMoodTheme(key, true));
            moodBar.appendChild(pill);
        });
        applyMoodTheme(currentMoodKey, false);

        quoteBox.querySelector('#celoe-next-quote-btn').addEventListener('click', () => {
            sfxEngine.click();
            qIdx = (qIdx + 1) % activeQuotePool.length;
            quoteBox.querySelector('#celoe-char-quote').textContent = activeQuotePool[qIdx];
        });

        const specsGrid = document.createElement('div');
        specsGrid.id = 'celoe-char-specs-grid';

        function renderSpecs(list) {
            specsGrid.innerHTML = list.map(item => `
                <div class="celoe-spec-cell">
                    <span class="celoe-spec-label">${escapeHtml(item.label)}</span>
                    <span class="celoe-spec-val">${escapeHtml(item.value)}</span>
                </div>`).join('');
        }

        function renderLinks(links) {
            specsGrid.innerHTML = links.map(link => `
                <a class="celoe-ik-link-card" href="${escapeHtml(link.url)}">
                    <span class="celoe-spec-label"><span>${escapeHtml(link.code)}</span><span>↗</span></span>
                    <span class="celoe-spec-val">${escapeHtml(link.title)}</span>
                    <span class="celoe-ik-desc">${escapeHtml(link.desc)}</span>
                </a>`).join('');
        }

        renderSpecs(config.charCard.bioSpecs);

        headerBar.querySelectorAll('.celoe-dossier-tab').forEach(btn => {
            btn.addEventListener('click', () => {
                sfxEngine.click();
                headerBar.querySelectorAll('.celoe-dossier-tab').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (btn.dataset.tab === 'bio') renderSpecs(config.charCard.bioSpecs);
                else if (btn.dataset.tab === 'gear') renderSpecs(config.charCard.gearSpecs);
                else renderLinks(config.charCard.interKnotLinks);
            });
        });

        rightBody.append(headerBar, moodBar, quoteBox, specsGrid);
        card.append(portraitBox, rightBody);
        return card;
    }

    function buildHeroBanner() {
        const topHost = document.querySelector('#page') || document.body;
        if (!topHost || document.getElementById('celoe-hero-banner')) return;

        if (localStorage.getItem('celoe_rose_mode') === 'velvet') {
            document.body.classList.add('celoe-velvet-dark');
        }

        const now = new Date();
        const hours = now.getHours();
        const greetingText = hours >= 18 ? 'Good Evening' : (hours >= 12 ? 'Good Afternoon' : 'Good Morning');
        const formattedDate = now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

        const wrapper = document.createElement('div');
        wrapper.id = 'celoe-hero-wrapper';
        wrapper.style.cssText = 'width: 100%; display: flex; flex-direction: column; align-items: center; margin: 12px 0 20px 0; padding: 0 15px; box-sizing: border-box;';

        const hero = document.createElement('div');
        hero.id = 'celoe-hero-banner';
        hero.style.cssText = 'width: 100%; max-width: 1140px; box-sizing: border-box; position: relative; overflow: hidden; padding: 28px 34px; border-radius: 26px; background: linear-gradient(125deg, rgba(26, 9, 17, 0.86) 0%, rgba(158, 51, 84, 0.80) 58%, rgba(207, 79, 118, 0.74) 100%); backdrop-filter: blur(22px) saturate(140%); border: 1px solid rgba(255, 198, 216, 0.42); box-shadow: 0 16px 44px rgba(24, 8, 15, 0.34); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px;';

        const leftCol = document.createElement('div');
        leftCol.innerHTML = `
            <span style="display: inline-flex; padding: 5px 14px; border-radius: 999px; background: rgba(255, 255, 255, 0.14); border: 1px solid rgba(255, 198, 216, 0.35); color: #ffd9e5; font-size: 0.72rem; font-weight: 700; text-transform: uppercase; margin-bottom: 10px;">✦ ${escapeHtml(config.subtitle)}</span>
            <h2 style="margin: 0; font-size: 1.85rem; font-weight: 800; color: #FFFDF7 !important;">${greetingText}, ${escapeHtml(config.userName)}</h2>
            <p style="margin: 6px 0 0 0; font-size: 0.92rem; color: #ffe3ec !important;">${formattedDate}</p>`;

        const pillRow = document.createElement('div');
        pillRow.style.cssText = 'display: flex; align-items: center; gap: 10px; flex-wrap: wrap;';

        if (config.hollowAlert?.enabled) {
            const deadlinePill = document.createElement('div');
            deadlinePill.id = 'celoe-deadline-pill';
            deadlinePill.innerHTML = '<span>⏳ Memindai Timeline...</span>';
            deadlinePill.addEventListener('click', () => {
                sfxEngine.click();
                (sharedState.targetElement || document.querySelector('.block_timeline'))?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
            pillRow.appendChild(deadlinePill);
        }

        if (config.hollowDive?.enabled) {
            const diveWidget = createHollowDiveWidget();
            diveWidget.style.marginTop = '12px';
            pillRow.appendChild(diveWidget);
        }

        if (config.hollowRadio?.enabled) {
            const radioWidget = createHollowRadioPlayer();
            radioWidget.style.marginTop = '12px';
            pillRow.appendChild(radioWidget);
        }
        leftCol.appendChild(pillRow);

        const rightCol = document.createElement('div');
        rightCol.style.cssText = 'display: flex; align-items: center; gap: 10px; flex-wrap: wrap;';

        const btnStyle = 'cursor: pointer; padding: 10px 15px; border-radius: 16px; background: rgba(255, 255, 255, 0.14); border: 1px solid rgba(255, 198, 216, 0.35); color: #FFFDF7; font-size: 0.8rem; font-weight: 700;';
        const cmdBtn = document.createElement('button');
        cmdBtn.style.cssText = btnStyle;
        cmdBtn.textContent = '⌘ Inter-Knot';
        cmdBtn.addEventListener('click', () => sharedState.openCommandPalette?.());

        const zenBtn = document.createElement('button');
        zenBtn.style.cssText = btnStyle;
        zenBtn.textContent = '🧘 Zen Mode';
        function toggleZen() {
            sfxEngine.click();
            document.body.classList.toggle('celoe-zen-mode');
            zenBtn.textContent = document.body.classList.contains('celoe-zen-mode') ? '✨ Exit Zen' : '🧘 Zen Mode';
        }
        sharedState.toggleZenFn = toggleZen;
        zenBtn.addEventListener('click', toggleZen);

        const modeBtn = document.createElement('button');
        modeBtn.style.cssText = btnStyle;
        function syncModeLabel() {
            modeBtn.textContent = document.body.classList.contains('celoe-velvet-dark') ? '☀ Rose Silk' : '☾ Velvet Dark';
        }
        function toggleTheme() {
            sfxEngine.click();
            document.body.classList.toggle('celoe-velvet-dark');
            localStorage.setItem('celoe_rose_mode', document.body.classList.contains('celoe-velvet-dark') ? 'velvet' : 'silk');
            syncModeLabel();
        }
        syncModeLabel();
        sharedState.toggleModeFn = toggleTheme;
        modeBtn.addEventListener('click', toggleTheme);

        const clockBox = document.createElement('div');
        clockBox.style.cssText = 'text-align: right; background: rgba(22, 8, 14, 0.42); padding: 12px 22px; border-radius: 18px; border: 1px solid rgba(255, 198, 216, 0.28);';
        clockBox.innerHTML = '<div id="celoe-live-clock" style="font-size: 1.6rem; font-weight: 800; color: #FFFDF7; font-variant-numeric: tabular-nums;">00:00:00</div><div style="font-size: 0.72rem; color: #ffd9e5; font-weight: 700; text-transform: uppercase;">WIB • Active Session</div>';

        rightCol.append(cmdBtn, zenBtn, modeBtn, clockBox);
        hero.append(leftCol, rightCol);
        wrapper.appendChild(hero);

        const charCard = buildCharacterCard();
        if (charCard) wrapper.appendChild(charCard);
        topHost.insertBefore(wrapper, topHost.firstChild);

        function tick() {
            const d = new Date();
            const clockEl = document.getElementById('celoe-live-clock');
            if (clockEl) clockEl.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
            updateDeadlineUI();
        }
        tick();
        setInterval(tick, 1000);
    }

    function buildStickyNotesBoard() {
        if (!config.stickyNotes?.enabled || document.getElementById('celoe-sticky-board')) return;

        const timelineBlock = document.querySelector('.block_timeline');
        const fallbackHost = document.querySelector('#region-main') || document.body;
        const STORAGE_KEY = 'celoe_yuzuha_sticky_notes_v1';

        let notes = [];
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            notes = raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(config.stickyNotes.defaultNotes));
        } catch (e) {
            notes = JSON.parse(JSON.stringify(config.stickyNotes.defaultNotes));
        }

        const board = document.createElement('section');
        board.id = 'celoe-sticky-board';
        board.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;">
                <div>
                    <h3 style="margin: 0; font-size: 1.25rem;">✦ ${escapeHtml(config.stickyNotes.title)}</h3>
                    <p style="margin: 4px 0 0 0; font-size: 0.8rem; color: var(--text-muted);">${escapeHtml(config.stickyNotes.subtitle)}</p>
                </div>
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <span id="celoe-note-status" class="badge">✓ Saved</span>
                    <button type="button" id="celoe-export-vault" class="celoe-note-icon-btn">⬇ Export Vault</button>
                    <button type="button" id="celoe-import-vault" class="celoe-note-icon-btn">⬆ Import Vault</button>
                    <input type="file" id="celoe-vault-file" accept=".json" style="display: none;">
                    <button type="button" id="celoe-add-note" class="btn">+ New Note</button>
                </div>
            </div>
            <div id="celoe-sticky-grid"></div>`;

        const grid = board.querySelector('#celoe-sticky-grid');
        const statusBadge = board.querySelector('#celoe-note-status');

        function persist() {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
            statusBadge.textContent = '✓ Saved';
        }

        function renderNotes() {
            grid.innerHTML = '';
            const sorted = notes.slice().sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
            sorted.forEach(note => {
                const item = document.createElement('div');
                item.className = 'celoe-note-item';
                item.dataset.color = note.color || 'rose';
                item.innerHTML = `
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div style="display: flex; gap: 6px;">
                            <button type="button" class="celoe-note-dot" data-c="rose" style="background: #cf4f76;"></button>
                            <button type="button" class="celoe-note-dot" data-c="amber" style="background: #e59838;"></button>
                            <button type="button" class="celoe-note-dot" data-c="lavender" style="background: #9b6bce;"></button>
                            <button type="button" class="celoe-note-dot" data-c="mint" style="background: #38a889;"></button>
                        </div>
                        <div style="display: flex; gap: 6px;">
                            <button type="button" class="celoe-note-icon-btn ${note.pinned ? 'pinned' : ''}" data-act="pin">${note.pinned ? '📌 Pinned' : '📌 Pin'}</button>
                            <button type="button" class="celoe-note-icon-btn" data-act="del">✕</button>
                        </div>
                    </div>
                    <input type="text" class="celoe-note-title-input" value="${escapeHtml(note.title)}" placeholder="Judul catatan...">
                    <textarea class="celoe-note-body-input" placeholder="Tulis catatan...">${escapeHtml(note.body)}</textarea>`;

                item.querySelectorAll('.celoe-note-dot').forEach(dot => {
                    dot.addEventListener('click', () => {
                        sfxEngine.click();
                        note.color = dot.dataset.c;
                        item.dataset.color = note.color;
                        persist();
                    });
                });
                item.querySelector('[data-act="pin"]').addEventListener('click', () => {
                    sfxEngine.click();
                    note.pinned = !note.pinned;
                    persist();
                    renderNotes();
                });
                item.querySelector('[data-act="del"]').addEventListener('click', () => {
                    sfxEngine.click();
                    notes = notes.filter(n => n.id !== note.id);
                    persist();
                    renderNotes();
                });
                item.querySelector('.celoe-note-title-input').addEventListener('input', e => { note.title = e.target.value; persist(); });
                item.querySelector('.celoe-note-body-input').addEventListener('input', e => { note.body = e.target.value; persist(); });

                grid.appendChild(item);
            });
        }

        function addNote() {
            sfxEngine.click();
            notes.unshift({ id: 'note-' + Date.now(), title: `Catatan Baru #${notes.length + 1}`, body: '', color: 'rose', pinned: false });
            persist();
            renderNotes();
        }
        sharedState.addNoteFn = addNote;

        board.querySelector('#celoe-add-note').addEventListener('click', addNote);
        board.querySelector('#celoe-export-vault').addEventListener('click', () => {
            sfxEngine.chime();
            const blob = new Blob([JSON.stringify({ vault: 'SpookShackVault', notes }, null, 2)], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `spook-shack-vault-${getTodayKey()}.json`;
            a.click();
        });

        const fileInput = board.querySelector('#celoe-vault-file');
        board.querySelector('#celoe-import-vault').addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', e => {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = ev => {
                try {
                    const data = JSON.parse(ev.target.result);
                    if (Array.isArray(data.notes)) {
                        notes = data.notes;
                        persist();
                        renderNotes();
                        sfxEngine.chime();
                    }
                } catch (err) {}
            };
            reader.readAsText(file);
        });

        renderNotes();
        if (timelineBlock?.parentNode) timelineBlock.parentNode.insertBefore(board, timelineBlock.nextSibling);
        else fallbackHost.appendChild(board);
    }

    function spawnRosePetals(count) {
        const symbols = ['🌸', '✿', '❀', '💮'];
        for (let i = 0; i < count; i++) {
            const petal = document.createElement('span');
            petal.className = 'celoe-rose-petal';
            petal.textContent = symbols[i % symbols.length];
            petal.style.left = `${Math.random() * 98}vw`;
            petal.style.fontSize = `${14 + Math.floor(Math.random() * 12)}px`;
            petal.style.setProperty('--fall-dur', `${(2.8 + Math.random() * 2.2).toFixed(2)}s`);
            petal.style.setProperty('--drift-x', `${(Math.random() * 140 - 70).toFixed(0)}px`);
            petal.style.setProperty('--spin-deg', `${180 + Math.floor(Math.random() * 360)}deg`);
            document.body.appendChild(petal);
            setTimeout(() => petal.remove(), 5500);
        }
    }

    function buildKamanosukeCompanion() {
        if (!config.kamanosuke?.enabled || document.getElementById('celoe-kamanosuke-companion')) return;

        const container = document.createElement('div');
        container.id = 'celoe-kamanosuke-companion';
        container.innerHTML = `
            <div id="celoe-kamanosuke-bubble" class="hidden">
                <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                    <span style="font-size: 0.7rem; font-weight: 800; color: var(--rose-primary);">🐾 ${escapeHtml(config.kamanosuke.name)}</span>
                    <button type="button" id="celoe-km-close" class="celoe-kamanosuke-action" style="padding: 1px 7px;">✕</button>
                </div>
                <p id="celoe-km-msg" style="margin: 0 0 9px 0; font-weight: 600;">${escapeHtml(config.kamanosuke.messages[0])}</p>
                <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                    <button type="button" id="celoe-km-petal" class="celoe-kamanosuke-action">🌸 Petal Burst</button>
                </div>
            </div>
            <button type="button" id="celoe-kamanosuke-btn" title="Klik Kamanosuke!">🐾</button>`;

        document.body.appendChild(container);

        const bubble = container.querySelector('#celoe-kamanosuke-bubble');
        const msgEl = container.querySelector('#celoe-km-msg');
        let idx = 0;

        container.querySelector('#celoe-km-close').addEventListener('click', () => bubble.classList.add('hidden'));
        container.querySelector('#celoe-km-petal').addEventListener('click', () => { sfxEngine.chime(); spawnRosePetals(20); });
        container.querySelector('#celoe-kamanosuke-btn').addEventListener('click', () => {
            sfxEngine.click();
            if (bubble.classList.contains('hidden')) {
                bubble.classList.remove('hidden');
            } else {
                idx = (idx + 1) % config.kamanosuke.messages.length;
                msgEl.textContent = config.kamanosuke.messages[idx];
            }
            spawnRosePetals(10);
        });
    }

    // Bootstrapping
    applyConfigVariables();
    loadFxPrefs();
    applyCustomBrand();
    initWallpaperLayers();
    initAmbientFireflies();
    initCursorTrailRing();
    initCommandPalette();
    buildHeroBanner();
    enhanceCourseCards();
    buildStickyNotesBoard();
    buildKamanosukeCompanion();
    updateDeadlineUI();
})();