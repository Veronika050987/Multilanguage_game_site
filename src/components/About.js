import './About.css';
import React, { useContext } from 'react';
import { LanguageContext } from './LanguageContext';
import robot from '../img/robot.png';

function About() {
    const { t } = useContext(LanguageContext);

    return (
        <div className="justified-text">
            <div className="space-bg">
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

                <svg className="aurora-svg" viewBox="0 0 1200 600" preserveAspectRatio="none">
                    <defs>
                        {/* Vibrant excitement and gentle dispersal */}
                        <filter id="aurora-alive" x="-25%" y="-25%" width="150%" height="150%">
                            <feTurbulence
                                type="fractalNoise"
                                baseFrequency="0.004 0.012"
                                numOctaves="2"
                                seed="3"
                                result="noise"
                            >
                                <animate
                                    attributeName="baseFrequency"
                                    dur="16s"
                                    values="0.004 0.012; 0.007 0.018; 0.004 0.012"
                                    repeatCount="indefinite"
                                />
                            </feTurbulence>
                            <feDisplacementMap
                                in="SourceGraphic"
                                in2="noise"
                                scale="55"
                                xChannelSelector="R"
                                yChannelSelector="G"
                                result="displaced"
                            />
                            <feGaussianBlur in="displaced" stdDeviation="24" />
                        </filter>

                        {/* Gradient 1: bright emerald -> turquoise -> purple */}
                        <linearGradient id="aurora-grad-1" x1="0%" y1="100%" x2="25%" y2="0%">
                            <stop offset="0%" stopColor="#00ffb3" stopOpacity="0.95" />
                            <stop offset="40%" stopColor="#00e5ff" stopOpacity="0.65" />
                            <stop offset="80%" stopColor="#a855f7" stopOpacity="0.7" />
                            <stop offset="100%" stopColor="#4b0082" stopOpacity="0" />
                        </linearGradient>

                        {/* Gradient 2: mint -> lilac */}
                        <linearGradient id="aurora-grad-2" x1="100%" y1="100%" x2="75%" y2="0%">
                            <stop offset="0%" stopColor="#10b981" stopOpacity="0.9" />
                            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.5" />
                            <stop offset="85%" stopColor="#c084fc" stopOpacity="0.65" />
                            <stop offset="100%" stopColor="#3b0764" stopOpacity="0" />
                        </linearGradient>

                        {/* Gradient 3: soft background glow */}
                        <linearGradient id="aurora-grad-3" x1="50%" y1="100%" x2="50%" y2="0%">
                            <stop offset="0%" stopColor="#34d399" stopOpacity="0.5" />
                            <stop offset="60%" stopColor="#818cf8" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    {/* Background wide glow */}
                    <path
                        className="aurora-wave wave-3"
                        d="M -150,250 C 200,320 600,150 1350,280 L 1350,50 C 650,-20 250,180 -150,100 Z"
                        fill="url(#aurora-grad-3)"
                        filter="url(#aurora-alive)"
                    />

                    {/* The main S‑shaped strip */}
                    <path
                        className="aurora-wave wave-1"
                        d="M -100,90 C 160,130 230,390 490,360 C 710,335 790,130 1300,170 L 1300,45 C 800,15 650,215 450,235 C 230,255 140,25 -100,0 Z"
                        fill="url(#aurora-grad-1)"
                        filter="url(#aurora-alive)"
                    />

                    {/* Counter‑wave on the right */}
                    <path
                        className="aurora-wave wave-2"
                        d="M 420,430 C 670,450 860,250 1280,100 L 1280,5 C 890,145 670,315 420,315 Z"
                        fill="url(#aurora-grad-2)"
                        filter="url(#aurora-alive)"
                    />
                </svg>
            </div>

            <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', margin: '20px 0' }}>
                <img
                    src={robot}
                    alt="Programming illustration"
                    style={{ maxWidth: '100%', height: '330px', borderRadius: '8px' }}
                />
            </div>
        </div>
    );
}

export default About;