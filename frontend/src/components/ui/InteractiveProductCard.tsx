"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface InteractiveProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  logoUrl?: string; // Optional logo, will fallback to phone sub-image
  title: string;
  description: string;
  price: string;
  brand?: string;
}

export function InteractiveProductCard({
  className,
  imageUrl,
  logoUrl,
  title,
  description,
  price,
  brand,
  ...props
}: InteractiveProductCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [style, setStyle] = React.useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    const rotateX = (y - height / 2) / (height / 2) * -12;
    const rotateY = (x - width / 2) / (width / 2) * 12;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
      transition: "transform 0.1s ease-out",
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.4s ease-in-out",
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={cn(
        "relative w-full max-w-[340px] aspect-[9/12] rounded-[2rem] bg-brand-dark/20 shadow-premium group cursor-pointer overflow-hidden",
        "transform-style-3d",
        className
      )}
      {...props}
    >
      {/* Ambient Background Layer - Highly blurred and subtle */}
      <img
        src={imageUrl}
        alt=""
        className="absolute inset-0 h-full w-full object-cover rounded-[2rem] opacity-30 select-none"
        style={{ transform: "translateZ(-30px) scale(1.1)", filter: "blur(20px)" }}
        aria-hidden="true"
      />
      
      {/* Premium Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-brand-dark/10 rounded-[2rem]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_70%)]" />

      {/* Main Product Image - Maximized for visibility */}
      <div 
        className="absolute inset-0 flex items-center justify-center p-6 transition-transform duration-500 group-hover:scale-110"
        style={{ transform: "translateZ(40px)" }}
      >
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.5)] transition-all duration-500"
          style={{ 
            maxHeight: "85%",
            marginTop: "0px" 
          }}
        />
      </div>
      
      {/* Absolute Minimal Brand Mark (Top Right) */}
      <div
        className="absolute top-4 right-4 z-20"
        style={{ transform: "translateZ(60px)" }}
      >
        <div className="h-8 w-8 rounded-full border border-white/20 overflow-hidden bg-white/10 backdrop-blur-xl flex items-center justify-center p-1.5 shadow-premium">
           {logoUrl ? (
             <img src={logoUrl} alt="Brand" className="h-full w-full object-contain" />
           ) : (
             <img src={imageUrl} alt="Brand" className="h-full w-full object-contain" />
           )}
        </div>
      </div>

      {/* Unified Compact Info Bar (Bottom) */}
      <div
        className="absolute inset-x-4 bottom-5 z-20 flex flex-col gap-2"
        style={{ transform: "translateZ(80px)" }}
      >
        <div className="flex items-center justify-between backdrop-blur-md bg-white/10 border border-white/20 p-3 rounded-2xl shadow-premium transition-all duration-300 group-hover:bg-white/15">
          <div className="flex flex-col gap-0.5">
            <p className="text-[10px] uppercase font-black text-brand-accent tracking-widest leading-none mb-0.5">{brand || "Brand"}</p>
            <h3 className="text-base font-bold text-white tracking-tight leading-none">{title}</h3>
          </div>
          <div className="flex flex-col items-end">
             <div className="rounded-full bg-brand-accent px-3 py-1 text-xs font-black text-brand-dark shadow-accent-glow">
                {price}
             </div>
          </div>
        </div>

        {/* Minimal Progress Indicator */}
        <div className="flex justify-center gap-1.5 pt-0.5 opacity-40">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className={cn(
                "h-0.5 w-3 rounded-full transition-all duration-300",
                index === 0 ? "bg-brand-accent w-6" : "bg-white/30"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
