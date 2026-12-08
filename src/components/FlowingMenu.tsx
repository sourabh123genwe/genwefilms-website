import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";

interface MenuItemData {
  text: string;
  image: string;
}

interface FlowingMenuProps {
  items?: MenuItemData[];
  speed?: number;
  textColor?: string;
  bgColor?: string;
  marqueeTextColor?: string;
  borderColor?: string;
}

interface MenuItemProps extends MenuItemData {
  speed: number;
  textColor: string;
  marqueeTextColor: string;
  borderColor?: string;
  isFirst: boolean;
}

const FlowingMenu: React.FC<FlowingMenuProps> = ({
  items = [],
  speed = 28,
  textColor = "#9ca3af",
  bgColor = "#000000",
  marqueeTextColor = "#000000",
  borderColor = "#1f1f1f",
}) => {
  return (
    <div className="w-full h-full overflow-hidden" style={{ backgroundColor: bgColor }}>
      <nav className="flex flex-col h-full m-0 p-0">
        {items.map((item, idx) => (
          <MenuItem
            key={idx}
            {...item}
            speed={speed}
            textColor={textColor}
            marqueeTextColor={marqueeTextColor}
            borderColor={borderColor}
            isFirst={idx === 0}
          />
        ))}
      </nav>
    </div>
  );
};

const MenuItem: React.FC<MenuItemProps> = ({
  text,
  image,
  speed,
  textColor,
  marqueeTextColor,
  borderColor,
  isFirst,
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const [repetitions, setRepetitions] = useState(4);

  useEffect(() => {
    const calculateRepetitions = () => {
      if (!marqueeInnerRef.current) return;
      const marqueeContent = marqueeInnerRef.current.querySelector(
        ".marquee-part"
      ) as HTMLElement;
      if (!marqueeContent) return;
      const contentWidth = marqueeContent.offsetWidth;
      const viewportWidth = window.innerWidth;
      const needed = Math.ceil(viewportWidth / contentWidth) + 2;
      setRepetitions(Math.max(4, needed));
    };

    // Calculate once on mount (no resize listener to prevent lag)
    calculateRepetitions();
  }, [text, image]);

  useEffect(() => {
    if (!marqueeInnerRef.current) return;
    const marqueeContent = marqueeInnerRef.current.querySelector(
      ".marquee-part"
    ) as HTMLElement;
    if (!marqueeContent) return;
    const contentWidth = marqueeContent.offsetWidth;
    if (contentWidth === 0) return;

    animationRef.current?.kill();

    animationRef.current = gsap.to(marqueeInnerRef.current, {
      x: -contentWidth,
      duration: speed,
      ease: "none",
      repeat: -1,
    });

    return () => {
      animationRef.current?.kill();
    };
  }, [text, image, repetitions, speed]);

  const handleMouseEnter = (ev: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current)
      return;
    const rect = itemRef.current.getBoundingClientRect();
    const topEdgeDist = Math.pow(ev.clientX - rect.left - rect.width / 2, 2) + Math.pow(ev.clientY - rect.top, 2);
    const bottomEdgeDist =
      Math.pow(ev.clientX - rect.left - rect.width / 2, 2) +
      Math.pow(ev.clientY - rect.top - rect.height, 2);
    const edge = topEdgeDist < bottomEdgeDist ? "top" : "bottom";

    // Pause marquee smoothly on hover instead of complex re-animation
    gsap.to(marqueeInnerRef.current, {
      paused: true,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (ev: React.MouseEvent<HTMLDivElement>) => {
    if (!marqueeInnerRef.current) return;
    gsap.to(marqueeInnerRef.current, {
      paused: false,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  return (
    <div
      className="flex-1 relative overflow-hidden text-center"
      ref={itemRef}
      style={{
        borderTop: isFirst ? "none" : `1px solid ${borderColor}`,
      }}
    >
      {/* TEXT (NO LINK NOW) */}
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="flex items-center justify-center h-full uppercase font-semibold text-[4vh] cursor-default select-none"
        style={{ color: textColor }}
      >
        {text}
      </div>

      {/* WHITE STRIP */}
      <div
        className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none translate-y-[101%] backdrop-blur-md"
        ref={marqueeRef}
        style={{ backgroundColor: "rgba(255,255,255,0.92)" }}
      >
        <div className="h-full w-fit flex items-center will-change-transform" ref={marqueeInnerRef}>
          {[...Array(repetitions)].map((_, idx) => (
            <div
              className="marquee-part flex items-center flex-shrink-0"
              key={idx}
            >
              <span className="whitespace-nowrap uppercase text-[4vh] px-[2vw] text-black">
                {text}
              </span>
              <div className="mx-[3vw] flex items-center justify-center">
                <div
                  className="w-[140px] h-[6vh] bg-contain bg-no-repeat bg-center transition duration-500"
                  style={{
                    backgroundImage: `url(${image})`,
                    filter: "drop-shadow(0px 0px 8px rgba(0,0,0,0.15))",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FlowingMenu;
