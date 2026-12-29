// First and Data's fictional Port Haven vs. Copper Bay fixture (NFL-2026-01-1).
// x and depth are target coordinates in yards from the snap. Positive x is right.
export const demoPasses = [
  { quarter: 1, clock: "14:14", down: 2, distance: 11, depth: -3, yards: 2, result: "complete", zone: "left", x: -13.83, route: "Screen" },
  { quarter: 1, clock: "13:33", down: 3, distance: 9, depth: 10, yards: 18, result: "complete", zone: "right", x: 15.43, route: "Hitch" },
  { quarter: 1, clock: "12:26", down: 2, distance: 9, depth: 13, yards: 0, result: "incomplete", zone: "middle", x: -0.29, route: "Go" },
  { quarter: 1, clock: "11:59", down: 3, distance: 9, depth: 5, yards: 11, result: "complete", zone: "right", x: 17.72, route: "Crossing" },
  { quarter: 1, clock: "10:52", down: 2, distance: 7, depth: 24, yards: 40, result: "complete", zone: "left", x: -15.37, route: "Go" },
  { quarter: 2, clock: "14:16", down: 2, distance: 3, depth: 34, yards: 0, result: "incomplete", zone: "left", x: -18.66, route: "Go" },
  { quarter: 2, clock: "13:40", down: 3, distance: 3, depth: -3, yards: 0, result: "incomplete", zone: "right", x: 18.55, route: "Screen" },
  { quarter: 2, clock: "13:08", down: 4, distance: 3, depth: 3, yards: 10, result: "complete", zone: "right", x: 9.19, route: "Out" },
  { quarter: 2, clock: "11:22", down: 3, distance: 8, depth: 9, yards: 15, result: "complete", zone: "right", x: 17.71, route: "Hitch" },
  { quarter: 2, clock: "10:16", down: 2, distance: 11, depth: 23, yards: 36, result: "complete", zone: "left", x: -14.19, route: "Go" },
  { quarter: 3, clock: "14:23", down: 2, distance: 5, depth: 2, yards: 2, result: "complete", zone: "right", x: 13.31, route: "Slant" },
  { quarter: 3, clock: "13:41", down: 3, distance: 3, depth: 3, yards: 9, result: "complete", zone: "left", x: -8.55, route: "Slant" },
  { quarter: 3, clock: "12:37", down: 2, distance: 4, depth: 12, yards: 0, result: "incomplete", zone: "left", x: -20.27, route: "Wheel" },
  { quarter: 3, clock: "11:58", down: 3, distance: 4, depth: -1, yards: 5, result: "complete", zone: "middle", x: 1.73, route: "Screen" },
  { quarter: 3, clock: "10:58", down: 2, distance: 2, depth: 31, yards: 0, result: "intercepted", zone: "middle", x: 4.94, route: "Wheel" },
  { quarter: 4, clock: "14:19", down: 2, distance: 8, depth: 2, yards: 0, result: "incomplete", zone: "right", x: 17.63, route: "Crossing" },
  { quarter: 4, clock: "13:42", down: 3, distance: 8, depth: 9, yards: 15, result: "complete", zone: "left", x: -15.75, route: "Slant" },
  { quarter: 4, clock: "12:36", down: 2, distance: 4, depth: 2, yards: 2, result: "complete", zone: "left", x: -16.2, route: "Out" },
  { quarter: 4, clock: "12:09", down: 3, distance: 2, depth: 7, yards: 14, result: "complete", zone: "left", x: -15.48, route: "Slant" },
  { quarter: 4, clock: "10:52", down: 2, distance: 2, depth: 32, yards: 0, result: "intercepted", zone: "left", x: -12.92, route: "Wheel" },
] as const;
