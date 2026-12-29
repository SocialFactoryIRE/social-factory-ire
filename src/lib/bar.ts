import type { CSSProperties } from "react";

/** Sets how full a statistic bar is, in per cent. */
export const bar = (value: number) => ({ "--v": value }) as CSSProperties;
