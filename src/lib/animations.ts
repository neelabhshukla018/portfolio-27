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

// Calligraphic single-line signature stroke paths for "Neelabh Shukla."
// ViewBox: 0 0 750 128 — crafted for smooth left-to-right fountain pen writing.
export const NEELABH_SHUKLA_STROKES: Array<{
  id: string;
  d: string;
  duration: number;
  delay: number;
}> = [
  // === "Neelabh" (baseline y=92, x-height=54, cap=20) ===
  {
    id: "stroke-N",
    d: "M 12 86 C 10 95 20 94 26 76 C 34 54 40 32 44 20 C 45 36 51 66 60 90 C 68 66 76 38 86 20",
    duration: 400,
    delay: 0,
  },
  {
    id: "stroke-e1",
    d: "M 80 76 C 96 72 112 64 111 56 C 110 50 96 50 88 60 C 80 71 81 89 95 92 C 106 94 118 88 126 76",
    duration: 250,
    delay: 460,
  },
  {
    id: "stroke-e2",
    d: "M 126 75 C 140 72 156 64 155 56 C 154 50 140 50 132 60 C 124 71 125 89 139 92 C 150 94 162 88 170 76",
    duration: 250,
    delay: 700,
  },
  {
    id: "stroke-l1",
    d: "M 170 76 C 180 58 196 30 200 19 C 202 13 193 14 188 26 C 179 46 172 76 174 88 C 176 95 188 94 200 82",
    duration: 320,
    delay: 940,
  },
  {
    id: "stroke-a1",
    d: "M 236 61 C 224 50 208 58 204 74 C 201 87 210 95 222 90 C 232 85 237 70 239 58 C 235 71 232 84 234 90 C 236 95 246 93 257 80",
    duration: 300,
    delay: 1300,
  },
  {
    id: "stroke-b",
    d: "M 257 80 C 268 62 282 32 286 20 C 288 13 279 14 274 26 C 265 48 258 76 262 89 C 266 96 282 95 290 82 C 297 71 293 57 282 57 C 272 57 270 69 279 73 C 288 77 299 73 308 67",
    duration: 370,
    delay: 1590,
  },
  {
    id: "stroke-h1",
    d: "M 308 67 C 318 52 330 30 333 20 C 335 13 326 14 321 26 C 312 48 305 76 305 91 C 311 74 324 56 338 56 C 347 56 346 68 341 79 C 337 88 340 94 350 91 C 358 88 366 82 372 74",
    duration: 360,
    delay: 1950,
  },

  // === "Shukla." (baseline y=92, x-height=54, cap=20) ===
  {
    id: "stroke-S",
    d: "M 448 34 C 448 20 428 16 416 26 C 404 36 409 50 426 57 C 442 64 448 76 436 87 C 423 98 400 95 396 82 C 394 76 400 73 404 77",
    duration: 400,
    delay: 2490,
  },
  {
    id: "stroke-h2",
    d: "M 450 75 C 460 56 472 30 476 20 C 478 13 469 14 464 26 C 455 48 448 76 448 91 C 453 74 465 56 478 56 C 487 56 485 68 481 79 C 477 88 480 94 490 91 C 498 88 504 81 509 72",
    duration: 360,
    delay: 2950,
  },
  {
    id: "stroke-u",
    d: "M 509 72 C 513 64 516 56 516 56 C 511 70 507 83 511 90 C 515 96 528 91 538 74 C 542 66 546 56 546 56 C 541 70 537 84 540 90 C 543 96 554 92 564 78",
    duration: 280,
    delay: 3300,
  },
  {
    id: "stroke-k-stem",
    d: "M 564 78 C 574 59 586 32 590 20 C 592 13 583 14 578 26 C 569 48 562 76 562 91",
    duration: 240,
    delay: 3570,
  },
  {
    id: "stroke-k-loop",
    d: "M 573 76 C 584 62 597 51 605 56 C 611 61 601 75 583 77 C 592 82 596 92 604 92 C 612 92 620 84 626 74",
    duration: 250,
    delay: 3850,
  },
  {
    id: "stroke-l2",
    d: "M 626 74 C 636 56 650 30 654 20 C 656 13 647 14 642 26 C 633 48 627 76 630 88 C 632 95 643 94 654 82",
    duration: 310,
    delay: 4090,
  },
  {
    id: "stroke-a2",
    d: "M 686 61 C 674 50 658 58 654 74 C 651 87 660 95 672 90 C 682 85 687 70 689 58 C 685 71 682 84 684 90 C 686 95 697 93 710 79",
    duration: 300,
    delay: 4440,
  },
  // Accent dot (burnt orange ink punctuation)
  {
    id: "stroke-dot",
    d: "M 721 88 C 721 84.5 726.5 84.5 726.5 88 C 726.5 91.5 721 91.5 721 88",
    duration: 110,
    delay: 4800,
  },
  // Subtle expressive flourish underline
  {
    id: "stroke-underline",
    d: "M 18 111 C 225 104 505 103 728 109",
    duration: 460,
    delay: 4960,
  },
];

// Graceful handwritten underline path for section headings
export const SECTION_FLOURISH_PATH = "M 2 9 C 42 3, 98 11, 152 6";

// Signature loop used in footer
export const SIGNATURE_PATH =
  "M 8 30 C 16 10, 26 8, 22 28 C 20 34, 34 10, 38 24 C 41 31, 52 14, 58 24 C 63 32, 74 22, 86 20 C 98 18, 114 14, 134 16";

// Shared easing curves matching an editorial, tactile physical feel
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
