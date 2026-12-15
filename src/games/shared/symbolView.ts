// How a reel / scratch symbol is drawn, shared by Classic, Video and Scratch.
export function makeSym(X: boolean) {
  return (g: string) => ({
    g,
    isGem: g === '◆' && !X,
    isOrn: g === '◆' && X,
    isCane: g === 'BAR' && X,
    isGift: g === '$' && X,
    isText: !(g === '◆' || (X && (g === 'BAR' || g === '$'))),
    vSeven: g === '7',
    vStar: g === '★',
    vBar: g === 'BAR' && !X,
    vCoin: g === '$' && !X,
    dark: X ? '#7A5200' : '#3A1E99',
    fs: g === 'BAR' ? 'clamp(13px, 3vw, 24px)' : 'clamp(24px, 6vw, 50px)',
    color:
      g === '◆'
        ? X
          ? '#2F8FE0'
          : '#1E9BE0'
        : g === '7'
          ? X
            ? '#D61F33'
            : '#E0213A'
          : g === '$'
            ? '#119A3A'
            : g === '★'
              ? X
                ? '#D99A00'
                : '#7B4DFF'
              : '#1B2733',
  });
}
