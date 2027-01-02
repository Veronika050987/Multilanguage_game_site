import './Home.css';
import { useState, useEffect, useRef } from 'react';
import robot from '../img/robot.png';
import mouse from '../img/mouse.png';
import typing from '../sounds/typing.flac';
import typewriter from '../sounds/typewriter.mp3';
import mouse_sound from '../sounds/mouse_sound.wav';
import fox_new from '../sounds/fox_new.flac';
import mama from '../sounds/mama.mp3';
import wind from '../sounds/wind.mp3';
import bee from '../sounds/bee.wav';

// text typing help
function TypewriterText({ text, speed = 70, hideCursorOnDone = false, onComplete, soundSrc, volume = 0.5 }) {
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

        if (!text) return;

        //sound initialisation
        let audio = null;
        if (soundSrc) {
            audio = new Audio(soundSrc);
            audio.loop = true;
            audio.volume = volume;// volume from 0.0 till 1.0
            audio.play().catch(() => {
                //error
            });
        }

        const interval = setInterval(() => {
            index++;
            setDisplayedText(text.slice(0, index));
            if (index >= text.length) {
                clearInterval(interval);
                setIsDone(true);

                //stop sound if the page was typed
                if (audio) {
                    audio.pause();
                    audio.currentTime = 0;
                }

                if (onCompleteRef.current) {
                    onCompleteRef.current();
                }
            }
        }, speed);

        return () => {
            clearInterval(interval);
            if (audio) {
                audio.pause();
                audio.currentTime = 0;
            }
        };
    }, [text, speed, soundSrc, volume]);

    return (
        <span>
            {displayedText}
            {(!hideCursorOnDone || !isDone) && <span className="cursor">_</span>}
        </span>
    );
}

// A single one-piece processor board for the entire screen with fragments of a short circuit
function GlitchCircuitBoard() {
    const [sparks, setSparks] = useState([]);

    useEffect(() => {
        // Coordinates of the nodes on the paths around the central button (center 450..950 x 300..500, do not touch)
        const sparkPoints = [
            { x: 180, y: 160, r: 150 },
            { x: 340, y: 240, r: 130 },
            { x: 120, y: 420, r: 170 },
            { x: 290, y: 610, r: 160 },
            { x: 520, y: 120, r: 140 },
            { x: 880, y: 130, r: 150 },
            { x: 1120, y: 210, r: 180 },
            { x: 1060, y: 410, r: 150 },
            { x: 1240, y: 580, r: 170 },
            { x: 920, y: 670, r: 150 },
            { x: 480, y: 680, r: 145 }
        ];

        const triggerShortCircuit = () => {
            const pt = sparkPoints[Math.floor(Math.random() * sparkPoints.length)];
            const id = Date.now() + Math.random();
            const duration = 1100 + Math.floor(Math.random() * 900);

            setSparks((prev) => [...prev.slice(-4), { ...pt, id }]);

            setTimeout(() => {
                setSparks((prev) => prev.filter((item) => item.id !== id));
            }, duration);
        };

        triggerShortCircuit();
        setTimeout(triggerShortCircuit, 250);

        const interval = setInterval(triggerShortCircuit, 550);
        return () => clearInterval(interval);
    }, []);

    // A single, cohesive circuit (wires run from the central processor to the edges of the screen)
    const renderUnifiedBoard = (isLitLayer) => (
        <g>
            {/* The central socket frame around the button */}
            <rect
                x="445"
                y="310"
                width="510"
                height="180"
                rx="22"
                fill="none"
                stroke={isLitLayer ? '#d48aff' : '#581c87'}
                strokeWidth={isLitLayer ? '3' : '2'}
            />
            <rect
                x="432"
                y="297"
                width="536"
                height="206"
                rx="28"
                fill="none"
                stroke={isLitLayer ? '#7af9ff' : '#3b0764'}
                strokeWidth="1.5"
                strokeDasharray="18 10"
            />

            {/* LEFT SIDE OF THE BUS BOARD (from the socket to the left edge) */}
            <g className={isLitLayer ? 'pcb-bus-lit-purple' : 'pcb-bus-base'}>
                <path d="M 432 330 L 340 330 L 260 250 L 0 250" />
                <path d="M 432 346 L 325 346 L 245 266 L 0 266" />
                <path d="M 432 362 L 310 362 L 230 282 L 40 282" />
                <path d="M 432 385 L 220 385 L 160 325 L 0 325" />
                <path d="M 432 405 L 180 405 L 110 475 L 0 475" />
                <path d="M 432 425 L 260 425 L 170 515 L 0 515" />
                <path d="M 432 445 L 290 445 L 200 535 L 60 535" />
                <path d="M 432 465 L 330 465 L 240 555 L 140 655 L 0 655" />
            </g>

            {/* RIGHT SIDE OF THE BUS BOARD (from the socket to the right edge) */}
            <g className={isLitLayer ? 'pcb-bus-lit-purple' : 'pcb-bus-base'}>
                <path d="M 968 330 L 1080 330 L 1160 250 L 1400 250" />
                <path d="M 968 346 L 1095 346 L 1175 266 L 1400 266" />
                <path d="M 968 362 L 1110 362 L 1190 282 L 1350 282" />
                <path d="M 968 385 L 1180 385 L 1250 315 L 1400 315" />
                <path d="M 968 405 L 1220 405 L 1290 475 L 1400 475" />
                <path d="M 968 425 L 1140 425 L 1230 515 L 1400 515" />
                <path d="M 968 445 L 1100 445 L 1190 535 L 1340 535" />
                <path d="M 968 465 L 1060 465 L 1150 555 L 1250 655 L 1400 655" />
            </g>

            {/* up and down busboard */}
            <g className={isLitLayer ? 'pcb-bus-lit-cyan' : 'pcb-bus-base'}>
                <path d="M 520 297 L 520 190 L 430 100 L 430 0" />
                <path d="M 545 297 L 545 175 L 465 95 L 465 0" />
                <path d="M 650 297 L 650 120 L 580 50 L 580 0" />
                <path d="M 760 297 L 760 130 L 840 50 L 840 0" />
                <path d="M 865 297 L 865 180 L 955 90 L 955 0" />
                <path d="M 890 297 L 890 195 L 985 100 L 1400 100" />

                <path d="M 520 503 L 520 610 L 430 700 L 430 800" />
                <path d="M 545 503 L 545 625 L 465 705 L 465 800" />
                <path d="M 670 503 L 670 680 L 600 750 L 600 800" />
                <path d="M 780 503 L 780 660 L 860 740 L 860 800" />
                <path d="M 885 503 L 885 615 L 975 705 L 1400 705" />
            </g>

            {/* ADDITIONAL CORNER HIGHWAYS */}
            <g className={isLitLayer ? 'pcb-bus-lit-cyan' : 'pcb-bus-base'}>
                <path d="M 0 110 L 210 110 L 310 210 L 432 210" />
                <path d="M 0 130 L 195 130 L 295 230 L 432 230" />
                <path d="M 1400 150 L 1180 150 L 1080 250 L 968 250" />
                <path d="M 0 710 L 240 710 L 340 610 L 432 610" />
                <path d="M 1400 740 L 1160 740 L 1060 640 L 968 640" />
            </g>

            {/* BRIGHT NODES, CONTACT RINGS, AND SOLDERING POINTS */}
            <g className={isLitLayer ? 'pcb-nodes-lit' : 'pcb-nodes-dim'}>
                <circle cx="260" cy="250" r="6" />
                <circle cx="340" cy="330" r="5" />
                <circle cx="160" cy="325" r="7" />
                <circle cx="110" cy="475" r="6" />
                <circle cx="170" cy="515" r="5" />
                <circle cx="240" cy="555" r="7" />
                <circle cx="1080" cy="330" r="6" />
                <circle cx="1160" cy="250" r="5" />
                <circle cx="1250" cy="315" r="7" />
                <circle cx="1290" cy="475" r="6" />
                <circle cx="1230" cy="515" r="5" />
                <circle cx="1150" cy="555" r="7" />
                <circle cx="520" cy="190" r="6" />
                <circle cx="865" cy="180" r="6" />
                <circle cx="520" cy="610" r="6" />
                <circle cx="885" cy="615" r="6" />
                <circle cx="210" cy="110" r="5" />
                <circle cx="1180" cy="150" r="5" />

                {/* Hollow contact rings */}
                <circle cx="40" cy="282" r="8" fill="#060212" strokeWidth="2.5" />
                <circle cx="60" cy="535" r="8" fill="#060212" strokeWidth="2.5" />
                <circle cx="1350" cy="282" r="8" fill="#060212" strokeWidth="2.5" />
                <circle cx="1340" cy="535" r="8" fill="#060212" strokeWidth="2.5" />
                <circle cx="650" cy="120" r="8" fill="#060212" strokeWidth="2.5" />
                <circle cx="780" cy="660" r="8" fill="#060212" strokeWidth="2.5" />
            </g>

            {/* RUNNING IMPULSES ON A SINGLE BOARD */}
            {isLitLayer && (
                <g>
                    <path d="M 432 330 L 340 330 L 260 250 L 0 250" className="pcb-flow-pulse purple-flow" />
                    <path d="M 432 405 L 180 405 L 110 475 L 0 475" className="pcb-flow-pulse cyan-flow delay-a" />
                    <path d="M 968 330 L 1080 330 L 1160 250 L 1400 250" className="pcb-flow-pulse purple-flow delay-b" />
                    <path d="M 968 425 L 1140 425 L 1230 515 L 1400 515" className="pcb-flow-pulse cyan-flow" />
                    <path d="M 520 297 L 520 190 L 430 100 L 430 0" className="pcb-flow-pulse cyan-flow delay-a" />
                    <path d="M 885 503 L 885 615 L 975 705 L 1400 705" className="pcb-flow-pulse purple-flow delay-b" />
                </g>
            )}
        </g>
    );

    return (
        <div className="circuit-layer" aria-hidden="true">
            <svg
                viewBox="0 0 1400 800"
                preserveAspectRatio="xMidYMid slice"
                className="unified-pcb-svg"
            >
                <defs>
                    {/* Blurring for organic short circuit sources */}
                    <filter id="shortCircuitBlur" x="-40%" y="-40%" width="180%" height="180%">
                        <feGaussianBlur stdDeviation="32" />
                    </filter>

                    <radialGradient id="sparkGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                        <stop offset="45%" stopColor="#ffffff" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>

                    {/* Маска фрагментов короткого замыкания */}
                    <mask id="shortCircuitMask">
                        <rect width="1400" height="800" fill="#000000" />
                        <g filter="url(#shortCircuitBlur)">
                            {sparks.map((spark) => (
                                <circle
                                    key={spark.id}
                                    cx={spark.x}
                                    cy={spark.y}
                                    r={spark.r}
                                    fill="url(#sparkGradient)"
                                    className="spark-mask-circle"
                                />
                            ))}
                        </g>
                    </mask>
                </defs>

                {/* The board has a deep dark purple background, as shown in the picture */}
                <rect width="1400" height="800" fill="#070314" />

                {/* Layer 1: The entire single board is in a quiet standby mode. */}
                <g opacity="0.34">
                    {renderUnifiedBoard(false)}
                </g>

                {/* Layer 2: Short‑circuit fragments (they flare up sharply, “short‑circuit” and go out) */}
                <g mask="url(#shortCircuitMask)" className="short-circuit-flash-layer">
                    {renderUnifiedBoard(true)}
                </g>
            </svg>
        </div>
    );
}

const DIALOGUE_SCRIPT = {
    start: {
        robotCode: `string name = "Пиксель";\nstring planet = "Матрикс";\nConsole.WriteLine(\n  "Бип-буп! Привет, землянин! " +\n  $"Я робот {name} с далекой " +\n  $"планеты {planet}. А как тебя " +\n  "зовут, или кто ты?"\n);`,
        robotSpeech: "Бип-буп! Привет, землянин! Я робот Пиксель с далекой планеты Матрикс. А как тебя зовут, или кто ты?",
        options: [
            {
                label: "Я юный программист!",
                userCode: `string hero = "программист";\nConsole.WriteLine(\n  $"Я юный {hero}!"\n);`,
                userSpeech: "Я юный программист!",
                nextStep: "react_coder"
            },
            {
                label: "Я исследователь космоса!",
                userCode: `string role = "исследователь";\nConsole.WriteLine(\n  $"Я {role} космоса!"\n);`,
                userSpeech: "Я исследователь космоса!",
                nextStep: "react_explorer"
            },
            {
                label: "Ого! Ты прилетел на звезде?",
                userCode: `bool isStar = true;\nif (isStar) {\n  Console.WriteLine(\n    "Ого! Ты прилетел " +\n    "прямо на звезде?"\n  );\n}`,
                userSpeech: "Ого! Ты прилетел прямо на звезде?",
                nextStep: "react_star"
            }
        ]
    },

    // branch 1: reaction to the programmer
    react_coder: {
        robotCode: `bool lucky = true;\nif (lucky) {\n  Console.WriteLine(\n    "Ух ты, программист! Мне " +\n    "невероятно повезло! При " +\n    "посадке мой компьютер " +\n    "сбился, и я растерял " +\n    "свои программные модули."\n  );\n}`,
        robotSpeech: "Ух ты, программист! Мне невероятно повезло! При посадке мой компьютер сбился, и я растерял свои программные модули.",
        options: [
            {
                label: "Что за модули пропали?",
                userCode: `Console.WriteLine(\n  "Что за модули пропали? " +\n  "Расскажи!"\n);`,
                userSpeech: "Что за модули пропали? Расскажи!",
                nextStep: "ask_help"
            },
            {
                label: "Я помогу всё починить!",
                userCode: `bool canFix = true;\nConsole.WriteLine(\n  "Не переживай, я помогу " +\n  "всё починить!"\n);`,
                userSpeech: "Не переживай, я помогу всё починить!",
                nextStep: "ask_help"
            }
        ]
    },

    // branch 2: Reaction to the explorer
    react_explorer: {
        robotCode: `int courage = 100;\nConsole.WriteLine(\n  "Настоящий исследователь! " +\n  "Значит, ты не боишься тайн! " +\n  "Мой корабль застрял в " +\n  "пустыне Атакама, потому что " +\n  "мой код рассыпался."\n);`,
        robotSpeech: "Настоящий исследователь! Значит, ты не боишься тайн! Мой корабль застрял в пустыне Атакама, потому что мой код рассыпался.",
        options: [
            {
                label: "Как нам собрать твой код?",
                userCode: `Console.WriteLine(\n  "Как нам собрать твой код " +\n  "обратно?"\n);`,
                userSpeech: "Как нам собрать твой код обратно?",
                nextStep: "ask_help"
            },
            {
                label: "А это сложно?",
                userCode: `bool isHard = false;\nConsole.WriteLine(\n  "А это очень сложно?"\n);`,
                userSpeech: "А это очень сложно?",
                nextStep: "ask_help"
            }
        ]
    },

    // branch 3: Reaction to the question about the star
    react_star: {
        robotCode: `string ship = "звёздолёт";\nConsole.WriteLine(\n  "Почти угадал! Это был мой " +\n  $"{ship}, но метеоритный " +\n  "дождь повредил его логику. " +\n  "Без твоей смекалки мне не " +\n  "вернуться на Матрикс!"\n);`,
        robotSpeech: "Почти угадал! Это был мой звёздолёт, но метеоритный дождь повредил его логику. Без твоей смекалки мне не вернуться на Матрикс!",
        options: [
            {
                label: "Конечно, я спасу тебя!",
                userCode: `bool rescue = true;\nConsole.WriteLine(\n  "Конечно, Пиксель! Я помогу " +\n  "тебе улететь домой!"\n);`,
                userSpeech: "Конечно, Пиксель! Я помогу тебе улететь домой!",
                nextStep: "ask_help"
            },
            {
                label: "Что мне нужно делать?",
                userCode: `Console.WriteLine(\n  "Я готов! Что мне нужно " +\n  "делать?"\n);`,
                userSpeech: "Я готов! Что мне нужно делать?",
                nextStep: "ask_help"
            }
        ]
    },

    // General step 3: Use all 3 variables (games, modules, planet) in the text
    ask_help: {
        robotCode: `int games = 3;\nint modules = 0;\nstring planet = "Матрикс";\nConsole.WriteLine(\n  "Чтобы починить корабль, " +\n  $"пройди {games} игры на сайте. " +\n  "За каждую победу ты " +\n  $"получишь {modules + 1} модуль! " +\n  "А в самом конце откроется " +\n  $"тайный дар планеты {planet}!"\n);`,
        robotSpeech: "Чтобы починить корабль, пройди 3 игры на сайте. За каждую победу ты получишь 1 модуль! А в самом конце откроется тайный дар планеты Матрикс!",
        options: [
            {
                label: "Круто! Хочу собрать все модули!",
                userCode: `int target = 3;\nConsole.WriteLine(\n  $"Круто! Я соберу все {target} " +\n  "модуля! Где искать игры?"\n);`,
                userSpeech: "Круто! Я соберу все 3 модуля! Где искать игры?",
                nextStep: "final_guide"
            },
            {
                label: "Что за дар планеты Матрикс?",
                userCode: `string planet = "Матрикс";\nConsole.WriteLine(\n  "Интересно, что за тайный дар " +\n  $"планеты {planet}? Что нужно сделать?"\n);`,
                userSpeech: "Интересно, что за тайный дар планеты Матрикс? Что нужно сделать?",
                nextStep: "final_guide"
            }
        ]
    },

    // Final: Navigate to the “Games” button in the menu
    final_guide: {
        robotCode: `Menu.Click("Игры");\nConsole.WriteLine(\n  "Посмотри наверх, в главное " +\n  "меню сайта! Нажми на кнопку " +\n  "«Игры», собери все три " +\n  "звёздных модуля — и тогда " +\n  "откроется главная тайна!"\n);`,
        robotSpeech: "Посмотри наверх, в главное меню сайта! Нажми на кнопку «Игры», собери все три звёздных модуля — и тогда откроется главная тайна!",
        options: [
            {
                label: "Понял! Иду за первым модулем!",
                userCode: `bool accepted = true;\nConsole.WriteLine(\n  "Понял, Пиксель! Нажимаю на " +\n  "«Игры» и иду за первым модулем!"\n);`,
                userSpeech: "Понял, Пиксель! Нажимаю на «Игры» и иду за первым модулем!",
                nextStep: null
            }
        ]
    }
};

function Home() {
    //button start
    const [hasStarted, setHasStarted] = useState(false);
    // animation:
    // 'black' -> 'intro-title' -> 'intro-presents' -> 'hud-1' -> 'hud-2' -> 'hud-fade' -> 'fall' -> 'flash' -> 'robot'
    const [stage, setStage] = useState('black');

    const [mousePos, setMousePos] = useState({ x: -100, y: -100 });

    // We track mouse movement across the ENTIRE browser window, including the top menu
    useEffect(() => {
        const handleWindowMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleWindowMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleWindowMouseMove);
        };
    }, []);

    // Dialogue state
    const [dialogueStep, setDialogueStep] = useState('start');
    const [showViscacha, setShowViscacha] = useState(false);
    const [isFoxScared, setIsFoxScared] = useState(false);
    const [isRobotDoneTyping, setIsRobotDoneTyping] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isUserDoneTyping, setIsUserDoneTyping] = useState(false);

    useEffect(() => {
        if (!hasStarted) return;
        // time setup (millisec):
        const blackScreenDelay = 800; // 1. Pause before Nika-studio
        const introDuration = 5600;    // 2. Total Nika-studio + presents duration

        const onlySpaceDuration = 4000; // scene with stars - 4 sec

        // 4. 1st message (~95 symbols * 70mc ≈ 6.65 sec) + 2.5 sec to read
        const hud1ReadDuration = 9200;

        const windIntroDuration = 2000;
        const beeDuration = 11000;

        const foxPreSoundDuration = 6000;

        // 5. Time for foxes to cross the screen
        const wildlifeDuration = 15000;

        // 6. 2nd message (~52 symbols * 70ms ≈ 3.65 sec) + 2.5 sec to read
        const hud2ReadDuration = 6200;

        const introStart = blackScreenDelay;
        // "Nika-studio" (11 chars * 110ms = 1210ms) + 250ms pause before "presents"
        const presentsStart = introStart + 1460;
        const spaceStart = introStart + introDuration;
        const hud1Start = spaceStart + onlySpaceDuration;
        const hud1FadeStart = hud1Start + hud1ReadDuration;

        const beeStart = hud1FadeStart + windIntroDuration;

        const foxPreSoundStart = beeStart + beeDuration;
        const wildlifeStart = foxPreSoundStart + foxPreSoundDuration;
        // First message (~53 symbols * 70ms ≈ 3.7 sec) + 2 sec to read = 5700 ms
        const hud2Start = wildlifeStart + wildlifeDuration;
        const hud2FadeStart = hud2Start + hud2ReadDuration;

        const timers = [
            // Screen saver: line 1 ("Nika-studio")
            setTimeout(() => setStage('intro-title'), introStart),

            // Screen saver: line 2 ("presents")
            setTimeout(() => setStage('intro-presents'), presentsStart),

            // we keep on;y sky with stars and meteors
            setTimeout(() => setStage('only-space'), spaceStart),

            // Open space and type FIRST message in 4 sec
            setTimeout(() => setStage('hud-1'), hud1Start),
            setTimeout(() => setStage('hud-1-fade'), hud1FadeStart),

            setTimeout(() => setStage('bee-sound'), beeStart),
            setTimeout(() => setIsFoxScared(true), beeStart + 1200),

            setTimeout(() => setShowViscacha(true), beeStart + 5500),
            setTimeout(() => setShowViscacha(false), wildlifeStart),
            //mama fox
            setTimeout(() => setStage('fox-pre-sound'), foxPreSoundStart),
            //scene with foxes (no messages)
            setTimeout(() => setStage('wildlife'), wildlifeStart),

            // Type SECOND message with pause
            setTimeout(() => setStage('hud-2'), hud2Start),
            setTimeout(() => setStage('hud-2-fade'), hud2FadeStart),

            // Falling object
            setTimeout(() => setStage('fall'), hud2FadeStart + 1000),

            // Bright transformation flash
            setTimeout(() => setStage('flash'), hud2FadeStart + 2100),

            // Robot
            setTimeout(() => setStage('robot'), hud2FadeStart + 2120),

            // new timer: dialogue start in 1.2 sec after robot appearence
            setTimeout(() => setStage('dialogue'), hud2FadeStart + 4500),
        ];

        return () => timers.forEach(clearTimeout);
    }, [hasStarted]);

    // const isFoxesActive = stage === 'hud-1-fade' || stage === 'wildlife';

    // 1. First, the sound of “mama” (before the cubs start running)
    useEffect(() => {
        if (stage !== 'fox-pre-sound') return;

        const audio = new Audio(mama);
        audio.volume = 1;
        audio.play().catch(() => { });

        return () => {
            audio.pause();
            audio.currentTime = 0;
        };
    }, [stage]);

    // 2. Then the fox sound while the cubs are running
    useEffect(() => {
        if (stage !== 'wildlife') return;

        const foxAudio = new Audio(fox_new);
        foxAudio.volume = 0.6;
        foxAudio.play().catch(() => { });

        let mamaAudio = null;
        // 7.5 seconds later (when fox has already played) Turning on mom's call again
        const mamaTimer = setTimeout(() => {
            mamaAudio = new Audio(mama);
            mamaAudio.volume = 1;
            mamaAudio.play().catch(() => { });
        }, 9500);

        return () => {
            clearTimeout(mamaTimer);
            foxAudio.pause();
            foxAudio.currentTime = 0;
            if (mamaAudio) {
                mamaAudio.pause();
                mamaAudio.currentTime = 0;
            }
        };
    }, [stage]);

    const isWindActive =
        stage === 'hud-1-fade' ||
        stage === 'bee-sound' ||
        stage === 'fox-pre-sound' ||
        stage === 'wildlife';

    useEffect(() => {
        if (!isWindActive) return;

        const audio = new Audio(wind);
        audio.volume = 0.35;
        audio.loop = true;
        audio.play().catch(() => { });

        return () => {
            audio.pause();
            audio.currentTime = 0;
        };
    }, [isWindActive]);

    // flyin bee
    useEffect(() => {
        if (stage !== 'bee-sound') return;

        const audio = new Audio(bee);
        audio.volume = 0.2;
        audio.play().catch(() => { });

        const startTime = Date.now();
        const peakTime = 3080; // 28% of 11,000 ms — the moment of maximum proximity to the user
        const totalDuration = 11000;

        const volumeInterval = setInterval(() => {
            const elapsed = Date.now() - startTime;

            if (elapsed <= peakTime) {
                // We gradually increase from 0.2 to 1.0 (maximum in the center of the screen)
                const progress = elapsed / peakTime;
                audio.volume = Math.min(1, 0.2 + progress * 0.8);
            } else if (elapsed <= totalDuration) {
                // We gradually fade from 1.0 to 0.25 as we move away from the tree
                const progress = (elapsed - peakTime) / (totalDuration - peakTime);
                audio.volume = Math.max(0.25, 1 - progress * 0.75);
            } else {
                clearInterval(volumeInterval);
            }
        }, 50);

        return () => {
            clearInterval(volumeInterval);
            audio.pause();
            audio.currentTime = 0;
        };
    }, [stage]);


    const handleOptionClick = (option) => {
        setSelectedOption(option);
        setIsUserDoneTyping(false);
    };

    useEffect(() => {
        if (isUserDoneTyping && selectedOption) {
            const nextTimer = setTimeout(() => {
                if (selectedOption.nextStep) {
                    setDialogueStep(selectedOption.nextStep);
                    setIsRobotDoneTyping(false);
                    setSelectedOption(null);
                    setIsUserDoneTyping(false);
                }
            }, 2200);

            return () => clearTimeout(nextTimer);
        }
    }, [isUserDoneTyping, selectedOption, dialogueStep]);

    const message1 = "ЛОКАЦИЯ: 22°50′ ю. ш. 67°53′ з. д. (Пустыня Атакама, вулкан Ликанкабур)\nСамое чистое небо Земли.";
    const message2 = "Внимание: зафиксировано падение звёздных осколков!";

    const isIntro = stage === 'black' || stage === 'intro-title' || stage === 'intro-presents';
    const showHud1 = stage === 'hud-1' || stage === 'hud-1-fade';
    const showHud2 = stage === 'hud-2' || stage === 'hud-2-fade';
    const showBee = stage === 'bee-sound';
    const showWildlife = stage === 'wildlife';
    const isViscachaScared = stage === 'fox-pre-sound';
    const showSleepingFox =
        stage === 'only-space' ||
        stage === 'hud-1' ||
        stage === 'hud-1-fade' ||
        stage === 'bee-sound';
    const isFoxAwake = (stage === 'hud-1-fade' || stage === 'bee-sound') && !isFoxScared;
    const isFoxScaredByBee = stage === 'bee-sound' && isFoxScared;
    const showMoon =
        stage !== 'black' &&
        stage !== 'intro-title' &&
        stage !== 'intro-presents' &&
        stage !== 'only-space' &&
        stage !== 'hud-1';

    const isMoonSetting =
        stage === 'hud-2' ||
        stage === 'hud-2-fade' ||
        stage === 'fall' ||
        stage === 'flash' ||
        stage === 'robot' ||
        stage === 'dialogue';
    const showRobot = stage === 'robot' || stage === 'dialogue';
    const currentTurn = DIALOGUE_SCRIPT[dialogueStep];
    const isUserConsoleVisible = stage === 'dialogue' && isRobotDoneTyping;
    // const showSpaceCursor = !hasStarted || isUserConsoleVisible;

    const handleStart = () => {
        const audio = new Audio(mouse_sound);
        audio.volume = 0.7;
        audio.play().catch(() => {
            // Ignoring the error if the browser has blocked autoplay
        });

        setHasStarted(true);
    };

    if (!hasStarted) {
        return (
            <div className="justified-text">
                <div className="intro-screen">
                    <GlitchCircuitBoard />
                    <button
                        className="start-protocol-btn"
                        onClick={handleStart}
                    >
                        &gt;&gt; НАЧАТЬ ПУТЕШЕСТВИЕ()
                    </button>
                </div>
                <img
                    src={mouse}
                    alt=""
                    className="space-cursor"
                    style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
                />
            </div>
        );
    }

    return (
        <div className="justified-text">
            {/* 0 - 1: Black screen and screen saver */}
            {isIntro && (
                <div className="intro-screen">
                    {stage !== 'black' && (
                        <div className="terminal-intro">
                            <div className="intro-title">
                                <TypewriterText
                                    text="Nika-studio"
                                    speed={110}
                                    hideCursorOnDone={true}
                                    soundSrc={typing}
                                />
                            </div>

                            {stage === 'intro-presents' && (
                                <div className="intro-presents">
                                    <TypewriterText
                                        text="presents"
                                        speed={110}
                                        soundSrc={typing}
                                    />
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

                        {/* 1.5 The rising and setting moon behind the mountain slope */}
                        {showMoon && (
                            <svg viewBox="0 0 1440 360" preserveAspectRatio="none" className="moon-svg">
                                <defs>
                                    {/* A soft glow without sharp boundaries */}
                                    <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor="#fff8bd" stopOpacity="0.45" />
                                        <stop offset="50%" stopColor="#ffd454" stopOpacity="0.15" />
                                        <stop offset="100%" stopColor="#ffd454" stopOpacity="0" />
                                    </radialGradient>

                                    {/* The main warm lunar gradient */}
                                    <radialGradient id="moonBody" cx="38%" cy="35%" r="65%">
                                        <stop offset="0%" stopColor="#fffef0" />
                                        <stop offset="65%" stopColor="#ffe875" />
                                        <stop offset="92%" stopColor="#f2bf3d" />
                                        <stop offset="100%" stopColor="#d99f26" />
                                    </radialGradient>

                                    {/* The reddish‑orange hue of the setting sun as it approaches the horizon */}
                                    <radialGradient id="moonSunsetGradient" cx="45%" cy="40%" r="60%">
                                        <stop offset="0%" stopColor="#ff9e44" />
                                        <stop offset="65%" stopColor="#e85d1a" />
                                        <stop offset="100%" stopColor="#9e2a08" />
                                    </radialGradient>

                                    {/* Soft spots of the seas without SVG filters */}
                                    <radialGradient id="mariaSoft" cx="50%" cy="50%" r="50%">
                                        <stop offset="0%" stopColor="#9e6514" stopOpacity="0.28" />
                                        <stop offset="70%" stopColor="#9e6514" stopOpacity="0.12" />
                                        <stop offset="100%" stopColor="#9e6514" stopOpacity="0" />
                                    </radialGradient>
                                </defs>

                                <g className={isMoonSetting ? 'moon-set-group' : 'moon-rise-group'}>
                                    {/* Galo */}
                                    <circle cx="545" cy="112" r="85" fill="url(#moonHalo)" />

                                    {/* The main disk of the Moon */}
                                    <circle cx="545" cy="112" r="34" fill="url(#moonBody)" />

                                    {/* Sunset orange-copper layer */}
                                    <circle
                                        className="moon-sunset-overlay"
                                        cx="545"
                                        cy="112"
                                        r="34"
                                        fill="url(#moonSunsetGradient)"
                                    />

                                    {/* Soft moon seas (without filter and clipPath, so that there are no spots on the mountain) */}
                                    <ellipse cx="534" cy="103" rx="11" ry="8" transform="rotate(-15 534 103)" fill="url(#mariaSoft)" />
                                    <ellipse cx="554" cy="106" rx="9" ry="7" transform="rotate(20 554 106)" fill="url(#mariaSoft)" />
                                    <ellipse cx="542" cy="123" rx="12" ry="7" transform="rotate(-8 542 123)" fill="url(#mariaSoft)" />
                                </g>
                            </svg>
                        )}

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

                                                        {/* 5.45 Маленький лисёнок в левой части экрана (по фотореференсам) */}
                            {showSleepingFox && (
                                <g className={`left-fox-wrapper ${isFoxScaredByBee ? 'left-fox-flee-x' : 'left-fox-stay-x'}`}>
                                    <defs>
                                        <linearGradient id="babyFoxFur" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#85695c" />
                                            <stop offset="45%" stopColor="#423336" />
                                            <stop offset="100%" stopColor="#171317" />
                                        </linearGradient>

                                        <linearGradient id="babyFoxBelly" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#d8e0f5" />
                                            <stop offset="65%" stopColor="#6c718a" />
                                            <stop offset="100%" stopColor="#1e1c24" />
                                        </linearGradient>

                                        <filter id="babyFoxFluff" x="-15%" y="-15%" width="130%" height="130%">
                                            <feTurbulence type="fractalNoise" baseFrequency="0.3" numOctaves="3" seed="9" result="noise" />
                                            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.1" xChannelSelector="R" yChannelSelector="G" />
                                        </filter>
                                    </defs>

                                    {/* ================= ФАЗА 1: СПИТ КАЛАЧИКОМ, УТКНУВ НОСИК В ЛАПКУ И ХВОСТ (6 и 7 фото) ================= */}
                                    {!isFoxAwake && !isFoxScaredByBee && (
                                        <g className="sleeping-fox-pose">
                                            {/* Пухленькая спинка (дышит) */}
                                            <g className="fox-breathing-body" filter="url(#babyFoxFluff)">
                                                <ellipse cx="44" cy="30" rx="20" ry="13.5" fill="url(#babyFoxFur)" />
                                                <ellipse cx="42" cy="32" rx="12" ry="7.5" fill="url(#babyFoxBelly)" opacity="0.4" />
                                            </g>

                                            {/* Округлый лобик, короткий носик и небольшие треугольные ушки с тёмной каймой */}
                                            <g filter="url(#babyFoxFluff)">
                                                <path
                                                    fill="url(#babyFoxFur)"
                                                    d="M17,29 C18,22 27,20 33,25 C37,29 36,37 29,39 L16,38 C13,36 14,32 17,29 Z"
                                                />
                                                {/* Светлые щёчки */}
                                                <path
                                                    fill="url(#babyFoxBelly)"
                                                    opacity="0.9"
                                                    d="M15,35 C19,38 27,39 32,35 C27,34 20,34 15,35 Z"
                                                />
                                                {/* Небольшие лисьи ушки с тёмной окантовкой */}
                                                <polygon points="23,23 24,14 30,22" fill="#141218" />
                                                <polygon points="28,24 32,14 36,24" fill="url(#babyFoxFur)" />
                                                <polygon points="30.5,17.5 32,14 33.5,17.5" fill="#0d0c10" />
                                            </g>

                                            {/* Тёмная передняя лапка, в которую уткнут носик (как на 7-м фото) */}
                                            <path fill="#141217" d="M12,37 C17,36 23,37 26,40 L12,41 Z" />
                                            {/* Закрытый глаз и носик */}
                                            <path d="M18,31 Q21,33.5 24,31" fill="none" stroke="#07080c" strokeWidth="1.4" strokeLinecap="round" />
                                            <circle cx="14.5" cy="36.5" r="1.3" fill="#050508" />

                                            {/* Пушистый хвостик с белым кончиком обнимает спинку */}
                                            <g className="fox-breathing-tail" filter="url(#babyFoxFluff)">
                                                <path
                                                    fill="url(#babyFoxFur)"
                                                    d="M62,31 C66,40 53,45 35,44 C26,44 21,41 22,38 C30,37 44,37 55,33 Z"
                                                />
                                                <path fill="#e1e8fc" opacity="0.95" d="M22,38 C20,40 22,43.5 27,43.5 C26,41 26,39 22,38 Z" />
                                            </g>

                                            {/* Лунный свет на спинке */}
                                            <path fill="none" stroke="#c5d2f5" strokeWidth="1.1" opacity="0.65" d="M32,18 C43,15 55,18 61,27" />
                                        </g>
                                    )}

                                    {/* ================= ФАЗА 2: ПРОСНУЛСЯ И СМОТРИТ НА ЛУНУ (4 и 5 фото) ================= */}
                                    {isFoxAwake && (
                                        <g className="waking-fox-pose">
                                            {/* Короткий пушистый хвостик с белой кисточкой сзади */}
                                            <g filter="url(#babyFoxFluff)">
                                                <path fill="url(#babyFoxFur)" d="M28,40 C16,42 9,37 11,31 C13,27 21,32 30,36 Z" />
                                                <path fill="#e1e8fc" opacity="0.95" d="M11,31 C9,34 12,38 16,38 C15,35 15,33 11,31 Z" />
                                            </g>

                                            {/* Пухлое сидящее тельце */}
                                            <g filter="url(#babyFoxFluff)">
                                                <path fill="url(#babyFoxFur)" d="M25,24 C33,20 45,23 47,34 L47,42 L25,42 C23,36 23,29 25,24 Z" />
                                                <path fill="url(#babyFoxBelly)" opacity="0.9" d="M38,23 C44,26 47,33 46,41 L37,41 C37,34 37,28 38,23 Z" />
                                            </g>

                                            {/* Характерные чёрные «носочки» на передних лапках (4 и 5 фото) */}
                                            <path fill="#110f14" d="M41,31 L44,42 L47.5,42 L45,31 Z" />
                                            <path fill="#1b1820" d="M36,32 L38,42 L41.5,42 L39,32 Z" />

                                            {/* Пушистая голова с округлым лобиком и коротким носиком */}
                                            <g className="fox-look-moon-head">
                                                <g filter="url(#babyFoxFluff)">
                                                    <path
                                                        fill="url(#babyFoxFur)"
                                                        d="M28,15 C31,9 41,9 46,13 L54,14 L52,19 C48,23 41,24 34,23 C28,22 26,18 28,15 Z"
                                                    />
                                                    {/* Светлые пушистые щёчки */}
                                                    <path
                                                        fill="url(#babyFoxBelly)"
                                                        opacity="0.95"
                                                        d="M34,19 C41,20 48,19 53,17 L52,19 C47,23 40,24 34,22 Z"
                                                    />
                                                    {/* Небольшие треугольные ушки с тёмным краем */}
                                                    <polygon points="33,12 32,3 38,10" fill="#141218" />
                                                    <polygon points="28,14 25,4 34,11" fill="url(#babyFoxFur)" />
                                                    <polygon points="25,4 26.5,7.5 28.5,6.5" fill="#0c0b0f" />
                                                </g>
                                                <circle cx="44" cy="14.5" r="1.9" fill="#05060a" />
                                                <circle cx="44.5" cy="14" r="0.7" fill="#ffffff" />
                                                <circle cx="53.5" cy="14.5" r="1.3" fill="#050508" />

                                                <path fill="none" stroke="#d6e0fa" strokeWidth="1" opacity="0.7" d="M33,10 C39,10 46,12 53,14" />
                                            </g>
                                        </g>
                                    )}

                                                                        {/* ================= ФАЗА 3: КОСОЛАПЫЙ МАЛЫШ В ТРИ ЧЕТВЕРТИ (1-в-1 с новым фото) ================= */}
                                                                        {/* ================= ФАЗА 3: БЕЖИТ ВЛЕВО КАК НА ПЕРВОМ ФОТО ================= */}
                                    {isFoxScaredByBee && (
                                        <g className="scared-fox-waddle-bounce">
                                            {/* 1. Короткий пушистый хвостик за спинкой с белым кончиком */}
                                            <g filter="url(#babyFoxFluff)">
                                                <path
                                                    fill="url(#babyFoxFur)"
                                                    d="M52,24 C61,22 69,24 73,28 C68,31 60,31 51,28 Z"
                                                />
                                                <path
                                                    fill="#e8eeff"
                                                    opacity="0.95"
                                                    d="M68,25 C70,26 72,27 73,28 C71,30 68,30 67,29 Z"
                                                />
                                            </g>

                                            {/* 2. Задняя лапа, сильно вытянутая назад в толчке (как на 1-м фото) */}
                                            <g className="waddle-hind-leg">
                                                <path
                                                    fill="url(#babyFoxFur)"
                                                    filter="url(#babyFoxFluff)"
                                                    d="M44,25 C53,27 61,30 69,32 L67,36 C58,35 50,32 41,29 Z"
                                                />
                                                <path
                                                    fill="#0d0b10"
                                                    d="M61,30 L70,32 L68,37 L59,35 Z"
                                                />
                                            </g>

                                            {/* 3. Вытянутый вдоль земли пушистый корпус и округлый животик */}
                                            <g filter="url(#babyFoxFluff)">
                                                {/* Пушистый ореол шерсти */}
                                                <path
                                                    fill="#8c96b8"
                                                    opacity="0.3"
                                                    d="M12,21 C15,15 24,15 31,17 C40,15 51,17 57,23 C60,28 57,34 47,36 C36,38 24,37 16,33 C10,30 9,25 12,21 Z"
                                                />
                                                {/* Основное тельце */}
                                                <path
                                                    fill="url(#babyFoxFur)"
                                                    d="M13,22 C16,16 24,16 31,18 C40,16 50,18 56,24 C59,28 56,34 46,35 C35,37 24,36 17,32 C11,29 10,25 13,22 Z"
                                                />
                                                {/* Светлая щёчка и пухлый животик */}
                                                <path
                                                    fill="url(#babyFoxBelly)"
                                                    opacity="0.92"
                                                    d="M5,27 C11,30 18,32 25,31 C32,35 41,36 48,33 C40,31 32,29 24,28 C18,28 11,28 5,27 Z"
                                                />
                                            </g>

                                            {/* 4. Передние лапки: вторая поджата под грудку, первая выставлена далеко вперёд (как на 1-м фото) */}
                                            <path
                                                className="waddle-front-leg-2"
                                                fill="#16131c"
                                                d="M21,29 C18,31 15,32 13,32 L14,35 C17,35 21,34 24,31 Z"
                                            />
                                            <g className="waddle-front-leg-1">
                                                <path
                                                    fill="url(#babyFoxFur)"
                                                    filter="url(#babyFoxFluff)"
                                                    d="M25,28 L18,36 L23,38 L30,29 Z"
                                                />
                                                <path
                                                    fill="#0b090e"
                                                    d="M19,34 L14,41 L19,43 L24,36 Z"
                                                />
                                            </g>

                                            {/* 5. Опущенная вперёд голова с коротким носиком и маленькими ушками */}
                                            <g filter="url(#babyFoxFluff)">
                                                <path
                                                    fill="url(#babyFoxFur)"
                                                    d="M14,21 C9,22 6,24 4,27 C6,29 11,29 16,27 Z"
                                                />
                                                {/* Маленькие треугольные ушки */}
                                                <polygon points="16,18 17,12 22,17" fill="#141218" />
                                                <polygon points="22,18 26,12 28,18" fill="url(#babyFoxFur)" />
                                                <polygon points="24.5,14.5 26,12 27,15" fill="#0c0b0f" />
                                            </g>
                                            <circle cx="4.5" cy="26.5" r="1.3" fill="#040405" />
                                            <circle cx="12.5" cy="22.8" r="1.8" fill="#05060a" />
                                            <circle cx="12" cy="22.3" r="0.65" fill="#ffffff" />

                                            {/* Лунный свет по спинке */}
                                            <path
                                                fill="none"
                                                stroke="#d6e0fa"
                                                strokeWidth="1.1"
                                                opacity="0.75"
                                                filter="url(#babyFoxFluff)"
                                                d="M15,17 C21,15 27,17 31,18 C40,16 50,18 56,24"
                                            />
                                        </g>
                                    )}
                                </g>
                            )}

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
                                <g className={`tree-crown ${isWindActive ? 'wind-sway' : ''}`}>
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
                            </g>

                            {/* 5.55 A passing bee with a soft night glow */}
                            {showBee && (
                                <g className="atacama-bee">
                                    <defs>
                                        <radialGradient id="beeGlow" cx="50%" cy="50%" r="50%">
                                            <stop offset="0%" stopColor="#ffe58f" stopOpacity="0.95" />
                                            <stop offset="45%" stopColor="#ffaa00" stopOpacity="0.45" />
                                            <stop offset="100%" stopColor="#ffaa00" stopOpacity="0" />
                                        </radialGradient>
                                    </defs>

                                    <g className="bee-track">
                                        <g className="bee-bob">
                                            {/* A soft golden halo around the bee */}
                                            <circle className="bee-glow-circle" cx="0" cy="0" r="18" fill="url(#beeGlow)" />

                                            {/* Fluttering, translucent wings */}
                                            <ellipse
                                                className="bee-wing-back"
                                                cx="-2"
                                                cy="-6"
                                                rx="6"
                                                ry="3"
                                                fill="#dce8ff"
                                                opacity="0.65"
                                            />
                                            <ellipse
                                                className="bee-wing-front"
                                                cx="1"
                                                cy="-5"
                                                rx="7"
                                                ry="3.5"
                                                fill="#ffffff"
                                                opacity="0.85"
                                            />

                                            {/* The silhouette of a bull with light stripes */}
                                            <ellipse cx="0" cy="0" rx="6.5" ry="4" fill="#1a1208" />
                                            <path
                                                d="M-2,-3.5 L-2,3.5 M1.5,-3.8 L1.5,3.8"
                                                stroke="#f5b82e"
                                                strokeWidth="1.4"
                                            />
                                            {/* Head */}
                                            <circle cx="6.5" cy="-0.5" r="2.6" fill="#120c05" />
                                        </g>
                                    </g>
                                </g>
                            )}


                            {/* 5.6 2 foxes */}
                            {showWildlife && (
                                <g className="atacama-wildlife">
                                    <defs>
                                        {/* A volumetric gradient of wool under the starry sky */}
                                        <linearGradient id="foxFurBody" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#35394d" />
                                            <stop offset="28%" stopColor="#1b1a22" />
                                            <stop offset="75%" stopColor="#0f0c0e" />
                                            <stop offset="100%" stopColor="#070506" />
                                        </linearGradient>

                                        {/* Light undercoat (breast, cheeks, gleam of tail) */}
                                        <linearGradient id="foxFurLight" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#7a84a8" />
                                            <stop offset="55%" stopColor="#2c2d3b" />
                                            <stop offset="100%" stopColor="#121014" />
                                        </linearGradient>

                                        {/* Light fluffiness of the fur edge */}
                                        <filter id="furTexture" x="-10%" y="-10%" width="120%" height="120%">
                                            <feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="3" seed="5" result="noise" />
                                            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
                                        </filter>
                                    </defs>


                                    {/* ================= 1st fox ================= */}
                                    <g className="fox-pup-1-track">
                                        <g className="fox-pup-bounce-1">
                                            {/* A long, fluffy tail, extended backward and slightly upward for balance. */}
                                            <g filter="url(#furTexture)">
                                                <path
                                                    fill="url(#foxFurBody)"
                                                    d="M92,35 C112,24 138,24 158,34 C152,43 130,45 94,41 Z"
                                                />
                                                {/* The top of the tail is light in color, and the tip is white (like the fox cub in the photo) */}
                                                <path
                                                    fill="url(#foxFurLight)"
                                                    opacity="0.7"
                                                    d="M95,35 C115,25 138,26 153,33 C136,31 116,32 95,38 Z"
                                                />
                                                <path
                                                    fill="#aebbe0"
                                                    opacity="0.85"
                                                    d="M148,31 C152,32 156,33 158,34 C156,37 152,39 148,39 C149,36 149,33 148,31 Z"
                                                />
                                            </g>

                                            {/* The hind legs have a well‑defined thigh in the phase of powerful propulsion */}
                                            <path
                                                className="pup-hind"
                                                fill="url(#foxFurBody)"
                                                d="M78,42 C87,47 96,53 106,57 L102,62 L88,55 C80,51 74,47 71,43 Z"
                                            />

                                            {/* A slender body stretched out in a jump with a curved back */}
                                            <path
                                                fill="url(#foxFurBody)"
                                                filter="url(#furTexture)"
                                                d="M34,37 C46,28 66,27 84,32 C93,34 97,39 94,44 C88,49 71,49 55,48 C43,47 35,44 34,37 Z"
                                            />

                                            {/* The chest is light in color, and there is underfur on the belly */}
                                            <path
                                                fill="url(#foxFurLight)"
                                                opacity="0.82"
                                                d="M28,42 C36,48 49,50 64,48 C54,44 42,41 33,40 Z"
                                            />

                                            {/* The front legs, thrown forward during a jump */}
                                            <path
                                                className="pup-front"
                                                fill="url(#foxFurBody)"
                                                d="M42,43 C34,47 26,51 18,54 L21,59 C30,56 38,52 46,47 Z"
                                            />

                                            {/* A head extended forward with ears pressed back during running (as in the photo). */}
                                            <path
                                                fill="url(#foxFurBody)"
                                                d="M40,34 C33,29 24,29 17,34 L6,39 L8,43 L22,44 C30,44 36,42 41,38 Z"
                                            />
                                            {/* Light cheeks and lower jaw */}
                                            <path
                                                fill="url(#foxFurLight)"
                                                opacity="0.9"
                                                d="M8,41.5 L22,44 C28,44 33,41.5 35,39 C26,39.5 17,40.5 8,41.5 Z"
                                            />
                                            <circle cx="6.5" cy="40.2" r="1.3" fill="#040405" />
                                            {/* Slanted eye */}
                                            <ellipse cx="20.5" cy="35.5" rx="1.7" ry="1.2" transform="rotate(-10 20.5 35.5)" fill="#05060a" />
                                            <circle cx="20.1" cy="35.1" r="0.55" fill="#d6f0ff" />

                                            {/* The ears are pulled back slightly from the speed */}
                                            <path fill="#14131a" d="M29,31 L27,18 L36,29 Z" />
                                            <path fill="url(#foxFurBody)" d="M34,32 L36,18 L43,31 Z" />
                                            <path fill="#667199" opacity="0.65" d="M35.5,30 L37,21 L41,30 Z" />

                                            {/* The starlight runs along the back, ears, and tail */}
                                            <path
                                                fill="none"
                                                stroke="#aec0f5"
                                                strokeWidth="1.5"
                                                opacity="0.88"
                                                d="M36,19 L42,31 C54,27 72,27 92,34 C112,24 138,24 157,34"
                                            />
                                        </g>
                                    </g>

                                    {/* ================= 2nd fox ================= */}
                                    <g className="fox-pup-2-track">
                                        <g className="fox-pup-bounce-2">
                                            <g filter="url(#furTexture)">
                                                <path
                                                    fill="url(#foxFurBody)"
                                                    d="M92,35 C112,24 138,24 158,34 C152,43 130,45 94,41 Z"
                                                />
                                                <path
                                                    fill="url(#foxFurLight)"
                                                    opacity="0.7"
                                                    d="M95,35 C115,25 138,26 153,33 C136,31 116,32 95,38 Z"
                                                />
                                                <path
                                                    fill="#aebbe0"
                                                    opacity="0.85"
                                                    d="M148,31 C152,32 156,33 158,34 C156,37 152,39 148,39 C149,36 149,33 148,31 Z"
                                                />
                                            </g>
                                            <path
                                                className="pup-hind"
                                                fill="url(#foxFurBody)"
                                                d="M78,42 C87,47 96,53 106,57 L102,62 L88,55 C80,51 74,47 71,43 Z"
                                            />
                                            <path
                                                fill="url(#foxFurBody)"
                                                filter="url(#furTexture)"
                                                d="M34,37 C46,28 66,27 84,32 C93,34 97,39 94,44 C88,49 71,49 55,48 C43,47 35,44 34,37 Z"
                                            />
                                            <path
                                                fill="url(#foxFurLight)"
                                                opacity="0.82"
                                                d="M28,42 C36,48 49,50 64,48 C54,44 42,41 33,40 Z"
                                            />
                                            <path
                                                className="pup-front"
                                                fill="url(#foxFurBody)"
                                                d="M42,43 C34,47 26,51 18,54 L21,59 C30,56 38,52 46,47 Z"
                                            />
                                            <path
                                                fill="url(#foxFurBody)"
                                                d="M40,34 C33,29 24,29 17,34 L6,39 L8,43 L22,44 C30,44 36,42 41,38 Z"
                                            />
                                            <path
                                                fill="url(#foxFurLight)"
                                                opacity="0.9"
                                                d="M8,41.5 L22,44 C28,44 33,41.5 35,39 C26,39.5 17,40.5 8,41.5 Z"
                                            />
                                            <circle cx="6.5" cy="40.2" r="1.3" fill="#040405" />
                                            <ellipse cx="20.5" cy="35.5" rx="1.7" ry="1.2" transform="rotate(-10 20.5 35.5)" fill="#05060a" />
                                            <circle cx="20.1" cy="35.1" r="0.55" fill="#d6f0ff" />
                                            <path fill="#14131a" d="M29,31 L27,18 L36,29 Z" />
                                            <path fill="url(#foxFurBody)" d="M34,32 L36,18 L43,31 Z" />
                                            <path fill="#667199" opacity="0.65" d="M35.5,30 L37,21 L41,30 Z" />
                                            <path
                                                fill="none"
                                                stroke="#aec0f5"
                                                strokeWidth="1.5"
                                                opacity="0.88"
                                                d="M36,19 L42,31 C54,27 72,27 92,34 C112,24 138,24 157,34"
                                            />
                                        </g>
                                    </g>

                                </g>
                            )}

                            <path
                                fill="#080605"
                                d="M0,322 Q320,308 680,325 T1440,315 L1440,360 L0,360 Z"
                            />

                            {/* 5.58 Пустынная вискача Атакамы */}
                            {showViscacha && (
                                <g className={`atacama-viscacha ${isViscachaScared ? 'viscacha-flee-x' : 'viscacha-enter-x'}`}>
                                    <defs>
                                        <linearGradient id="viscachaFur" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#4e5266" />
                                            <stop offset="45%" stopColor="#282630" />
                                            <stop offset="100%" stopColor="#121014" />
                                        </linearGradient>

                                        <linearGradient id="viscachaBelly" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#9aa4c7" />
                                            <stop offset="60%" stopColor="#48495c" />
                                            <stop offset="100%" stopColor="#1b1921" />
                                        </linearGradient>

                                        <filter id="viscachaFluff" x="-15%" y="-15%" width="130%" height="130%">
                                            <feTurbulence
                                                type="fractalNoise"
                                                baseFrequency="0.32"
                                                numOctaves="3"
                                                seed="11"
                                                result="furNoise"
                                            />
                                            <feDisplacementMap
                                                in="SourceGraphic"
                                                in2="furNoise"
                                                scale="2.6"
                                                xChannelSelector="R"
                                                yChannelSelector="G"
                                            />
                                        </filter>
                                    </defs>

                                    <g className={isViscachaScared ? 'viscacha-hop-flee' : 'viscacha-hop-enter'}>

                                        {/* ================= РАКУРС 1: БОКОВОЙ ПРОФИЛЬ (выход и стойка на задних лапках) ================= */}
                                        <g className={isViscachaScared ? 'viscacha-side-hide' : ''}>
                                            {/* Хвост */}
                                            <g className="viscacha-tail" filter="url(#viscachaFluff)">
                                                <path
                                                    fill="url(#viscachaFur)"
                                                    d="M58,36 C74,38 89,34 92,22 C94,14 85,11 80,15 C76,19 81,25 85,22 C84,28 74,32 57,32 Z"
                                                />
                                                <path
                                                    fill="#9aa4c7"
                                                    opacity="0.75"
                                                    d="M88,13 C93,15 94,22 90,27 C88,23 88,18 88,13 Z"
                                                />
                                            </g>

                                            {/* Задние лапы */}
                                            <path
                                                className="viscacha-hind-leg" filter="url(#viscachaFluff)"
                                                fill="url(#viscachaFur)"
                                                d="M44,33 C52,33 58,38 56,43 L36,43 C35,40 39,35 44,33 Z"
                                            />

                                            {/* Туловище и голова */}
                                            <g className="viscacha-torso-group">
                                                {/* Пушистое туловище со светлым подшёрстком */}
                                                <g filter="url(#viscachaFluff)">
                                                    <path
                                                        fill="#7a84a8"
                                                        opacity="0.35"
                                                        d="M20,24 C30,16 49,17 58,27 C62,33 60,42 49,43 L27,43 C19,42 18,31 20,24 Z"
                                                    />
                                                    <path
                                                        fill="url(#viscachaFur)"
                                                        d="M22,25 C31,18 48,19 56,28 C60,33 58,41 48,42 L28,42 C21,41 19,31 22,25 Z"
                                                    />
                                                    <path
                                                        fill="url(#viscachaBelly)"
                                                        opacity="0.85"
                                                        d="M21,31 C23,38 32,42 44,41 C36,38 28,34 24,28 Z"
                                                    />
                                                </g>

                                                <path
                                                    className="viscacha-front-paws"
                                                    fill="#8c96b8"
                                                    d="M24,34 L17,41 L20,42 L27,36 Z"
                                                />

                                                {/* Голова и уши */}
                                                <g className="viscacha-head">
                                                    <g filter="url(#viscachaFluff)">
                                                        <path
                                                            fill="url(#viscachaFur)"
                                                            d="M13,22 C15,17 24,16 29,20 C32,24 30,30 24,31 L14,30 C11,29 11,25 13,22 Z"
                                                        />
                                                        <path
                                                            fill="url(#viscachaBelly)"
                                                            opacity="0.9"
                                                            d="M13,27 C16,30 23,31 27,28 C23,27 17,26 13,27 Z"
                                                        />
                                                    </g>
                                                    <ellipse cx="18.5" cy="22" rx="2" ry="1.5" fill="#06070a" />
                                                    <circle cx="18" cy="21.5" r="0.6" fill="#e6f7ff" />
                                                    <circle cx="12.5" cy="25.5" r="1.1" fill="#0a090d" />
                                                    <path
                                                        stroke="#aebbe0"
                                                        strokeWidth="0.6"
                                                        opacity="0.65"
                                                        fill="none"
                                                        d="M13,26 L5,25 M13,27 L6,28"
                                                    />
                                                    <path fill="#2d2b38" filter="url(#viscachaFluff)" d="M22,18 C21,10 23,4 25,4 C27,4 27,11 25,18 Z" />
                                                    <g className="viscacha-ear-twitch" filter="url(#viscachaFluff)">
                                                        <path fill="url(#viscachaFur)" d="M25,18 C26,10 29,4 31,5 C33,6 31,13 28,19 Z" />
                                                        <path fill="none" stroke="#b8c6eb" strokeWidth="0.9" opacity="0.85" d="M26,17 C27,10 29.5,5 31,5" />
                                                    </g>
                                                </g>

                                                <path fill="none" stroke="#b8c6eb" strokeWidth="1.2" opacity="0.8" filter="url(#viscachaFluff)" d="M25,18 C35,17 48,19 56,28" />
                                            </g>
                                        </g>

                                        {/* ================= РАКУРС 2: ВИД СПЕРЕДИ / АНФАС (пушистый шарик в прыжке) ================= */}
                                        {isViscachaScared && (
                                            <g className="viscacha-front-show">
                                                {/* Поднятый вверх за спиной кончик хвоста */}
                                                <path
                                                    fill="#3a3d52"
                                                    filter="url(#viscachaFluff)"
                                                    d="M36,16 C37,8 43,6 44,12 C45,16 41,19 37,19 Z"
                                                />

                                                {/* Широкие задние лапы по бокам при толчке */}
                                                <path
                                                    className="viscacha-front-hind-legs"
                                                    fill="#1e1c24"
                                                    filter="url(#viscachaFluff)"
                                                    d="M20,34 C15,35 13,40 16,42 L24,42 Z M44,34 C49,35 51,40 48,42 L40,42 Z"
                                                />

                                                {/* Округлое пушистое туловище анфас с подшёрстком */}
                                                <g filter="url(#viscachaFluff)">
                                                    <ellipse cx="32" cy="30" rx="14.5" ry="12" fill="#7a84a8" opacity="0.32" />
                                                    <ellipse cx="32" cy="30" rx="13" ry="11" fill="url(#viscachaFur)" />
                                                    <ellipse cx="32" cy="32" rx="8.5" ry="7.5" fill="url(#viscachaBelly)" opacity="0.9" />
                                                </g>

                                                {/* Передние лапки в прыжке */}
                                                <ellipse className="viscacha-paw-left" cx="25" cy="40" rx="3.2" ry="4.5" fill="#9aa4c7" />
                                                <ellipse className="viscacha-paw-right" cx="39" cy="40" rx="3.2" ry="4.5" fill="#9aa4c7" />

                                                {/* Пушистая голова и щёчки анфас */}
                                                <g filter="url(#viscachaFluff)">
                                                    <ellipse cx="32" cy="21" rx="9.5" ry="8" fill="url(#viscachaFur)" />
                                                    <ellipse cx="27.5" cy="24" rx="3.5" ry="2.5" fill="url(#viscachaBelly)" opacity="0.85" />
                                                    <ellipse cx="36.5" cy="24" rx="3.5" ry="2.5" fill="url(#viscachaBelly)" opacity="0.85" />
                                                </g>

                                                {/* Два больших глаза с лунным бликом */}
                                                <circle cx="27" cy="20" r="1.8" fill="#050608" />
                                                <circle cx="26.5" cy="19.5" r="0.6" fill="#ffffff" />
                                                <circle cx="37" cy="20" r="1.8" fill="#050608" />
                                                <circle cx="36.5" cy="19.5" r="0.6" fill="#ffffff" />

                                                {/* Носик и длинные усы в стороны */}
                                                <ellipse cx="32" cy="23.5" rx="1.6" ry="1.1" fill="#0a090d" />
                                                <path
                                                    stroke="#c5d2f5"
                                                    strokeWidth="0.65"
                                                    opacity="0.75"
                                                    fill="none"
                                                    d="M29,24 L18,22 M29,25 L19,26 M35,24 L46,22 M35,25 L45,26"
                                                />

                                                {/* Два длинных пушистых уха V-образно вверх */}
                                                <g filter="url(#viscachaFluff)">
                                                    <path fill="url(#viscachaFur)" d="M26,15 C22,7 20,2 23,2 C26,2 28,8 29,14 Z" />
                                                    <path fill="none" stroke="#b8c6eb" strokeWidth="0.9" d="M23,2 C21,4 22,9 26,15" />

                                                    <path fill="url(#viscachaFur)" d="M38,15 C42,7 44,2 41,2 C38,2 36,8 35,14 Z" />
                                                    <path fill="none" stroke="#b8c6eb" strokeWidth="0.9" d="M41,2 C43,4 42,9 38,15" />
                                                </g>

                                                {/* Лунный блик на макушке */}
                                                <path fill="none" stroke="#b8c6eb" strokeWidth="1.2" opacity="0.8" filter="url(#viscachaFluff)" d="M25,14 C29,12 35,12 39,14" />
                                            </g>
                                        )}

                                    </g>
                                </g>
                            )}

                        </svg>
                    </div>

                </div>
            )}

            {/* 2.1: First message (location + clear sky) */}
            {showHud1 && (
                <div className={`hud-message ${stage === 'hud-1-fade' ? 'hud-hidden' : ''}`}>
                    <div className="hud-line-1">
                        <TypewriterText
                            text={message1}
                            speed={70}
                            hideCursorOnDone={true}
                            soundSrc={typewriter}
                            volume={1.0}
                        />
                    </div>
                </div>
            )}

            {/* 2.2: Second message (appears AFTER foxes run) */}
            {showHud2 && (
                <div className={`hud-message ${stage === 'hud-2-fade' ? 'hud-hidden' : ''}`}>
                    <div className="hud-line-2">
                        <TypewriterText
                            text={message2}
                            speed={70}
                            soundSrc={typewriter}
                            volume={1.0}
                        />
                    </div>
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

            {/* 5: Robot + dialogu consoles */}
            {showRobot && (
                <div className="interaction-stage">
                    {/* left console (robot) */}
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

                    {/* center: robot */}
                    <div className="robot-container">
                        <img
                            src={robot}
                            alt="Robot"
                            className="robot-appear"
                        />
                    </div>

                    {/* right console (user) */}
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
            {isUserConsoleVisible && (
                <img
                    src={mouse}
                    alt=""
                    className="space-cursor"
                    style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
                />
            )}
        </div>
    );
}

export default Home;