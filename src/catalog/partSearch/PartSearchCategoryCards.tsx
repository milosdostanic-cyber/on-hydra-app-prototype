import { useEffect, useState } from 'react';

import { hydraBaseMedium, hydraFontFamilyName, hydraTextStyleToReactCss } from '../../theme/hydraTypography';
import { theme } from '../../ui/antd';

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
};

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
}: {
  card: PartSearchCategoryCard;
  minWidth: number;
  flex: string;
  onOpen: () => void;
}) {
  const { token } = theme.useToken();
  const [hover, setHover] = useState(false);
  const empty = card.count === 0;
  const size = token.sizeUnit * 15;
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={empty}
      title={card.label}
      aria-label={`${card.label}, ${card.count} ${card.count === 1 ? 'part' : 'parts'}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      style={{
        flex,
        minWidth,
        display: 'flex',
        alignItems: 'center',
        minHeight: size + token.lineWidth * 2,
        padding: 0,
        overflow: 'hidden',
        textAlign: 'start',
        font: 'inherit',
        cursor: empty ? 'not-allowed' : 'pointer',
        opacity: empty ? 0.5 : 1,
        background: token.colorBgContainer,
        border: `${token.lineWidth}px ${token.lineType} ${hover && !empty ? token.colorPrimary : 'transparent'}`,
        borderRadius: token.borderRadiusLG,
        boxShadow: token.boxShadowTertiary,
        transition: `border-color ${token.motionDurationMid}`,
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
          background: token.colorFillQuaternary,
          borderInlineEnd: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
        }}
      >
        <img alt="" src={card.image} style={{ width: '80%', height: '80%', objectFit: 'contain', mixBlendMode: 'multiply' }} />
      </span>
      <span
        style={{
          ...hydraTextStyleToReactCss(hydraBaseMedium),
          flex: 1,
          minWidth: 0,
          display: 'flex',
          alignItems: 'center',
          paddingInline: `${token.paddingXS}px ${token.paddingXXS}px`,
          color: token.colorText,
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
export function PartSearchCategoryCards({ cards, onOpen }: Props) {
  const { token } = theme.useToken();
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
  const share = `calc((100% - ${gap * (TILES_PER_ROW - 1)}px) / ${TILES_PER_ROW})`;
  const rows: PartSearchCategoryCard[][] = [];
  for (let i = 0; i < cards.length; i += TILES_PER_ROW) rows.push(cards.slice(i, i + TILES_PER_ROW));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      {rows.map((row) => {
        const full = row.length === TILES_PER_ROW;
        return (
          <div key={row[0].id} style={{ display: 'flex', gap }}>
            {row.map((card) => {
              const minWidth = minWidthOf(card.label);
              const ideal = idealWidthOf(card.label);
              return (
                <CategoryTile
                  key={card.id}
                  card={card}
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
