import { useEffect, useRef, useState } from "react";

/**
 * 숫자가 `target`까지 빠르게 올라가다가 끝에서 느려지는 값을 반환해요.
 *
 * `target`이 바뀌면 지금 보이는 값에서 새 값으로 다시 움직여요.
 * 사용자가 모션 줄이기를 켜 두었으면 바로 `target`을 반환해요.
 *
 * @param duration 움직이는 시간(ms)
 */
export const useCountUp = (target: number, duration = 900) => {
  const [value, setValue] = useState(0);
  const valueRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      valueRef.current = target;
      setValue(target);
      return;
    }
    const from = valueRef.current;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(2, -10 * progress);
      const next = progress === 1 ? target : Math.round(from + (target - from) * eased);
      valueRef.current = next;
      setValue(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
};
