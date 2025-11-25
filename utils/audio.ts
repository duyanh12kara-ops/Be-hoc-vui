
// Simple Web Audio API wrapper to avoid external assets dependency.

let audioCtx: AudioContext | null = null;
let isMuted = false;
let masterVolume = 0.5; // Default volume 50%
let currentBgmInterval: any = null;

const STORAGE_KEY_VOLUME = 'be_vui_hoc_master_volume';

// --- MUSIC NOTES DATA (Frequencies) ---
const N = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
  REST: 0
};

// Song Structure: { n: Frequency, d: Duration (in ticks) }
// 1 Tick approx 150ms-200ms depending on tempo

// 1. MỘT CON VỊT
const SONG_MOT_CON_VIT = [
    {n: N.C4, d: 2}, {n: N.C4, d: 2}, {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.C4, d: 4},
    {n: N.F4, d: 2}, {n: N.F4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 2}, {n: N.C4, d: 4},
    {n: N.G4, d: 2}, {n: N.G4, d: 2}, {n: N.C4, d: 4}, {n: N.A4, d: 2}, {n: N.G4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 4},
    {n: N.G4, d: 2}, {n: N.G4, d: 2}, {n: N.C4, d: 4}, {n: N.F4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 2}, {n: N.G3, d: 2}, {n: N.C4, d: 6},
    {n: N.REST, d: 4}
];

// 2. KÌA CON BƯỚM VÀNG
const SONG_KIA_CON_BUOM = [
    {n: N.C4, d: 2}, {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.C4, d: 2}, 
    {n: N.C4, d: 2}, {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.C4, d: 2},
    {n: N.E4, d: 2}, {n: N.F4, d: 2}, {n: N.G4, d: 4},
    {n: N.E4, d: 2}, {n: N.F4, d: 2}, {n: N.G4, d: 4},
    {n: N.G4, d: 1}, {n: N.A4, d: 1}, {n: N.G4, d: 1}, {n: N.F4, d: 1}, {n: N.E4, d: 2}, {n: N.C4, d: 2},
    {n: N.G4, d: 1}, {n: N.A4, d: 1}, {n: N.G4, d: 1}, {n: N.F4, d: 1}, {n: N.E4, d: 2}, {n: N.C4, d: 2},
    {n: N.C4, d: 2}, {n: N.G3, d: 2}, {n: N.C4, d: 4},
    {n: N.REST, d: 4}
];

// 3. TWINKLE TWINKLE LITTLE STAR
const SONG_TWINKLE = [
    {n: N.C4, d: 2}, {n: N.C4, d: 2}, {n: N.G4, d: 2}, {n: N.G4, d: 2}, {n: N.A4, d: 2}, {n: N.A4, d: 2}, {n: N.G4, d: 4},
    {n: N.F4, d: 2}, {n: N.F4, d: 2}, {n: N.E4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 2}, {n: N.D4, d: 2}, {n: N.C4, d: 4},
    {n: N.G4, d: 2}, {n: N.G4, d: 2}, {n: N.F4, d: 2}, {n: N.F4, d: 2}, {n: N.E4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 4},
    {n: N.G4, d: 2}, {n: N.G4, d: 2}, {n: N.F4, d: 2}, {n: N.F4, d: 2}, {n: N.E4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 4},
    {n: N.REST, d: 4}
];

// 4. JINGLE BELLS
const SONG_JINGLE_BELLS = [
    {n: N.E4, d: 2}, {n: N.E4, d: 2}, {n: N.E4, d: 4},
    {n: N.E4, d: 2}, {n: N.E4, d: 2}, {n: N.E4, d: 4},
    {n: N.E4, d: 2}, {n: N.G4, d: 2}, {n: N.C4, d: 3}, {n: N.D4, d: 1}, {n: N.E4, d: 8},
    {n: N.F4, d: 2}, {n: N.F4, d: 2}, {n: N.F4, d: 3}, {n: N.F4, d: 1},
    {n: N.F4, d: 2}, {n: N.E4, d: 2}, {n: N.E4, d: 2}, {n: N.E4, d: 1}, {n: N.E4, d: 1},
    {n: N.E4, d: 2}, {n: N.D4, d: 2}, {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 4}, {n: N.G4, d: 4},
    {n: N.REST, d: 4}
];

// 5. BABY SHARK (Simple Version)
const SONG_BABY_SHARK = [
    {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1},
    {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1},
    {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1}, {n: N.G4, d: 1},
    {n: N.G4, d: 2}, {n: N.G4, d: 2}, {n: N.F4, d: 4},
    {n: N.REST, d: 4}
];

// 6. CHÁU LÊN BA
const SONG_CHAU_LEN_BA = [
    {n: N.C4, d: 2}, {n: N.E4, d: 2}, {n: N.G4, d: 4}, 
    {n: N.A4, d: 2}, {n: N.A4, d: 2}, {n: N.G4, d: 4},
    {n: N.A4, d: 2}, {n: N.C5, d: 2}, {n: N.A4, d: 2}, {n: N.G4, d: 2}, 
    {n: N.E4, d: 2}, {n: N.G4, d: 2}, {n: N.E4, d: 4},
    {n: N.D4, d: 2}, {n: N.C4, d: 2}, {n: N.D4, d: 2}, {n: N.E4, d: 2},
    {n: N.G4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 4},
    {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 2}, {n: N.C4, d: 6},
    {n: N.REST, d: 4}
];

// 7. HAPPY BIRTHDAY
const SONG_HAPPY_BIRTHDAY = [
    {n: N.C4, d: 3}, {n: N.C4, d: 1}, {n: N.D4, d: 4}, {n: N.C4, d: 4}, {n: N.F4, d: 4}, {n: N.E4, d: 8},
    {n: N.C4, d: 3}, {n: N.C4, d: 1}, {n: N.D4, d: 4}, {n: N.C4, d: 4}, {n: N.G4, d: 4}, {n: N.F4, d: 8},
    {n: N.C4, d: 3}, {n: N.C4, d: 1}, {n: N.C5, d: 4}, {n: N.A4, d: 4}, {n: N.F4, d: 4}, {n: N.E4, d: 4}, {n: N.D4, d: 4},
    {n: N.REST, d: 4}
];

// 8. CON CÒ BÉ BÉ
const SONG_CON_CO_BE_BE = [
    {n: N.C4, d: 2}, {n: N.C4, d: 2}, {n: N.E4, d: 2}, {n: N.G4, d: 2}, {n: N.A4, d: 2}, {n: N.C5, d: 2}, {n: N.A4, d: 4},
    {n: N.G4, d: 2}, {n: N.A4, d: 2}, {n: N.G4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 4}, {n: N.C4, d: 4},
    {n: N.A4, d: 2}, {n: N.G4, d: 2}, {n: N.E4, d: 2}, {n: N.C4, d: 2}, {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 4},
    {n: N.G4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.C4, d: 6},
    {n: N.REST, d: 4}
];

// 9. MARY HAD A LITTLE LAMB
const SONG_MARY_LAMB = [
    {n: N.E4, d: 2}, {n: N.D4, d: 2}, {n: N.C4, d: 2}, {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.E4, d: 2}, {n: N.E4, d: 4},
    {n: N.D4, d: 2}, {n: N.D4, d: 2}, {n: N.D4, d: 4}, {n: N.E4, d: 2}, {n: N.G4, d: 2}, {n: N.G4, d: 4},
    {n: N.E4, d: 2}, {n: N.D4, d: 2}, {n: N.C4, d: 2}, {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.E4, d: 2}, {n: N.E4, d: 2},
    {n: N.E4, d: 2}, {n: N.D4, d: 2}, {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.D4, d: 2}, {n: N.C4, d: 6},
    {n: N.REST, d: 4}
];

// 10. LONDON BRIDGE
const SONG_LONDON_BRIDGE = [
    {n: N.G4, d: 2}, {n: N.A4, d: 2}, {n: N.G4, d: 2}, {n: N.F4, d: 2}, {n: N.E4, d: 2}, {n: N.F4, d: 2}, {n: N.G4, d: 4},
    {n: N.D4, d: 2}, {n: N.E4, d: 2}, {n: N.F4, d: 4}, {n: N.E4, d: 2}, {n: N.F4, d: 2}, {n: N.G4, d: 4},
    {n: N.G4, d: 2}, {n: N.A4, d: 2}, {n: N.G4, d: 2}, {n: N.F4, d: 2}, {n: N.E4, d: 2}, {n: N.F4, d: 2}, {n: N.G4, d: 4},
    {n: N.D4, d: 4}, {n: N.G4, d: 4}, {n: N.E4, d: 2}, {n: N.C4, d: 6},
    {n: N.REST, d: 4}
];

const PLAYLIST = [
    SONG_MOT_CON_VIT,
    SONG_KIA_CON_BUOM,
    SONG_TWINKLE,
    SONG_JINGLE_BELLS,
    SONG_BABY_SHARK,
    SONG_CHAU_LEN_BA,
    SONG_HAPPY_BIRTHDAY,
    SONG_CON_CO_BE_BE,
    SONG_MARY_LAMB,
    SONG_LONDON_BRIDGE
];

export const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
};

export const loadSavedVolume = (): number => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY_VOLUME);
        if (saved !== null) {
            const val = parseFloat(saved);
            if (!isNaN(val) && val >= 0 && val <= 1) {
                masterVolume = val;
                return val;
            }
        }
    } catch (e) {
        console.error("Failed to load volume", e);
    }
    return 0.5; // Default
};

export const setMasterVolume = (val: number) => {
    // val should be between 0 and 1
    masterVolume = Math.max(0, Math.min(1, val));
    
    // Save to storage
    try {
        localStorage.setItem(STORAGE_KEY_VOLUME, masterVolume.toString());
    } catch (e) {
        console.error("Failed to save volume", e);
    }

    // If we unmute via slider and context is suspended, resume it
    if (masterVolume > 0 && audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
};

const playTone = (freq: number, type: OscillatorType, duration: number, volume: number = 0.1) => {
  // If volume is 0 or very close, don't create nodes
  if (masterVolume < 0.01 || !audioCtx || isMuted || freq === 0) return;
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  // Calculate effective volume
  const effectiveVolume = volume * masterVolume;

  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  
  gain.gain.setValueAtTime(0, audioCtx.currentTime);
  gain.gain.linearRampToValueAtTime(effectiveVolume, audioCtx.currentTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + duration + 0.1);
};

// --- ADVANCED TTS (SONG NGỮ) ---

/**
 * Phát giọng đọc bằng Google Translate API (Chất lượng cao, chuẩn - Giọng Nữ)
 * Fallback về SpeechSynthesis (Trình duyệt) nếu lỗi.
 */
const playOnlineTTS = (text: string, lang: 'vi' | 'en'): Promise<void> => {
    return new Promise((resolve) => {
        if (masterVolume < 0.01 || isMuted) {
            resolve();
            return;
        }

        // client=tw-ob thường trả về giọng Nữ cho tiếng Việt
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${lang}&q=${encodeURIComponent(text)}`;
        const audio = new Audio(url);
        audio.volume = masterVolume;
        
        let hasResolved = false;

        const cleanup = () => {
            if (!hasResolved) {
                hasResolved = true;
                resolve();
            }
        };

        audio.onended = cleanup;
        
        audio.onerror = () => {
            console.warn(`Online TTS failed for ${text}, falling back to browser.`);
            speakBrowserTTS(text, lang, cleanup);
        };

        // Timeout 3s
        setTimeout(() => {
             if (audio.readyState === 0 && !hasResolved) {
                 audio.pause();
                 audio.onerror?.(new Event('timeout'));
             }
        }, 3000);

        audio.play().catch(e => {
            audio.onerror?.(new Event('play_error'));
        });
    });
};

/**
 * Giọng đọc mặc định của trình duyệt (Fallback khi Offline)
 * Cập nhật: Tối ưu hoá việc tìm giọng Nữ Tiếng Việt kể cả khi offline.
 */
const speakBrowserTTS = (text: string, lang: 'vi' | 'en', onEnd: () => void) => {
    if (!('speechSynthesis' in window) || masterVolume < 0.01 || isMuted) {
        onEnd();
        return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Chọn giọng
    const voices = window.speechSynthesis.getVoices();
    let preferredVoice = null;
    
    if (lang === 'vi') {
        // --- LOGIC TÌM GIỌNG OFFLINE TỐT NHẤT ---
        // 1. Cố tìm "Google Tiếng Việt" (Thường có trên Android/Chrome, chất lượng rất giống online)
        preferredVoice = voices.find(v => v.name.includes('Google Tiếng Việt'));
        
        // 2. Nếu không có, tìm "HoaiMy" (Windows) hoặc "Linh" (Apple) - đều là giọng Nữ
        if (!preferredVoice) {
            preferredVoice = voices.find(v => v.name.includes('HoaiMy') || v.name.includes('Linh'));
        }

        // 3. Tìm bất kỳ giọng nào có chữ "Female" hoặc "Nữ" trong tên và là tiếng Việt
        if (!preferredVoice) {
             preferredVoice = voices.find(v => v.lang === 'vi-VN' && (v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('nữ')));
        }

        // 4. Fallback cuối cùng: Bất kỳ giọng tiếng Việt nào (Trừ giọng Nam nếu biết tên)
        if (!preferredVoice) {
            // Cố tránh giọng Nam (An, NamMinh) nếu có lựa chọn khác
            const vnVoices = voices.filter(v => v.lang === 'vi-VN');
            const femaleLikely = vnVoices.filter(v => !v.name.includes('Nam') && !v.name.includes('An'));
            
            preferredVoice = femaleLikely.length > 0 ? femaleLikely[0] : vnVoices[0];
        }
    } else {
        // Tiếng Anh: Ưu tiên Google US Female
        preferredVoice = voices.find(v => v.lang.startsWith('en-US') && v.name.includes('Google')) ||
                         voices.find(v => v.lang.startsWith('en'));
    }

    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.lang = lang === 'vi' ? 'vi-VN' : 'en-US';
    utterance.rate = lang === 'vi' ? 0.9 : 0.8; 
    utterance.pitch = 1.1; // Giọng cao hơn chút cho vui tươi
    
    utterance.volume = masterVolume;

    utterance.onend = onEnd;
    utterance.onerror = onEnd;

    window.speechSynthesis.speak(utterance);
};

export const speakBilingual = async (textVi: string, textEn: string) => {
    if (masterVolume < 0.01 || isMuted) return;
    
    // Play Vietnamese first
    await playOnlineTTS(textVi, 'vi');
    
    // Small delay
    await new Promise(r => setTimeout(r, 300));

    // Play English
    await playOnlineTTS(textEn, 'en');
};

export const speakVietnamese = async (text: string) => {
    if (masterVolume < 0.01 || isMuted) return;
    await playOnlineTTS(text, 'vi');
}

export const speakEnglish = async (text: string) => {
    if (masterVolume < 0.01 || isMuted) return;
    await playOnlineTTS(text, 'en');
}

export const stopSpeaking = () => {
    // 1. Cancel browser speech
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
    // 2. Stop Online Audio (HTMLAudioElement logic doesn't expose global stop, 
    // but the next play call will overlap/replace naturally, 
    // or we can just rely on the fact that rapid clicks are handled by logic)
    // For now, browser cancel is most important for offline fallback.
};


// --- GAME SFX ---

export const playCorrectSound = () => {
  initAudio();
  playTone(N.E4, 'sine', 0.1, 0.2);
  setTimeout(() => playTone(N.C5, 'sine', 0.4, 0.2), 150);
};

export const playIncorrectSound = () => {
  initAudio();
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(150, audioCtx.currentTime);
  osc.frequency.linearRampToValueAtTime(100, audioCtx.currentTime + 0.3);
  
  // Apply Master Volume
  const effectiveVolume = 0.2 * masterVolume;

  gain.gain.setValueAtTime(effectiveVolume, audioCtx.currentTime);
  gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.3);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.3);
};

export const playClickSound = () => {
    initAudio();
    playTone(800, 'sine', 0.05, 0.05);
}

export const playWinMusic = () => {
    initAudio();
    const melody = [N.C4, N.E4, N.G4, N.C5, N.G4, N.C5];
    const times = [0, 150, 300, 450, 600, 800];
    melody.forEach((note, index) => {
        setTimeout(() => playTone(note, 'square', 0.2, 0.1), times[index]);
    });
}

// --- BACKGROUND MUSIC ---

let lastSongIndex = -1;

export const startBackgroundMusic = () => {
    initAudio();
    if (currentBgmInterval) return;

    // Pick a random song distinct from the last one
    let songIndex = Math.floor(Math.random() * PLAYLIST.length);
    while (songIndex === lastSongIndex && PLAYLIST.length > 1) {
        songIndex = Math.floor(Math.random() * PLAYLIST.length);
    }
    lastSongIndex = songIndex;

    const currentSong = PLAYLIST[songIndex];

    let noteIndex = 0;
    let currentTick = 0;
    const TICK_TIME = 150; 

    const playLoop = () => {
        // We still run the loop even if muted (masterVolume 0), so it stays in rhythm,
        // but playTone will just return early if volume is 0.
        if (!audioCtx) return;

        // Loop the specific song
        if (noteIndex >= currentSong.length) {
            noteIndex = 0;
            currentTick = 0;
        }

        const noteData = currentSong[noteIndex];

        if (currentTick === 0 && noteData.n > 0) {
             playTone(noteData.n, 'sine', (noteData.d * TICK_TIME) / 1000 * 0.9, 0.15);
             // Add simple bass harmony
             if (noteIndex % 2 === 0) playTone(noteData.n / 2, 'triangle', 0.1, 0.03);
        }

        currentTick++;

        if (currentTick >= noteData.d) {
            currentTick = 0;
            noteIndex++;
        }
    };

    currentBgmInterval = setInterval(playLoop, TICK_TIME);
};

export const stopBackgroundMusic = () => {
    if (currentBgmInterval) {
        clearInterval(currentBgmInterval);
        currentBgmInterval = null;
    }
};

export const toggleMute = () => {
    isMuted = !isMuted;
    if(isMuted) {
        // Technically stopBackgroundMusic clears interval, but with volume slider we might just silence it.
        // But to respect old API:
        stopBackgroundMusic();
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }
    else startBackgroundMusic();
    return isMuted;
};
