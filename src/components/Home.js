import './Home.css';
import { useState, useEffect, useRef } from 'react';
import robot from '../img/robot.png';

// text typing help
function TypewriterText({ text, speed = 70, hideCursorOnDone = false, onComplete }) {
    const [displayedText, setDisplayedText] = useState('');
    const [isDone, setIsDone] = useState(false);

    const onCompleteRef = useRef(onComplete);
    useEffect(() => {
        onCompleteRef.current = onComplete;
    }, [onComplete]);

    useEffect(() => {
        let index = 0;
        setDisplayedText('');
        setIsDone(false);

        if(!text) return;
        
        const interval = setInterval(() => {
            index++;
            setDisplayedText(text.slice(0, index));
            if (index >= text.length) {
                clearInterval(interval);
                setIsDone(true);
                if (onCompleteRef.current) {
                    onCompleteRef.current();
                }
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

const DIALOGUE_SCRIPT = [
    {
        robotCode: `void SayHello() {\n  Console.WriteLine("Привет, землянин!");\n  Console.WriteLine("Я упал со звезды. Кто ты?");\n}`,
        robotSpeech: "Привет, землянин! Я упал со звезды. А кто ты?",
        options: [
            {
                label: "Я исследователь космоса!",
                userCode: `string role = "Исследователь";\nConsole.WriteLine("Я " + role + " космоса!");`,
                userSpeech: "Я исследователь космоса!"
            },
            {
                label: "Я просто гулял и увидел свет.",
                userCode: `bool sawLight = true;\nif (sawLight) {\n  Console.WriteLine("Я увидел яркий свет!");\n}`,
                userSpeech: "Я просто гулял и увидел яркий свет."
            },
            {
                label: "Ого! Настоящий робот!",
                userCode: `int surprise = 100;\nConsole.WriteLine("Ого! Настоящий робот!");`,
                userSpeech: "Ого! Настоящий робот!"
            }
        ]
    },
    {
        robotCode: `void AskHelp() {\n  int energy = 15;\n  Console.WriteLine("Мои батареи разряжены. Поможешь?");\n}`,
        robotSpeech: "Очень приятно! Мои звёздные батареи почти разряжены. Поможешь мне их зарядить?",
        options: [
            {
                label: "Конечно! Что нужно делать?",
                userCode: `bool ready = true;\nConsole.WriteLine("Конечно! Что нужно делать?");`,
                userSpeech: "Конечно! Что нужно делать?"
            },
            {
                label: "А это безопасно?",
                userCode: `string q = "Это безопасно?";\nConsole.WriteLine(q);`,
                userSpeech: "А это безопасно?"
            }
        ]
    }
];

function Home() {
    // animation:
    // 'black' -> 'intro-title' -> 'intro-presents' -> 'hud-1' -> 'hud-2' -> 'hud-fade' -> 'fall' -> 'flash' -> 'robot'
    const [stage, setStage] = useState('black');

    // Dialogue state
    const [dialogueStep, setDialogueStep] = useState(0);
    const [isRobotDoneTyping, setIsRobotDoneTyping] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isUserDoneTyping, setIsUserDoneTyping] = useState(false);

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
            setTimeout(() => setStage('flash'), hudFadeStart + 2100),
            
            // Robot
            setTimeout(() => setStage('robot'), hudFadeStart + 2120),

            // new timer: dialogue start in 1.2 sec after robot appearence
            setTimeout(() => setStage('dialogue'), hudFadeStart + 3300),
        ];

        return () => timers.forEach(clearTimeout);
    }, []);

    const handleOptionClick = (option) => {
        setSelectedOption(option);
        setIsUserDoneTyping(false);
    };

    useEffect(() => {
        if (isUserDoneTyping && selectedOption) {
            const nextTimer = setTimeout(() => {
                if (dialogueStep + 1 < DIALOGUE_SCRIPT.length) {
                    setDialogueStep((prev) => prev + 1);
                    setIsRobotDoneTyping(false);
                    setSelectedOption(null);
                    setIsUserDoneTyping(false);
                }
            }, 2200);

            return () => clearTimeout(nextTimer);
        }
    }, [isUserDoneTyping, selectedOption, dialogueStep]);

    const message1 = "ЛОКАЦИЯ: 22°50′ ю. ш. 67°53′ з. д. (Пустыня Атакама, вулкан Ликанкабур)";
    const message2 = "Самое чистое небо Земли. Внимание: зафиксировано падение звездных осколков!";

    const isIntro = stage === 'black' || stage === 'intro-title' || stage === 'intro-presents';
    const showHud = stage === 'hud-1' || stage === 'hud-2' || stage === 'hud-fade';
    const showRobot = stage === 'robot' || stage === 'dialogue';
    const currentTurn = DIALOGUE_SCRIPT[dialogueStep];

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

                    {/* Realistic relief of the Atacama Desert (Licancabur volcano) */}
                    <div className="landscape">
                        {/* A soft golden‑blue glow near the horizon */}
                        <div className="horizon-glow"></div>

                        <svg viewBox="0 0 1440 360" preserveAspectRatio="none" className="mountains-svg">
                            <defs>
                                {/* The precise outline of the volcano for cropping shadows */}
                                <clipPath id="volcanoClip">
                                    <path d="M180,285 Q310,268 415,235 L475,208 L525,178 L560,152 L582,142 L605,120 L622,124 L644,98 L658,104 L676,82 L690,88 L706,68 L718,74 L732,65 L746,75 L762,70 L780,92 L802,102 L826,126 L860,152 L912,188 L985,226 Q1100,264 1265,286 L1265,360 L180,360 Z" />
                                </clipPath>

                                {/* Delicate volcanic graininess */}
                                <filter id="basaltTexture" x="0%" y="0%" width="100%" height="100%">
                                    <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" seed="8" result="noise" />
                                    <feColorMatrix 
                                        type="matrix" 
                                        values="0.33 0.33 0.33 0 0  
                                                0.33 0.33 0.33 0 0  
                                                0.33 0.33 0.33 0 0  
                                                0    0    0    0.045 0" 
                                        in="noise" 
                                        result="monoNoise" 
                                    />
                                    <feComposite operator="in" in="monoNoise" in2="SourceGraphic" result="clippedNoise" />
                                    <feBlend mode="soft-light" in="SourceGraphic" in2="clippedNoise" />
                                </filter>

                                {/* Soft blur for shadows and haze */}
                                <filter id="slopeBlur" x="-15%" y="-15%" width="130%" height="130%">
                                    <feGaussianBlur stdDeviation="8" />
                                </filter>

                                <filter id="mistBlur" x="-15%" y="-15%" width="130%" height="130%">
                                    <feGaussianBlur stdDeviation="18" />
                                </filter>

                                {/* The main gradient of the rock (neutral graphite without a reddish tint) */}
                                <linearGradient id="realVolcano" x1="25%" y1="0%" x2="78%" y2="100%">
                                    <stop offset="0%" stopColor="#323542" />
                                    <stop offset="35%" stopColor="#1c1d24" />
                                    <stop offset="72%" stopColor="#14151a" />
                                    <stop offset="100%" stopColor="#1b1a1e" />
                                </linearGradient>

                                {/* Soft starlight on the left ridges */}
                                <linearGradient id="starlightGradient" x1="15%" y1="0%" x2="75%" y2="95%">
                                    <stop offset="0%" stopColor="#a6b4cc" stopOpacity="0.22" />
                                    <stop offset="55%" stopColor="#5c6475" stopOpacity="0.08" />
                                    <stop offset="100%" stopColor="#1b1a1e" stopOpacity="0" />
                                </linearGradient>

                                {/* Soft, natural shadows in the hollows of the slope */}
                                <linearGradient id="gullyShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#090a0e" stopOpacity="0.62" />
                                    <stop offset="60%" stopColor="#0e0f14" stopOpacity="0.38" />
                                    <stop offset="100%" stopColor="#14151a" stopOpacity="0.1" />
                                </linearGradient>

                                {/* The soil of the Atacama Desert */}
                                <linearGradient id="atacamaSoil" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#524130" />
                                    <stop offset="28%" stopColor="#2e2319" />
                                    <stop offset="70%" stopColor="#17110d" />
                                    <stop offset="100%" stopColor="#080605" />
                                </linearGradient>

                                {/* The distant ridges on the sides */}
                                <linearGradient id="distantMountains" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#1e212e" />
                                    <stop offset="80%" stopColor="#16151a" />
                                    <stop offset="100%" stopColor="#2b2119" />
                                </linearGradient>
                            </defs>

                            {/* 1. The soft glow of the sky right at the horizon */}
                            <ellipse cx="420" cy="255" rx="580" ry="60" fill="rgba(220, 190, 130, 0.18)" filter="url(#mistBlur)" />
                            <ellipse cx="1060" cy="260" rx="520" ry="50" fill="rgba(160, 178, 205, 0.12)" filter="url(#mistBlur)" />

                            {/* 2. The distant ridges at the edges of the frame */}
                            <path 
                                fill="url(#distantMountains)"
                                d="M0,254 L55,246 L115,251 L185,243 L265,254 L360,262 L1050,262 L1155,252 L1225,238 L1275,224 L1315,214 L1352,222 L1395,215 L1440,224 L1440,360 L0,360 Z" 
                            />

                            {/* 3. The main volcano with natural depressions extending from the very peaks to the base */}
                            <g clipPath="url(#volcanoClip)">
                                {/* Основа горы */}
                                <path 
                                    fill="url(#realVolcano)"
                                    filter="url(#basaltTexture)"
                                    d="M180,285 Q310,268 415,235 L475,208 L525,178 L560,152 L582,142 L605,120 L622,124 L644,98 L658,104 L676,82 L690,88 L706,68 L718,74 L732,65 L746,75 L762,70 L780,92 L802,102 L826,126 L860,152 L912,188 L985,226 Q1100,264 1265,286 L1265,360 L180,360 Z" 
                                />

                                {/* Blended chiaroscuro: each hollow begins at the depression and extends all the way to the ground */}
                                <g filter="url(#slopeBlur)">
                                    {/* The left illuminated ridge (from peak 644.98 downwards) */}
                                    <path 
                                        fill="url(#starlightGradient)"
                                        d="M644,98 L612,155 L545,215 L430,310 L515,310 L595,215 L644,145 Z" 
                                    />
                                    {/* Central illuminated ridge (from peak 706.68 downwards) */}
                                    <path 
                                        fill="url(#starlightGradient)"
                                        d="M706,68 L688,132 L652,205 L590,310 L645,310 L685,205 L708,130 Z" 
                                    />

                                    {/* Shadow hollow from the saddle (690.88) */}
                                    <path 
                                        fill="url(#gullyShadow)"
                                        d="M690,88 L665,155 L615,230 L545,310 L595,310 L650,230 L692,150 Z" 
                                    />
                                    {/* The central hollow from the saddle (718.74) */}
                                    <path 
                                        fill="url(#gullyShadow)"
                                        d="M718,74 L708,150 L692,230 L675,310 L725,310 L722,225 L722,145 Z" 
                                    />
                                    {/* The right hollow from the saddle (746.75) */}
                                    <path 
                                        fill="url(#gullyShadow)"
                                        d="M746,75 L765,150 L805,230 L865,310 L805,310 L768,225 L745,145 Z" 
                                    />
                                    {/* The overall deep shadow of the right slope (from peak 762.70 to the edge) */}
                                    <path 
                                        fill="rgba(8, 9, 13, 0.55)"
                                        d="M762,70 L815,142 L895,215 L1080,310 L920,310 L820,215 L762,135 Z" 
                                    />
                                </g>
                            </g>

                            {/* 4. The foreground of the Atacama desert */}
                            <path 
                                fill="url(#atacamaSoil)"
                                d="M0,272 Q130,258 275,274 T575,282 Q720,288 865,278 T1185,264 Q1315,258 1440,272 L1440,360 L0,360 Z" 
                            />

                            {/* 5. The nearby dark dunes */}
                            <path 
                                fill="#120d0a"
                                d="M0,295 Q180,276 380,300 T820,304 Q1040,282 1240,286 T1440,294 L1440,360 L0,360 Z" 
                            />

                            {/* 5.5 The clear silhouette of a desert tree on the right */}
                            <g className="atacama-tree" transform="translate(1135, 118)">
                                <defs>
                                    {/* Filter for creating a ragged, natural edge on foliage */}
                                    <filter id="foliageEdge" x="-15%" y="-15%" width="130%" height="130%">
                                        <feTurbulence 
                                            type="fractalNoise" 
                                            baseFrequency="0.14" 
                                            numOctaves="4" 
                                            seed="14" 
                                            result="noise" 
                                        />
                                        <feDisplacementMap 
                                            in="SourceGraphic" 
                                            in2="noise" 
                                            scale="9" 
                                            xChannelSelector="R" 
                                            yChannelSelector="G" 
                                        />
                                    </filter>
                                </defs>

                                {/* 1. A gnarled, forked trunk, skeletal and thin branches */}
                                <path
                                    fill="#070504"
                                    d="
                                        M98,180
                                        C99,156 101,136 95,118
                                        C87,102 72,94 46,89
                                        L30,85 L31,82 L49,85
                                        C64,87 75,90 83,95
                                        L70,79 L73,77 L88,92
                                        C93,97 97,102 100,108
                                        C102,94 100,79 94,64
                                        L88,52 L91,51 L98,63
                                        C102,73 105,83 106,94
                                        C110,83 117,72 128,60
                                        L138,51 L140,53 L131,63
                                        C121,74 114,86 111,99
                                        C119,90 132,83 150,78
                                        L168,74 L169,77 L152,82
                                        C137,86 125,92 117,101
                                        L136,96 L137,99 L115,106
                                        C111,112 109,120 110,130
                                        C111,146 113,162 116,180
                                        L107,180
                                        C106,160 105,142 104,127
                                        C102,142 102,160 103,180
                                        Z
                                    "
                                />

                                {/* 2. A thin, light outline along the upper edge of the crown (a reflection of the sky for clarity) */}
                                <g filter="url(#foliageEdge)" fill="#3b435e" opacity="0.55" transform="translate(-1, -1.5)">
                                    <path d="M22,86 C20,66 48,54 74,56 C82,42 114,40 128,53 C154,50 182,63 178,82 C186,92 172,104 150,101 C134,107 108,104 96,98 C78,105 46,105 32,97 C16,96 14,89 22,86 Z" />
                                </g>

                                {/* 3. The main lacy silhouette of the foliage with a ragged edge */}
                                <g filter="url(#foliageEdge)" fill="#090706">
                                    {/* The main crown mass */}
                                    <path d="M22,87 C20,67 48,55 74,57 C82,43 114,41 128,54 C154,51 182,64 178,83 C186,93 172,105 150,102 C134,108 108,105 96,99 C78,106 46,106 32,98 C16,97 14,90 22,87 Z" />
                                    {/* Protruding lateral and upper clusters of branches */}
                                    <ellipse cx="44" cy="76" rx="26" ry="12" />
                                    <ellipse cx="104" cy="52" rx="30" ry="13" />
                                    <ellipse cx="156" cy="75" rx="25" ry="11" />
                                    <ellipse cx="74" cy="92" rx="22" ry="9" />
                                    <ellipse cx="134" cy="91" rx="22" ry="9" />
                                </g>

                                {/* 4. Clear gaps in the night sky inside the crown (the openwork effect is as in the photo) */}
                                <g filter="url(#foliageEdge)" fill="#161438">
                                    <ellipse cx="64" cy="74" rx="7" ry="3.5" />
                                    <ellipse cx="89" cy="63" rx="6" ry="3" />
                                    <ellipse cx="121" cy="65" rx="7.5" ry="3.5" />
                                    <ellipse cx="144" cy="76" rx="6" ry="3" />
                                    <ellipse cx="78" cy="86" rx="5" ry="2.5" />
                                    <ellipse cx="114" cy="84" rx="5.5" ry="2.5" />
                                </g>
                            </g>

                            <path 
                                fill="#080605"
                                d="M0,322 Q320,308 680,325 T1440,315 L1440,360 L0,360 Z" 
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
            {(stage === 'flash' || showRobot) && (
                <div className="transform-flash"></div>
            )}

            {/* 5: Robot + Консоли диалога */}
            {showRobot && (
                <div className="interaction-stage">
                    {/* ЛЕВАЯ КОНСОЛЬ (РОБОТ) */}
                    {stage === 'dialogue' && (
                        <div className="dialogue-console robot-console console-appear">
                            <div className="console-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <span className="console-title">STAR_BOT.cs</span>
                            </div>
                            <div className="console-split-body">
                                <div className="code-pane">
                                    <div className="pane-label">C# СКРИПТ</div>
                                    <pre className="code-block">{currentTurn.robotCode}</pre>
                                </div>
                                <div className="output-pane">
                                    <div className="pane-label">РЕЧЬ РОБОТА</div>
                                    <div className="speech-output">
                                        <TypewriterText
                                            key={`robot-${dialogueStep}`}
                                            text={currentTurn.robotSpeech}
                                            speed={45}
                                            onComplete={() => setIsRobotDoneTyping(true)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ЦЕНТР: РОБОТ */}
                    <div className="robot-container">
                        <img 
                            src={robot} 
                            alt="Robot" 
                            className="robot-appear"
                        />
                    </div>

                    {/* ПРАВАЯ КОНСОЛЬ (ЮЗЕР) */}
                    {stage === 'dialogue' && isRobotDoneTyping && (
                        <div className="dialogue-console user-console console-appear">
                            <div className="console-header">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot green"></span>
                                <span className="console-title">USER_TERMINAL.cs</span>
                            </div>
                            <div className="console-split-body">
                                <div className="code-pane">
                                    <div className="pane-label">C# СКРИПТ</div>
                                    {selectedOption ? (
                                        <pre className="code-block code-fade-in">
                                            {selectedOption.userCode}
                                        </pre>
                                    ) : (
                                        <div className="code-placeholder">
                                            {"// Выбери ответ справа, чтобы создать код..."}
                                        </div>
                                    )}
                                </div>
                                <div className="output-pane">
                                    <div className="pane-label">ТВОЙ ОТВЕТ</div>
                                    {!selectedOption ? (
                                        <div className="options-list">
                                            {currentTurn.options.map((opt, idx) => (
                                                <button
                                                    key={idx}
                                                    className="option-btn"
                                                    onClick={() => handleOptionClick(opt)}
                                                >
                                                    &gt; {opt.label}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="speech-output user-speech">
                                            <TypewriterText
                                                key={`user-${dialogueStep}-${selectedOption.label}`}
                                                text={selectedOption.userSpeech}
                                                speed={45}
                                                onComplete={() => setIsUserDoneTyping(true)}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default Home;