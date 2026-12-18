/* How scrolling maps to the camera's trip on the home page. Plain numbers, no 3D,
   so the prerendered text can use it without loading the 3D library. */
export const STOPS = 5                          // the number of flights; stops are 0..5
export const SIDE = [0, 1, -1, 1, -1, 0]        // where the glass sits on screen: 1 right, -1 left

/* where the text of each stop sits on a wide screen: across from the glass */
export const PANEL_SIDE = SIDE.map(s => (s > 0 ? 'l' : 'r'))

/* scroll: each flight takes T screen heights, then the camera rests DW screen heights at the stop */
export const T = 1.3, DW = 0.55
export const stopAt = k => (k <= 0 ? 0 : (k - 1) * (T + DW) + T + DW * 0.35)
export function scrollToU(s) {
  const seg = T + DW
  const k = Math.min(Math.floor(s / seg), STOPS - 1)
  const r = s - k * seg
  if (r >= T) return Math.min(k + 1, STOPS)
  const x = r / T
  return k + x * x * (3 - 2 * x)
}

