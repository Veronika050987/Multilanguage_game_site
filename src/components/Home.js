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

    const message1 = "ЛОКАЦИЯ: 24°37′ ю. ш. 70°24′ з. д. (Пустыня Атакама)";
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
                <div className={`transform-flash ${stage === 'robot' ? 'flash-out' : ''}`}></div>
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