// Curated bright, saturated gradients for card covers, avatars, and highlight thumbs.
// Each one is a CSS linear-gradient string ready to drop into `style={{ background }}`.

export const GRADIENTS: string[] = [
  "linear-gradient(135deg, #FF6A88 0%, #FF99AC 50%, #FFC3A0 100%)",
  "linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)",
  "linear-gradient(135deg, #43E97B 0%, #38F9D7 100%)",
  "linear-gradient(135deg, #FA709A 0%, #FEE140 100%)",
  "linear-gradient(135deg, #A18CD1 0%, #FBC2EB 100%)",
  "linear-gradient(135deg, #FF9A9E 0%, #FAD0C4 100%)",
  "linear-gradient(135deg, #5EE7DF 0%, #B490CA 100%)",
  "linear-gradient(135deg, #F6D365 0%, #FDA085 100%)",
  "linear-gradient(135deg, #84FAB0 0%, #8FD3F4 100%)",
  "linear-gradient(135deg, #667EEA 0%, #764BA2 100%)",
  "linear-gradient(135deg, #F093FB 0%, #F5576C 100%)",
  "linear-gradient(135deg, #30CFD0 0%, #330867 100%)",
  "linear-gradient(135deg, #FF512F 0%, #DD2476 100%)",
  "linear-gradient(135deg, #11998E 0%, #38EF7D 100%)",
  "linear-gradient(135deg, #C471F5 0%, #FA71CD 100%)",
  "linear-gradient(135deg, #FFAFBD 0%, #FFC3A0 100%)",
];

/** Hash a string deterministically into a gradient — same key → same gradient */
export function gradientFor(key: string): string {
  let h = 0;
  for (let i = 0; i < key.length; i++) {
    h = (h * 31 + key.charCodeAt(i)) >>> 0;
  }
  return GRADIENTS[h % GRADIENTS.length];
}
