/** Shared motion variants. Headings are never clipped or masked:
 *  only opacity + a small rise, fast, so they are fully visible on
 *  first paint. (AW Media's own hero clips its heading on first
 *  paint — that bug is deliberately NOT recreated.) */
export const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
};

export const EASE_OUT = "easeOut" as const;
