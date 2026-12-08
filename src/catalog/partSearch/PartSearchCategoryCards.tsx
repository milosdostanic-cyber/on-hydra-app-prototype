import { RightOutlined } from '@ant-design/icons';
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

const TILES_PER_ROW = 4;

/**
 * Narrowest text width that keeps `label` on at most 2 lines: the best split point between two words, measured
 * with the tile's font. A single word returns its own width.
 */
function twoLineTextWidth(label: string, font: string): number {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) return 0;
  context.font = font;
  const words = label.split(' ');
  const width = (text: string) => context.measureText(text).width;
  let best = width(label);
  for (let i = 1; i < words.length; i += 1) {
    best = Math.min(best, Math.max(width(words.slice(0, i).join(' ')), width(words.slice(i).join(' '))));
  }
  return Math.ceil(best);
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
 * Category tile: a square photo touching the left, top and bottom edges, the full name, and a chevron on the right.
 * The name is never cut. The tile is as wide as its share of the row, and wider only when the name would need 3
 * lines (see `PartSearchCategoryCards`). White, light shadow; the border turns blue on hover.
 */
function CategoryTile({
  card,
  minWidth,
  onOpen,
}: {
  card: PartSearchCategoryCard;
  minWidth: number;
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
        flex: '1 1 0',
        minWidth,
        display: 'flex',
        alignItems: 'center',
        height: size + token.lineWidth * 2,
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
          paddingInline: `${token.paddingXS}px ${token.paddingXXS}px`,
          color: token.colorText,
          // `balance` splits a 2-line name into two even lines, so no word sits alone on the second line.
          textWrap: 'balance',
        }}
      >
        {card.label}
      </span>
      <RightOutlined
        aria-hidden
        style={{ flex: 'none', marginInlineEnd: token.paddingXS, fontSize: token.fontSizeSM, color: token.colorTextTertiary }}
      />
    </button>
  );
}

/**
 * "Browse by Categories" rows: tiles for the categories one level down, four to a row, 8 px apart. Tiles in a row
 * share its width equally. When a name would need 3 lines, that tile gets the smallest width that keeps it on 2,
 * and the other tiles share what is left. A short last row keeps the same tile width as a full one. On the last
 * level there is nothing to open, so the page hides the rows.
 */
export function PartSearchCategoryCards({ cards, onOpen }: Props) {
  const { token } = theme.useToken();
  const font = `${hydraBaseMedium.fontWeight} ${hydraBaseMedium.fontSize}px ${hydraFontFamilyName}`;
  const fontLoaded = useFontLoaded(font);
  // Everything on the tile besides the name: photo, its border, text padding, chevron and the tile border.
  const chrome =
    token.sizeUnit * 15 +
    token.lineWidth * 3 +
    token.paddingXS +
    token.paddingXXS +
    token.fontSizeSM +
    token.paddingXS;
  const minWidthOf = (label: string) => {
    // Recomputed when the font loads (`fontLoaded`); a 2 px margin covers rounding between canvas and layout.
    void fontLoaded;
    return Math.ceil((chrome + twoLineTextWidth(label, font) + 2) / token.sizeUnit) * token.sizeUnit;
  };
  const rows: PartSearchCategoryCard[][] = [];
  for (let i = 0; i < cards.length; i += TILES_PER_ROW) rows.push(cards.slice(i, i + TILES_PER_ROW));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: token.marginXS }}>
      {rows.map((row) => (
        <div key={row[0].id} style={{ display: 'flex', gap: token.marginXS }}>
          {row.map((card) => (
            <CategoryTile key={card.id} card={card} minWidth={minWidthOf(card.label)} onOpen={() => onOpen(card.id)} />
          ))}
          {Array.from({ length: TILES_PER_ROW - row.length }, (_, i) => (
            <span key={`gap-${i}`} aria-hidden style={{ flex: '1 1 0' }} />
          ))}
        </div>
      ))}
    </div>
  );
}
