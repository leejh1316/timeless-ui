import { useEffect, useId, useState } from "react";

interface CircularProgressProps {
  /** 0부터 100까지. 범위를 벗어나면 0이나 100으로 맞춰요. */
  percent: number;
  /**
   * 지름(px).
   * @defaultValue 64
   */
  size?: number;
  /** @defaultValue 8 */
  strokeWidth?: number;
  children?: React.ReactNode;
}

/** 브랜드 그라디언트로 차오르는 원형 진행률. 마운트되면 0에서 `percent`까지 스프링으로 채워요. */
const CircularProgress = ({ percent, size = 64, strokeWidth = 8, children }: CircularProgressProps) => {
  const gradientId = useId();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const safePercent = Math.max(0, Math.min(100, percent));
  const center = size / 2;

  // 처음에는 빈 원을 그리고 다음 프레임에 값을 넣어서, CSS transition이 0부터 채우게 해요.
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(safePercent));
    return () => cancelAnimationFrame(frame);
  }, [safePercent]);

  return (
    <div className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg className="h-full w-full -rotate-90" viewBox={`0 0 ${size} ${size}`} aria-hidden>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-brand-sub-1)" />
            <stop offset="100%" stopColor="var(--color-brand-main)" />
          </linearGradient>
        </defs>
        <circle stroke="var(--color-bg-regular)" strokeWidth={strokeWidth} fill="transparent" r={radius} cx={center} cy={center} />
        <circle
          className="ease-spring-soft transition-[stroke-dashoffset] duration-1000"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={center}
          cy={center}
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (shown / 100) * circumference}
          strokeLinecap="round"
        />
      </svg>
      {children && <div className="absolute inset-0 flex items-center justify-center">{children}</div>}
    </div>
  );
};

export default CircularProgress;
