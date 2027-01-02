import React, { useEffect, useRef, useState } from 'react';
import {
  buildPreviewUrl,
  DesignOptionMeta,
  OptionId,
} from './optionsRegistry';

interface DeviceMockupPairProps {
  option: DesignOptionMeta;
  onOpen: (optionId: OptionId) => void;
}

const DESKTOP_W = 1440;
const DESKTOP_H = 900;
const MOBILE_W = 390;
const MOBILE_H = 844;

export const DeviceMockupPair: React.FC<DeviceMockupPairProps> = ({
  option,
  onOpen,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(560);
  const [desktopLoaded, setDesktopLoaded] = useState(false);
  const [mobileLoaded, setMobileLoaded] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = (width: number) => {
      if (width > 0) {
        setStageWidth(width);
      }
    };

    updateWidth(el.getBoundingClientRect().width);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateWidth(entry.contentRect.width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Laptop spans ~91% of stage width (leaving space for the overlapping phone on the right)
  const laptopLidWidth = Math.max(220, stageWidth * 0.9);
  const laptopBezelPadX = Math.max(6, Math.round(laptopLidWidth * 0.022));
  const laptopBezelPadTop = Math.max(10, Math.round(laptopLidWidth * 0.032));
  const laptopBezelPadBottom = Math.max(7, Math.round(laptopLidWidth * 0.022));
  const laptopScreenWidth = laptopLidWidth - laptopBezelPadX * 2;
  const laptopScreenHeight = (laptopScreenWidth * DESKTOP_H) / DESKTOP_W;
  const laptopScale = laptopScreenWidth / DESKTOP_W;
  const laptopLidRadius = Math.max(10, Math.round(laptopLidWidth * 0.028));
  const laptopBaseHeight = Math.max(10, Math.round(laptopLidWidth * 0.028));
  const laptopBaseWidth = laptopLidWidth * 1.09;
  const webcamSize = Math.max(3, Math.round(laptopBezelPadTop * 0.3));

  // Overlapping smartphone on bottom-right corner
  const phoneOuterWidth = Math.max(78, stageWidth * 0.228);
  const phoneBezel = Math.max(3, Math.round(phoneOuterWidth * 0.044));
  const phoneScreenWidth = phoneOuterWidth - phoneBezel * 2;
  const phoneScreenHeight = (phoneScreenWidth * MOBILE_H) / MOBILE_W;
  const phoneScale = phoneScreenWidth / MOBILE_W;
  const phoneOuterRadius = Math.max(14, Math.round(phoneOuterWidth * 0.165));
  const phoneScreenRadius = Math.max(10, phoneOuterRadius - phoneBezel);
  const islandWidth = Math.max(22, Math.round(phoneScreenWidth * 0.31));
  const islandHeight = Math.max(6, Math.round(phoneScreenWidth * 0.088));
  const islandTop = Math.max(4, Math.round(phoneScreenWidth * 0.038));

  const desktopUrl = buildPreviewUrl(option.id, 'desktop');
  const mobileUrl = buildPreviewUrl(option.id, 'mobile');

  const bottomPadding = Math.max(12, Math.round(laptopBaseHeight * 0.85));

  return (
    <div
      ref={stageRef}
      className="relative w-full select-none"
      style={{ paddingBottom: bottomPadding }}
    >
      {/* Desktop Laptop Mockup */}
      <button
        type="button"
        onClick={() => onOpen(option.id)}
        aria-label={`Open ${option.label}: ${option.title} (desktop preview)`}
        className="group relative block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#1F335C] rounded-xl transition-transform duration-300 ease-out hover:-translate-y-0.5"
        style={{ width: laptopBaseWidth, maxWidth: '96%' }}
      >
        <div className="relative flex flex-col items-center">
          {/* Display Lid */}
          <div
            className="relative z-10 overflow-hidden"
            style={{
              width: laptopLidWidth,
              borderTopLeftRadius: laptopLidRadius,
              borderTopRightRadius: laptopLidRadius,
              borderBottomLeftRadius: Math.max(3, Math.round(laptopLidRadius * 0.3)),
              borderBottomRightRadius: Math.max(3, Math.round(laptopLidRadius * 0.3)),
              paddingLeft: laptopBezelPadX,
              paddingRight: laptopBezelPadX,
              paddingTop: laptopBezelPadTop,
              paddingBottom: laptopBezelPadBottom,
              background:
                'linear-gradient(180deg, #25282e 0%, #191b20 45%, #131518 100%)',
              boxShadow:
                'inset 0 1px 0 rgba(255,255,255,0.22), inset 0 0 0 1px rgba(255,255,255,0.06), 0 1px 2px rgba(0,0,0,0.28)',
            }}
          >
            {/* Webcam Dot */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center rounded-full"
              style={{
                top: Math.max(3, Math.round((laptopBezelPadTop - webcamSize) / 2)),
                width: webcamSize + 2,
                height: webcamSize + 2,
                backgroundColor: '#0c0d10',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)',
              }}
            >
              <span
                className="rounded-full"
                style={{
                  width: Math.max(1.5, webcamSize * 0.55),
                  height: Math.max(1.5, webcamSize * 0.55),
                  background:
                    'radial-gradient(circle at 35% 35%, #5b7b9e 0%, #142235 65%, #070a0f 100%)',
                }}
              />
            </div>

            {/* True 1440x900 Desktop Screen */}
            <div
              className="relative overflow-hidden bg-[#eae6de]"
              style={{
                width: laptopScreenWidth,
                height: laptopScreenHeight,
                borderRadius: Math.max(2, Math.round(laptopLidRadius * 0.22)),
                boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.55)',
              }}
            >
              <iframe
                src={desktopUrl}
                title={`${option.label} — ${option.title} desktop preview`}
                loading="eager"
                tabIndex={-1}
                aria-hidden="true"
                onLoad={() => setDesktopLoaded(true)}
                className="pointer-events-none block border-0 transition-opacity duration-500"
                style={{
                  width: DESKTOP_W,
                  height: DESKTOP_H,
                  transform: `scale(${laptopScale})`,
                  transformOrigin: 'top left',
                  opacity: desktopLoaded ? 1 : 0,
                  backgroundColor: '#132645',
                }}
              />
              {/* Subtle glass sheen edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(125deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 36%)',
                }}
              />
            </div>
          </div>

          {/* Tapered Metallic Base */}
          <div
            aria-hidden="true"
            className="relative z-20"
            style={{
              width: '100%',
              height: laptopBaseHeight,
              marginTop: -1,
              borderBottomLeftRadius: Math.max(6, Math.round(laptopBaseHeight * 0.85)),
              borderBottomRightRadius: Math.max(6, Math.round(laptopBaseHeight * 0.85)),
              borderTopLeftRadius: 2,
              borderTopRightRadius: 2,
              background:
                'linear-gradient(180deg, #e5e2dc 0%, #cfc9be 48%, #a6a096 100%)',
              boxShadow:
                'inset 0 1px 0 rgba(255,255,255,0.85), inset 0 -1px 0 rgba(60,55,48,0.28)',
            }}
          >
            {/* Thumb Notch */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2"
              style={{
                width: Math.max(36, Math.round(laptopLidWidth * 0.14)),
                height: Math.max(3, Math.round(laptopBaseHeight * 0.42)),
                borderBottomLeftRadius: 6,
                borderBottomRightRadius: 6,
                background:
                  'linear-gradient(180deg, #8e8980 0%, #b4afa6 100%)',
                boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.28)',
              }}
            />
          </div>

          {/* Soft Ground Shadow under Laptop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full"
            style={{
              bottom: -Math.max(8, Math.round(laptopBaseHeight * 0.72)),
              width: '94%',
              height: Math.max(12, Math.round(laptopBaseHeight * 1.1)),
              background:
                'radial-gradient(ellipse at center, rgba(25,28,34,0.26) 0%, rgba(25,28,34,0.09) 55%, rgba(25,28,34,0) 78%)',
              filter: 'blur(3px)',
            }}
          />
        </div>
      </button>

      {/* Overlapping Smartphone Mockup (bottom-right corner) */}
      <button
        type="button"
        onClick={() => onOpen(option.id)}
        aria-label={`Open ${option.label}: ${option.title} (mobile preview)`}
        className="group absolute right-0 z-30 block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#1F335C] transition-transform duration-300 ease-out hover:-translate-y-1"
        style={{
          bottom: 0,
          width: phoneOuterWidth,
          borderRadius: phoneOuterRadius,
        }}
      >
        {/* Ambient Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            borderRadius: phoneOuterRadius,
            boxShadow:
              '0 22px 38px -12px rgba(15, 20, 28, 0.42), 0 8px 18px -8px rgba(15, 20, 28, 0.28)',
          }}
        />

        {/* Side Hardware Buttons */}
        <span
          aria-hidden="true"
          className="absolute -left-[2px] top-[20%] w-[2px] h-[7%] rounded-l-sm bg-[#2c2e35]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2px] top-[30%] w-[2px] h-[11%] rounded-l-sm bg-[#2c2e35]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[2px] top-[27%] w-[2px] h-[13%] rounded-r-sm bg-[#2c2e35]"
        />

        {/* Dark Titanium Shell */}
        <div
          className="relative overflow-hidden"
          style={{
            padding: phoneBezel,
            borderRadius: phoneOuterRadius,
            background:
              'linear-gradient(155deg, #32353d 0%, #1a1c21 38%, #101216 100%)',
            boxShadow:
              'inset 0 0 0 1px rgba(255,255,255,0.22), inset 0 1px 1px rgba(255,255,255,0.12)',
          }}
        >
          {/* True 390x844 Mobile Screen */}
          <div
            className="relative overflow-hidden bg-[#eae6de]"
            style={{
              width: phoneScreenWidth,
              height: phoneScreenHeight,
              borderRadius: phoneScreenRadius,
            }}
          >
            <iframe
              src={mobileUrl}
              title={`${option.label} — ${option.title} mobile preview`}
              loading="eager"
              tabIndex={-1}
              aria-hidden="true"
              onLoad={() => setMobileLoaded(true)}
              className="pointer-events-none block border-0 transition-opacity duration-500"
              style={{
                width: MOBILE_W,
                height: MOBILE_H,
                transform: `scale(${phoneScale})`,
                transformOrigin: 'top left',
                opacity: mobileLoaded ? 1 : 0,
                backgroundColor: '#132645',
              }}
            />

            {/* Dynamic Island Notch */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-[#090a0c] flex items-center justify-end"
              style={{
                top: islandTop,
                width: islandWidth,
                height: islandHeight,
                paddingRight: Math.max(2, Math.round(islandHeight * 0.25)),
              }}
            >
              <span
                className="rounded-full"
                style={{
                  width: Math.max(2, Math.round(islandHeight * 0.42)),
                  height: Math.max(2, Math.round(islandHeight * 0.42)),
                  background:
                    'radial-gradient(circle at 35% 35%, #4a6585 0%, #101827 70%)',
                }}
              />
            </div>

            {/* Bottom Home Indicator */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-white/80"
              style={{
                bottom: Math.max(3, Math.round(phoneScreenWidth * 0.032)),
                width: Math.round(phoneScreenWidth * 0.36),
                height: Math.max(2, Math.round(phoneScreenWidth * 0.018)),
                boxShadow: '0 0 3px rgba(0,0,0,0.35)',
              }}
            />

            {/* Subtle Glass Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                borderRadius: phoneScreenRadius,
                boxShadow: 'inset 0 0 0 0.5px rgba(255,255,255,0.14)',
              }}
            />
          </div>
        </div>
      </button>
    </div>
  );
};
