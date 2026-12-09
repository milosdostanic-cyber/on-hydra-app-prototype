import { useEffect, useRef, useState } from 'react';

import { hydraBaseMedium, hydraFontFamilyName, hydraTextStyleToReactCss } from '../../theme/hydraTypography';
import { theme } from '../../ui/antd';
import { useProductPhotoWellBg } from '../productPhotoWell';

export type PartSearchCategoryCard = {
  id: string;
  label: string;
  /** Parts in this category with the search and filters applied. Not shown on the tile; 0 disables it. */
  count: number;
  image: string;
};

type Props = {
  cards: PartSearchCategoryCard[];
  onOpen: (id: string) => void;
  /** V2: the tile whose panel is open. It keeps the blue outline and tells screen readers it is expanded. */
  activeId?: string;
  /** `wide` is the V2 layout: full-width row of 80 px tiles that wrap. Default is the V1 six-in-a-row tiles. */
  variant?: 'compact' | 'wide';
};

/**
 * Motion for opening a level: the new tiles rise 8 px and fade in one after another (30 ms apart), the list below only
 * fades. Both are short (under 300 ms). Nothing moves for people who ask for reduced motion.
 */
export const PART_SEARCH_MOTION_CSS = `
@keyframes part-search-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
@keyframes part-search-fade { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .part-search-rise, .part-search-fade { animation: none !important; } }
`;

/** The six top-level categories fit in one row. Deeper levels use the same row length, so tiles keep their width. */
const TILES_PER_ROW = 6;
/** A name may use up to 3 lines before the tile is made wider. */
const MAX_NAME_LINES = 3;

/** Width of the longest word in `label`: no tile gets narrower than this, so a word is never split. */
function longestWordWidth(label: string, font: string): number {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return 0;
  context.font = font;
  return Math.ceil(Math.max(...label.split(' ').map((word) => context.measureText(word).width)));
}

/**
 * Narrowest text width that keeps `label` on at most `maxLines` lines, measured with the tile's font. Words are never
 * split, so a single long word sets the lower limit.
 */
function narrowestTextWidth(label: string, font: string, maxLines: number): number {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return 0;
  context.font = font;
  const words = label.split(' ');
  const width = (text: string) => context.measureText(text).width;
  const linesAt = (limit: number) => {
    let lines = 1;
    let line = '';
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (line && width(next) > limit) {
        lines += 1;
        line = word;
      } else line = next;
    }
    return lines;
  };
  let low = Math.max(...words.map(width));
  let high = width(label);
  while (high - low > 0.5) {
    const mid = (low + high) / 2;
    if (linesAt(mid) <= maxLines) high = mid;
    else low = mid;
  }
  return Math.ceil(high);
}

/**
 * Changes once `font` has loaded, so widths measured with the fallback font are measured again with Barlow.
 * `document.fonts.status` can already say "loaded" before Barlow is used, so this asks for the font itself.
 */
function useFontLoaded(font: string): boolean {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    let active = true;
    document.fonts?.load(font).then(() => active && setLoaded(true));
    return () => {
      active = false;
    };
  }, [font]);
  return loaded;
}

/**
 * Category tile: a square 60 × 60 photo touching the left, top and bottom edges and the full name, up to 3 lines. There is no
 * chevron, so six tiles fit in one row; the whole tile is the button. White, light shadow; the border turns blue on
 * hover.
 */
function CategoryTile({
  card,
  minWidth,
  flex,
  onOpen,
  wide = false,
  index = 0,
  active,
}: {
  card: PartSearchCategoryCard;
  minWidth: number;
  flex: string;
  onOpen: () => void;
  wide?: boolean;
  /** Position in the level: sets the delay of the enter animation. */
  index?: number;
  /** V2 only. `undefined` on V1, where a tile opens a level instead of a panel. */
  active?: boolean;
}) {
  const { token } = theme.useToken();
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const photoWellBg = useProductPhotoWellBg();
  const empty = card.count === 0;
  // V1: 60 px photo cell. V2 (Figma): 80 px photo cell with a 56 px image, 12 px before the name, name in the link colour.
  const size = token.sizeUnit * (wide ? 20 : 15);
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={empty}
      title={card.label}
      aria-expanded={active}
      className="part-search-rise"
      aria-label={`${card.label}, ${card.count} ${card.count === 1 ? 'part' : 'parts'}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      style={{
        flex,
        minWidth,
        display: 'flex',
        alignItems: 'center',
        minHeight: wide ? size : size + token.lineWidth * 2,
        // V2 tiles sit in a grid of equal columns, so they never need a max width of their own.
        width: wide ? '100%' : undefined,
        gap: wide ? token.paddingSM : undefined,
        padding: 0,
        overflow: 'hidden',
        textAlign: 'start',
        font: 'inherit',
        cursor: empty ? 'not-allowed' : 'pointer',
        opacity: empty ? 0.5 : 1,
        background: token.colorBgContainer,
        // V2 tile is exactly 80 px high (Figma), so its hover border is an inset outline instead of a border.
        border: wide ? 'none' : `${token.lineWidth}px ${token.lineType} ${hover && !empty ? token.colorPrimary : 'transparent'}`,
        outline:
          wide && (active || (hover && !empty))
            ? `${active ? token.lineWidthBold : token.lineWidth}px ${token.lineType} ${token.colorPrimary}`
            : 'none',
        outlineOffset: -(active ? token.lineWidthBold : token.lineWidth),
        borderRadius: token.borderRadiusLG,
        boxShadow: token.boxShadowTertiary,
        // Press: the tile dips to 97 % while the mouse is down. Enter: rises in, staggered by position.
        transform: pressed && !empty ? 'scale(0.97)' : 'none',
        animation: `part-search-rise ${token.motionDurationMid} ${token.motionEaseOut} backwards`,
        animationDelay: `${index * 30}ms`,
        transition: `border-color ${token.motionDurationMid}, transform ${token.motionDurationFast} ${token.motionEaseOut}`,
      }}
    >
      <span
        aria-hidden
        style={{
          flex: 'none',
          width: size,
          height: size,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: photoWellBg,
          borderInlineEnd: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
        }}
      >
        <img
          alt=""
          src={card.image}
          style={{
            width: wide ? token.sizeUnit * 14 : '80%',
            height: wide ? token.sizeUnit * 14 : '80%',
            objectFit: 'contain',
            mixBlendMode: 'multiply',
          }}
        />
      </span>
      <span
        style={{
          ...hydraTextStyleToReactCss(hydraBaseMedium),
          flex: 1,
          minWidth: 0,
          display: 'flex',
          alignItems: 'center',
          paddingInline: wide ? `0 ${token.paddingXS}px` : `${token.paddingXS}px ${token.paddingXXS}px`,
          // V2 name = link colour, same token as the "Browse by Categories" title. `colorLinkHover` is navy in Light
          // (primary-7, close to the Figma navy) and light blue in Dark (primary-3, readable on navy).
          color: wide ? token.colorLinkHover : token.colorText,
          // `balance` splits a 2 or 3-line name into even lines, so no word sits alone on the last line.
          textWrap: 'balance',
        }}
      >
        {card.label}
      </span>
    </button>
  );
}

/**
 * "Browse by Categories" rows: tiles for the categories one level down, six to a row, 8 px apart. In a full row each
 * tile wants the width that keeps its name on 3 lines. When the row is too short for that, the tiles shrink in
 * proportion, never below their longest word, so six tiles always fit in one row and a very long name gets more lines. A short row keeps the width of one sixth
 * of the row. On the last level there is nothing to open, so the page hides the rows.
 */
export function PartSearchCategoryCards({ cards, onOpen, activeId, variant = 'compact' }: Props) {
  const { token } = theme.useToken();
  const gridRef = useRef<HTMLDivElement>(null);
  const [gridWidth, setGridWidth] = useState(0);
  useEffect(() => {
    const element = gridRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setGridWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const font = `${hydraBaseMedium.fontWeight} ${hydraBaseMedium.fontSize}px ${hydraFontFamilyName}`;
  const fontLoaded = useFontLoaded(font);
  // Everything on the tile besides the name: photo, its border, text padding on both sides and the tile border.
  const chrome = token.sizeUnit * 15 + token.lineWidth * 3 + token.paddingXS + token.paddingXXS;
  // Recomputed when the font loads (`fontLoaded`); a 2 px margin covers rounding between canvas and layout.
  const roundUp = (width: number) => Math.ceil((chrome + width + 2) / token.sizeUnit) * token.sizeUnit;
  const minWidthOf = (label: string) => {
    void fontLoaded;
    return roundUp(longestWordWidth(label, font));
  };
  const idealWidthOf = (label: string) => {
    void fontLoaded;
    return roundUp(narrowestTextWidth(label, font, MAX_NAME_LINES));
  };
  const gap = token.marginXS;
  if (variant === 'wide') {
    // V2 (Lucas, 9 Dec 2026): equal columns, so no tile is wider than the others, and every row is full: 6 in one row,
    // else 3 + 3, else 2 + 2 + 2. A tile needs at least 220 px.
    const minTile = token.sizeUnit * 55;
    const fits = (columns: number) => columns * minTile + (columns - 1) * gap <= gridWidth;
    const columns = gridWidth === 0 ? TILES_PER_ROW : ([6, 3, 2].find(fits) ?? 1);
    return (
      <div
        ref={gridRef}
        style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap }}
      >
        <style>{PART_SEARCH_MOTION_CSS}</style>
        {cards.map((card, index) => (
          <CategoryTile
            key={card.id}
            card={card}
            index={index}
            wide
            active={card.id === activeId}
            minWidth={0}
            flex="none"
            onOpen={() => onOpen(card.id)}
          />
        ))}
      </div>
    );
  }
  const share = `calc((100% - ${gap * (TILES_PER_ROW - 1)}px) / ${TILES_PER_ROW})`;
  const rows: PartSearchCategoryCard[][] = [];
  for (let i = 0; i < cards.length; i += TILES_PER_ROW) rows.push(cards.slice(i, i + TILES_PER_ROW));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      <style>{PART_SEARCH_MOTION_CSS}</style>
      {rows.map((row, rowIndex) => {
        const full = row.length === TILES_PER_ROW;
        return (
          <div key={row[0].id} style={{ display: 'flex', gap }}>
            {row.map((card, column) => {
              const minWidth = minWidthOf(card.label);
              const ideal = idealWidthOf(card.label);
              return (
                <CategoryTile
                  key={card.id}
                  card={card}
                  index={rowIndex * TILES_PER_ROW + column}
                  minWidth={minWidth}
                  // Full row: every tile wants the width that keeps its name on 3 lines. If the row is too short for
                  // all of them, each shrinks in proportion, down to its longest word. Short row: one sixth of the
                  // row, or the name's width if that is more.
                  flex={full ? `1 1 ${ideal}px` : `0 1 max(${ideal}px, ${share})`}
                  onOpen={() => onOpen(card.id)}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
