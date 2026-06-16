import React from 'react';
import { motion, useMotionValue } from 'motion/react';

interface TextHoverEffectProps {
    text: string;
}

export const TextHoverEffect: React.FC<TextHoverEffectProps> = ({ text }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        // Calculate offset relative to the SVG viewbox (600x100)
        const ox = ((e.clientX - rect.left) / rect.width) * 600;
        const oy = ((e.clientY - rect.top) / rect.height) * 100;
        
        x.set(ox);
        y.set(oy);
    };

    return (
        <div 
            onMouseMove={handleMouseMove}
            style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'default',
            }}
        >
            <svg 
                width="100%" 
                height="100%" 
                viewBox="0 0 600 100" 
                preserveAspectRatio="xMidYMid meet"
                style={{ overflow: 'visible' }}
            >
                <defs>
                    <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#102C57" />
                        <stop offset="100%" stopColor="#3ca2fa" />
                    </linearGradient>
                    <mask id="textMask">
                        <motion.circle
                            cx={x}
                            cy={y}
                            r="60"
                            fill="white"
                            style={{ filter: 'blur(15px)' }}
                        />
                    </mask>
                </defs>
                
                {/* Background Shadow Text */}
                <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="52"
                    fontWeight="900"
                    fill="none"
                    stroke="rgba(16, 44, 87, 0.05)"
                    strokeWidth="0.5"
                    style={{ textTransform: 'uppercase', letterSpacing: '0.2em' }}
                >
                    {text}
                </text>

                {/* Masked Colored Text */}
                <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fontSize="52"
                    fontWeight="900"
                    fill="url(#textGradient)"
                    stroke="none"
                    mask="url(#textMask)"
                    style={{ textTransform: 'uppercase', letterSpacing: '0.2em' }}
                >
                    {text}
                </text>
            </svg>
        </div>
    );
};

export const FooterBackgroundGradient: React.FC = () => {
    return (
        <div 
            style={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
            }}
        >
            <div 
                style={{
                    position: 'absolute',
                    bottom: '-20%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '100%',
                    height: '100%',
                    background: 'radial-gradient(circle at 50% 100%, rgba(16,44,87,0.1), transparent 70%)',
                }}
            />
        </div>
    );
};
