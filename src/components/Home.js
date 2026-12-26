import './Home.css';
import { useState, useEffect } from 'react';
import robot from '../img/robot.png';

// text typing help
function TypewriterText({ text, speed = 70, hideCursorOnDone = false }) {
    const [displayedText, setDisplayedText] = useState('');
    const [isDone, setIsDone] = useState(false);

    useEffect(() => {
        let index = 0;
        setDisplayedText('');
        setIsDone(false);
        
        const interval = setInterval(() => {
            index++;
            setDisplayedText(text.slice(0, index));
            if (index >= text.length) {
                clearInterval(interval);
                setIsDone(true);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed]);

    return (
        <span>
            {displayedText}
            {(!hideCursorOnDone || !isDone) && <span className="cursor">_</span>}
        </span>
    );
}

function Home() {
    // animation:
    // 'black' -> 'intro-title' -> 'intro-presents' -> 'hud-1' -> 'hud-2' -> 'hud-fade' -> 'fall' -> 'flash' -> 'robot'
    const [stage, setStage] = useState('black');

    useEffect(() => {
        // time setup (millisec):
        const blackScreenDelay = 1800; // 1. Pause before Nika-studio
        const introDuration = 5600;    // 2. Total Nika-studio + presents duration
        
        const onlySpaceDuration = 4000; // scene with stars - 4 sec
        const readLocationDelay = 7000; //time to read 2 messages

        const introStart = blackScreenDelay;
        // "Nika-studio" (11 chars * 110ms = 1210ms) + 250ms pause before "presents"
        const presentsStart = introStart + 1460; 
        const spaceStart = introStart + introDuration;
        const hud1Start = spaceStart + onlySpaceDuration;
        
        // First message (~53 symbols * 70ms ≈ 3.7 sec) + 2 sec to read = 5700 ms
        const hud2Start = hud1Start + 6000; 
        
        // Second message (~69 symbols * 70ms ≈ 4.8 sec) + 4 sec to read = 8800 ms
        const hudFadeStart = hud2Start + 4800 + readLocationDelay;

        const timers = [
            // Screen saver: line 1 ("Nika-studio")
            setTimeout(() => setStage('intro-title'), introStart),

            // Screen saver: line 2 ("presents")
            setTimeout(() => setStage('intro-presents'), presentsStart),
            
            // we keep on;y sky with stars and meteors
            setTimeout(() => setStage('only-space'), spaceStart),

            // Open space and type FIRST message in 4 sec
            setTimeout(() => setStage('hud-1'), hud1Start),
            
            // Type SECOND message with pause
            setTimeout(() => setStage('hud-2'), hud2Start),
            
            // Hide messages
            setTimeout(() => setStage('hud-fade'), hudFadeStart),
            
            // Falling object
            setTimeout(() => setStage('fall'), hudFadeStart + 1000),
            
            // Bright transformation flash
            setTimeout(() => setStage('flash'), hudFadeStart + 1800),
            
            // Robot
            setTimeout(() => setStage('robot'), hudFadeStart + 2200),
        ];

        return () => timers.forEach(clearTimeout);
    }, []);

    const message1 = "ЛОКАЦИЯ: 22°50′ ю. ш. 67°53′ з. д. (Пустыня Атакама, вулкан Ликанкабур)";
    const message2 = "Самое чистое небо Земли. Внимание: зафиксировано падение звездных осколков!";

    const isIntro = stage === 'black' || stage === 'intro-title' || stage === 'intro-presents';
    const showHud = stage === 'hud-1' || stage === 'hud-2' || stage === 'hud-fade';

    return (
        <div className="justified-text">
            {/* 0 - 1: Black screen and screen saver */}
            {isIntro && (
                <div className="intro-screen">
                    {stage !== 'black' && (
                        <div className="terminal-intro">
                            <div className="intro-title">
                                <TypewriterText text="Nika-studio" speed={110} hideCursorOnDone={true} />
                            </div>
                            
                            {stage === 'intro-presents' && (
                                <div className="intro-presents">
                                    <TypewriterText text="presents" speed={110} />
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Stars and meteors (after intro) */}
            {!isIntro && (
                <div className="space-bg fade-in">
                    <span className="star s1"></span>
                    <span className="star s2"></span>
                    <span className="star s3"></span>
                    <span className="star s4"></span>
                    <span className="star s5"></span>
                    <span className="star s6"></span>
                    <span className="star s7"></span>
                    <span className="star s8"></span>
                    <span className="star s9"></span>
                    <span className="star s10"></span>

                    <span className="meteor m1"></span>
                    <span className="meteor m2"></span>
                    <span className="meteor m3"></span>
                    <span className="meteor m4"></span>

                    {/* Реалистичный рельеф пустыни Атакама (вулкан Ликанкабур) */}
                    <div className="landscape">
                        {/* Мягкое золотисто-голубое свечение у горизонта, как на фото */}
                        <div className="horizon-glow"></div>

                        <svg viewBox="0 0 1440 360" preserveAspectRatio="none" className="mountains-svg">
                            <defs>
                                {/* Основной цвет скалы: глубокий темно-серый андезит/базальт без цветного шума */}
                                <linearGradient id="volcanoBody" x1="25%" y1="0%" x2="80%" y2="100%">
                                    <stop offset="0%" stopColor="#2e313d" />
                                    <stop offset="45%" stopColor="#191a22" />
                                    <stop offset="100%" stopColor="#0d0d12" />
                                </linearGradient>

                                {/* Светлые грани склона (холодный отблеск звездного неба) */}
                                <linearGradient id="starlightRim" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#7a8499" stopOpacity="0.35" />
                                    <stop offset="65%" stopColor="#3c404d" stopOpacity="0.15" />
                                    <stop offset="100%" stopColor="#191a22" stopOpacity="0" />
                                </linearGradient>

                                {/* Глубокие темные ущелья */}
                                <linearGradient id="ridgeShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#07070a" stopOpacity="0.95" />
                                    <stop offset="100%" stopColor="#111117" stopOpacity="0.4" />
                                </linearGradient>

                                {/* Почва пустыни Атакама: приглушенный темно-песочный / умбра */}
                                <linearGradient id="desertGround" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#3d3126" />
                                    <stop offset="30%" stopColor="#241c16" />
                                    <stop offset="100%" stopColor="#0b0908" />
                                </linearGradient>

                                {/* Дальние хребты по краям */}
                                <linearGradient id="sideHills" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#1f212b" />
                                    <stop offset="100%" stopColor="#111117" />
                                </linearGradient>
                            </defs>

                            {/* 1. Дальние горные хребты по бокам */}
                            <path 
                                fill="url(#sideHills)"
                                d="M0,255 L85,248 L175,260 L290,252 L420,268 L1040,265 L1180,255 L1275,232 L1340,218 L1395,235 L1440,228 L1440,360 L0,360 Z" 
                            />

                            {/* 2. Главный центральный вулкан (выше и острее, чтобы красиво смотрелся за роботом) */}
                            <path 
                                fill="url(#volcanoBody)"
                                d="M240,285 Q410,248 525,180 L575,142 L605,125 L635,102 L658,108 L682,78 L702,88 L720,65 L736,74 L754,68 L778,95 L805,108 L838,140 L890,178 Q1005,242 1210,285 L1210,360 L240,360 Z" 
                            />

                            {/* 3. Рельефные светлые гребни слева и темные расщелины */}
                            <path 
                                fill="url(#starlightRim)"
                                d="M682,78 L652,140 L590,205 L495,268 L545,268 L615,205 L672,138 Z" 
                            />
                            <path 
                                fill="url(#starlightRim)"
                                d="M720,65 L702,125 L668,188 L622,255 L652,255 L692,188 L724,122 Z" 
                            />
                            <path 
                                fill="url(#ridgeShadow)"
                                d="M720,65 L698,135 L658,200 L585,265 L635,268 L685,198 L718,130 L736,74 Z" 
                            />
                            <path 
                                fill="url(#ridgeShadow)"
                                d="M754,68 L778,138 L830,205 L915,270 L860,272 L792,202 L750,132 Z" 
                            />
                            <path 
                                fill="#08080c"
                                opacity="0.85"
                                d="M736,74 L728,155 L718,225 L712,280 L738,280 L736,220 L740,150 Z" 
                            />

                            {/* 4. Передний план: пустыня Атакама */}
                            <path 
                                fill="url(#desertGround)"
                                d="M0,275 Q140,262 280,278 T580,285 Q720,292 860,282 T1180,268 Q1310,262 1440,276 L1440,360 L0,360 Z" 
                            />

                            {/* 5. Темные передние барханы */}
                            <path 
                                fill="#0e0b09"
                                opacity="0.92"
                                d="M0,305 Q220,285 450,308 T950,302 T1440,292 L1440,360 L0,360 Z" 
                            />
                        </svg>

                    </div>

                </div>
            )}

            {/* 2: 2 queue messages left up corner */}
            {showHud && (
                <div className={`hud-message ${stage === 'hud-fade' ? 'hud-hidden' : ''}`}>
                    <div className="hud-line-1">
                        <TypewriterText text={message1} speed={70} hideCursorOnDone={true} />
                    </div>
                    
                    {(stage === 'hud-2' || stage === 'hud-fade') && (
                        <div className="hud-line-2">
                            <TypewriterText text={message2} speed={70} />
                        </div>
                    )}
                </div>
            )}

            {/* 3: Falling light ball */}
            {stage === 'fall' && (
                <div className="falling-orb"></div>
            )}

            {/* 4: Flash */}
            {(stage === 'flash' || stage === 'robot') && (
                <div className="transform-flash"></div>
            )}

            {/* 5: Robot */}
            {stage === 'robot' && (
                <div className="robot-container">
                    <img 
                        src={robot} 
                        alt="Robot" 
                        className="robot-appear"
                    />
                </div>
            )}
        </div>
    );
}

export default Home;