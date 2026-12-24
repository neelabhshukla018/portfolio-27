// Clean calligraphic stroke paths for the animated handwritten word "Portfolio."
// ViewBox: 0 0 540 135 — crafted so the fountain pen nib traces naturally left-to-right.
export const PORTFOLIO_STROKES: Array<{ id: string; d: string; duration: number; delay: number }> = [
  // P stem + bowl
  {
    id: "stroke-P-stem",
    d: "M 28 104 C 31 78, 35 48, 39 24",
    duration: 280,
    delay: 0,
  },
  {
    id: "stroke-P-bowl",
    d: "M 24 31 C 48 16, 98 16, 102 41 C 105 63, 74 73, 35 67",
    duration: 420,
    delay: 240,
  },
  // o
  {
    id: "stroke-o",
    d: "M 136 56 C 116 56, 104 75, 108 92 C 112 106, 134 106, 146 90 C 156 75, 150 56, 134 57 C 138 68, 148 76, 160 72",
    duration: 380,
    delay: 640,
  },
  // r
  {
    id: "stroke-r",
    d: "M 167 99 C 170 84, 173 68, 175 56 C 174 68, 183 56, 198 57 C 204 58, 204 65, 200 72",
    duration: 260,
    delay: 980,
  },
  // t stem
  {
    id: "stroke-t-stem",
    d: "M 229 22 C 224 48, 217 78, 216 93 C 216 102, 224 103, 236 94",
    duration: 320,
    delay: 1210,
  },
  // f stem + loop
  {
    id: "stroke-f",
    d: "M 278 24 C 266 20, 258 34, 254 58 C 250 82, 246 108, 240 124 C 236 132, 226 128, 231 114",
    duration: 420,
    delay: 1500,
  },
  // o2
  {
    id: "stroke-o2",
    d: "M 304 57 C 285 57, 274 75, 277 92 C 281 106, 302 105, 314 89 C 324 75, 318 57, 303 57 C 308 69, 318 76, 330 71",
    duration: 360,
    delay: 1870,
  },
  // l
  {
    id: "stroke-l",
    d: "M 339 98 C 346 72, 355 42, 360 22 C 362 15, 353 16, 348 28 C 340 48, 335 79, 338 95 C 340 103, 351 101, 363 89",
    duration: 390,
    delay: 2190,
  },
  // i stem
  {
    id: "stroke-i-stem",
    d: "M 378 58 C 374 72, 371 84, 371 94 C 371 102, 381 101, 392 89",
    duration: 210,
    delay: 2540,
  },
  // o3
  {
    id: "stroke-o3",
    d: "M 424 57 C 405 57, 394 75, 397 92 C 401 106, 422 105, 434 89 C 444 75, 438 57, 423 57 C 428 69, 438 75, 452 70",
    duration: 360,
    delay: 2730,
  },
  // t crossbar
  {
    id: "stroke-t-cross",
    d: "M 206 51 C 218 48, 232 46, 245 45",
    duration: 150,
    delay: 3060,
  },
  // f crossbar
  {
    id: "stroke-f-cross",
    d: "M 244 59 C 256 56, 267 55, 278 54",
    duration: 140,
    delay: 3190,
  },
  // i dot
  {
    id: "stroke-i-dot",
    d: "M 383 39 C 384 37, 386 38, 385 40",
    duration: 90,
    delay: 3320,
  },
  // Final period (burnt orange ink punctuation)
  {
    id: "stroke-dot",
    d: "M 464 93 C 464 89, 470 89, 470 93 C 470 97, 464 97, 464 93",
    duration: 120,
    delay: 3420,
  },
  // Subtle expressive flourish underline
  {
    id: "stroke-underline",
    d: "M 42 117 C 148 112, 315 110, 466 113",
    duration: 460,
    delay: 3560,
  },
];

// Graceful handwritten underline path for section headings
export const SECTION_FLOURISH_PATH = "M 2 9 C 42 3, 98 11, 152 6";

// Signature loop used in footer
export const SIGNATURE_PATH =
  "M 8 30 C 16 10, 26 8, 22 28 C 20 34, 34 10, 38 24 C 41 31, 52 14, 58 24 C 63 32, 74 22, 86 20 C 98 18, 114 14, 134 16";

// Shared easing curves matching an editorial, tactile physical feel
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
