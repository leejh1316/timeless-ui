import { CSSProperties } from "react";

/**
 * `animate-rise`, `animate-pop`이 차례로 등장하도록 순번을 넘기는 style이에요.
 *
 * @example
 * items.map((item, i) => <li className="animate-rise" style={stagger(i)} />)
 */
export const stagger = (index: number): CSSProperties => ({ "--i": index }) as CSSProperties;
