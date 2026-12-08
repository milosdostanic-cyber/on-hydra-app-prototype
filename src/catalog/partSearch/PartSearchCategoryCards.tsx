import { useState } from 'react';

import { hydraBaseNormal, hydraLargeMedium, hydraTextStyleToReactCss } from '../../theme/hydraTypography';
import { Typography, theme } from '../../ui/antd';

export type PartSearchCategoryCard = {
  id: string;
  label: string;
  /** Parts in this category with the search and filters applied. */
  count: number;
  image: string;
};

type Props = {
  cards: PartSearchCategoryCard[];
  onOpen: (id: string) => void;
};

/**
 * Category tile (Figma Part Search - RSFC, "Tile · Flow Control" 11415:27393): 80 px high, photo on the left on a
 * light box, name (Large/Medium) and part count (Base, secondary) on the right. White, light shadow, no border; the
 * border turns blue on hover.
 */
function CategoryTile({ card, onOpen }: { card: PartSearchCategoryCard; onOpen: () => void }) {
  const { token } = theme.useToken();
  const [hover, setHover] = useState(false);
  const empty = card.count === 0;
  const height = token.sizeUnit * 20;
  const photoWidth = token.sizeUnit * 21;
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={empty}
      aria-label={`${card.label}, ${card.count} ${card.count === 1 ? 'part' : 'parts'}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      style={{
        display: 'flex',
        alignItems: 'stretch',
        gap: token.marginSM,
        height,
        padding: 0,
        paddingInlineEnd: token.paddingSM,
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
        minWidth: 0,
      }}
    >
      <span
        aria-hidden
        style={{
          flex: 'none',
          width: photoWidth,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: token.colorFillQuaternary,
          borderInlineEnd: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
        }}
      >
        <img alt="" src={card.image} style={{ width: '86%', height: '74%', objectFit: 'contain', mixBlendMode: 'multiply' }} />
      </span>
      <span style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
        <Typography.Paragraph
          ellipsis={{ rows: 2, tooltip: card.label }}
          style={{ ...hydraTextStyleToReactCss(hydraLargeMedium), color: token.colorText, margin: 0, textWrap: 'pretty' }}
        >
          {card.label}
        </Typography.Paragraph>
        <Typography.Text style={{ ...hydraTextStyleToReactCss(hydraBaseNormal), color: token.colorTextSecondary }}>
          {card.count.toLocaleString('en-US')} {card.count === 1 ? 'part' : 'parts'}
        </Typography.Text>
      </span>
    </button>
  );
}

/**
 * "Browse by Categories" row: tiles for the categories one level down. Four tiles share a row (8 px apart); more
 * wrap to a new row. On the last level there is nothing to open, so the page hides the row.
 */
export function PartSearchCategoryCards({ cards, onOpen }: Props) {
  const { token } = theme.useToken();
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: token.marginXS }}>
      {cards.map((card) => (
        <CategoryTile key={card.id} card={card} onOpen={() => onOpen(card.id)} />
      ))}
    </div>
  );
}
