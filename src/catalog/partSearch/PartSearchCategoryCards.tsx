import { type ReactNode, useEffect, useRef, useState } from "react";

import {
  hydraBaseMedium,
  hydraFontFamilyName,
  hydraTextStyleToReactCss,
} from "../../theme/hydraTypography";
import { theme } from "../../ui/antd";
import { useProductPhotoWellBg } from "../productPhotoWell";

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
  /** V2: the tile whose panel is open. It joins the panel (or keeps a blue outline) and tells screen readers it is expanded. */
  activeId?: string;
  /** V2: the tile whose category filters the results. With its panel closed it keeps a blue outline, so the user sees
   * where they are. */
  currentId?: string;
  /** V2: closes the open panel on a click outside the tiles and the panel, or on Escape. */
  onDismiss?: () => void;
  /**
   * V2: draws the panel of the open tile under the tiles, across the full width, as a dropdown over the content below
   * (Ivan, 9 Dec 2026: it must not push the filters and results down). When the open tile is in the last row,
   * it joins the panel like a tab; `joinedEdge` says if it sits at the start or end edge, where the panel's corner is square.
   */
  renderPanel?: (joinedEdge: "start" | "end" | undefined) => ReactNode;
  /** `wide` is the V2 layout: full-width row of 80 px tiles that wrap. Default is the V1 six-in-a-row tiles. */
  variant?: "compact" | "wide";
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
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return 0;
  context.font = font;
  return Math.ceil(
    Math.max(
      ...label.split(" ").map((word) => context.measureText(word).width),
    ),
  );
}

/**
 * Narrowest text width that keeps `label` on at most `maxLines` lines, measured with the tile's font. Words are never
 * split, so a single long word sets the lower limit.
 */
function narrowestTextWidth(
  label: string,
  font: string,
  maxLines: number,
): number {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return 0;
  context.font = font;
  const words = label.split(" ");
  const width = (text: string) => context.measureText(text).width;
  const linesAt = (limit: number) => {
    let lines = 1;
    let line = "";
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
  current = false,
  joined = false,
  panelGap = 0,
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
  /** V2: this category filters the results. */
  current?: boolean;
  /** V2: the open tile sits right above its panel and joins it like a tab. */
  joined?: boolean;
  /** Space between the tiles and the panel, which a joined tile reaches over. */
  panelGap?: number;
}) {
  const { token } = theme.useToken();
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const photoWellBg = useProductPhotoWellBg();
  const empty = card.count === 0;
  // V1: 60 px photo cell. V2 (Figma): 80 px photo cell with a 56 px image, 12 px before the name, name in the link colour.
  const size = token.sizeUnit * (wide ? 20 : 15);
  // V2 joined tile: it reaches down over the gap and the panel's top line, so the tile and its panel read as one shape.
  const join = panelGap + token.lineWidth;
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={empty}
      title={card.label}
      aria-expanded={active}
      className="part-search-rise"
      aria-label={`${card.label}, ${card.count} ${card.count === 1 ? "part" : "parts"}`}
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
        display: "flex",
        alignItems: "center",
        minHeight: joined
          ? size + join
          : wide
            ? size
            : size + token.lineWidth * 2,
        boxSizing: "border-box",
        position: joined ? "relative" : undefined,
        // Above the dropdown panel, so the tile covers the panel's top line where the two join.
        zIndex: joined ? token.zIndexPopupBase + 1 : undefined,
        marginBlockEnd: joined ? -join : undefined,
        // V2 tiles sit in a grid of equal columns, so they never need a max width of their own.
        width: wide ? "100%" : undefined,
        gap: wide ? token.paddingSM : undefined,
        padding: 0,
        paddingBlockEnd: joined ? join : 0,
        overflow: "hidden",
        textAlign: "start",
        font: "inherit",
        cursor: empty ? "not-allowed" : "pointer",
        opacity: empty ? 0.5 : 1,
        background: token.colorBgContainer,
        // V2 tile is exactly 80 px high (Figma), so its border is an inset outline. Like the part cards: a light grey line,
        // blue on hover. The open tile has the panel's grey line on three sides and no bottom line, like a tab.
        // The open tile draws its lines in a layer on top (below), not as a border, so its name keeps the exact same
        // width and never wraps differently when the tile is opened.
        border: wide
          ? "none"
          : `${token.lineWidth}px ${token.lineType} ${(hover && !empty) || active || current ? token.colorPrimary : "transparent"}`,
        // A thicker blue line: the category that filters the results (panel closed), or an open tile that cannot join
        // its panel because it is not in the last row.
        outline:
          wide && !joined
            ? `${active || current ? token.lineWidthBold : token.lineWidth}px ${token.lineType} ${
                active || current || (hover && !empty)
                  ? token.colorPrimary
                  : token.colorBorderSecondary
              }`
            : "none",
        outlineOffset: -(wide && !joined && (active || current)
          ? token.lineWidthBold
          : token.lineWidth),
        borderRadius: joined
          ? `${token.borderRadiusLG}px ${token.borderRadiusLG}px 0 0`
          : token.borderRadiusLG,
        // Tertiary elevation on V1 and V2, the same as the part cards. The open tile casts no shadow on its panel.
        // V1: the open tile and the tile of the filtering category get a second blue line inside the first one.
        boxShadow: joined
          ? "none"
          : !wide && (active || current)
            ? `${token.boxShadowTertiary}, inset 0 0 0 ${token.lineWidth}px ${token.colorPrimary}`
            : token.boxShadowTertiary,
        // Press: the tile dips to 97 % while the mouse is down. Enter: rises in, staggered by position.
        transform: pressed && !empty ? "scale(0.97)" : "none",
        animation: `part-search-rise ${token.motionDurationMid} ${token.motionEaseOut} backwards`,
        animationDelay: `${index * 30}ms`,
        transition: `border-color ${token.motionDurationMid}, transform ${token.motionDurationFast} ${token.motionEaseOut}`,
      }}
    >
      <span
        aria-hidden
        style={{
          flex: "none",
          width: size,
          // The photo box is at least `size` high and stretches with the tile, so a name on 2 or 3 lines never leaves a
          // white strip above and below it.
          alignSelf: "stretch",
          minHeight: size,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: photoWellBg,
          borderInlineEnd: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
        }}
      >
        <img
          alt=""
          src={card.image}
          style={{
            // 80 % of the photo cell; a fixed size, because the box can grow taller than `size`.
            width: wide ? token.sizeUnit * 14 : size * 0.8,
            height: wide ? token.sizeUnit * 14 : size * 0.8,
            objectFit: "contain",
            mixBlendMode: "multiply",
          }}
        />
      </span>
      <span
        style={{
          ...hydraTextStyleToReactCss(hydraBaseMedium),
          flex: 1,
          minWidth: 0,
          display: "flex",
          alignItems: "center",
          paddingInline: wide
            ? `0 ${token.paddingXS}px`
            : `${token.paddingXS}px ${token.paddingXXS}px`,
          // V2 name = link colour, same token as the "Browse by Categories" title. `colorLinkHover` is navy in Light
          // (primary-7, close to the Figma navy) and light blue in Dark (primary-3, readable on navy).
          color: wide ? token.colorLinkHover : token.colorText,
          // `balance` splits a 2 or 3-line name into even lines, so no word sits alone on the last line.
          textWrap: "balance",
        }}
      >
        {card.label}
      </span>
      {joined ? (
        <>
          {/* Tab lines: the panel's grey line on three sides, open at the bottom where the tile meets its panel. */}
          <span
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              border: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
              borderBlockEnd: "none",
              borderRadius: "inherit",
            }}
          />
          {/* Blue line on top: the tile is open. The tile's rounded corners clip it. */}
          <span
            aria-hidden
            style={{
              position: "absolute",
              insetInline: 0,
              insetBlockStart: 0,
              height: token.lineWidthBold,
              pointerEvents: "none",
              background: token.colorPrimary,
            }}
          />
        </>
      ) : null}
    </button>
  );
}

/**
 * "Browse by Categories" rows: tiles for the categories one level down, six to a row, 8 px apart. In a full row each
 * tile wants the width that keeps its name on 3 lines. When the row is too short for that, the tiles shrink in
 * proportion, never below their longest word, so six tiles always fit in one row and a very long name gets more lines. A short row keeps the width of one sixth
 * of the row. On the last level there is nothing to open, so the page hides the rows.
 */
export function PartSearchCategoryCards({
  cards,
  onOpen,
  activeId,
  currentId,
  onDismiss,
  renderPanel,
  variant = "compact",
}: Props) {
  const { token } = theme.useToken();
  const gridRef = useRef<HTMLDivElement>(null);
  const [gridWidth, setGridWidth] = useState(0);
  useEffect(() => {
    const element = gridRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) =>
      setGridWidth(entry.contentRect.width),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  // V2 dropdown: a click outside the tiles and the panel, or Escape, closes it. Clicks on the tiles are left to them.
  useEffect(() => {
    if (!activeId || !onDismiss) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!gridRef.current?.contains(event.target as Node)) onDismiss();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDismiss();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeId, onDismiss]);
  const font = `${hydraBaseMedium.fontWeight} ${hydraBaseMedium.fontSize}px ${hydraFontFamilyName}`;
  const fontLoaded = useFontLoaded(font);
  // Everything on the tile besides the name: photo, its border, text padding on both sides and the tile border.
  const chrome =
    token.sizeUnit * 15 +
    token.lineWidth * 3 +
    token.paddingXS +
    token.paddingXXS;
  // Recomputed when the font loads (`fontLoaded`); a 2 px margin covers rounding between canvas and layout.
  const roundUp = (width: number) =>
    Math.ceil((chrome + width + 2) / token.sizeUnit) * token.sizeUnit;
  const minWidthOf = (label: string) => {
    void fontLoaded;
    return roundUp(longestWordWidth(label, font));
  };
  const idealWidthOf = (label: string) => {
    void fontLoaded;
    return roundUp(narrowestTextWidth(label, font, MAX_NAME_LINES));
  };
  const gap = token.marginXS;
  const activeIndex = cards.findIndex((card) => card.id === activeId);
  const panel = renderPanel && activeIndex >= 0;
  /** The dropdown: it lies over the filters and results, so nothing below moves when it opens or closes. */
  const dropdownWith = (joinedEdge: "start" | "end" | undefined) =>
    panel ? (
      <div
        style={{
          position: "absolute",
          insetInline: 0,
          insetBlockStart: `calc(100% + ${gap}px)`,
          zIndex: token.zIndexPopupBase,
        }}
      >
        {renderPanel(joinedEdge)}
      </div>
    ) : null;
  if (variant === "wide") {
    // V2 (Lucas, 9 Dec 2026): equal columns, so no tile is wider than the others, and every row is full: 6 in one row,
    // else 3 + 3, else 2 + 2 + 2. A tile needs at least 220 px.
    const minTile = token.sizeUnit * 55;
    const fits = (columns: number) =>
      columns * minTile + (columns - 1) * gap <= gridWidth;
    const columns =
      gridWidth === 0 ? TILES_PER_ROW : ([6, 3, 2].find(fits) ?? 1);
    const lastRowStart = Math.floor((cards.length - 1) / columns) * columns;
    const joinedIndex = panel && activeIndex >= lastRowStart ? activeIndex : -1;
    const column = joinedIndex % columns;
    const joinedEdge =
      joinedIndex < 0
        ? undefined
        : column === 0
          ? "start"
          : column === columns - 1
            ? "end"
            : undefined;
    return (
      <div
        ref={gridRef}
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gap,
        }}
      >
        <style>{PART_SEARCH_MOTION_CSS}</style>
        {cards.map((card, index) => (
          <CategoryTile
            key={card.id}
            card={card}
            index={index}
            wide
            active={card.id === activeId}
            current={card.id === currentId}
            joined={index === joinedIndex}
            panelGap={gap}
            minWidth={0}
            flex="none"
            onOpen={() => onOpen(card.id)}
          />
        ))}
        {dropdownWith(joinedEdge)}
      </div>
    );
  }
  const share = `calc((100% - ${gap * (TILES_PER_ROW - 1)}px) / ${TILES_PER_ROW})`;
  const rows: PartSearchCategoryCard[][] = [];
  for (let i = 0; i < cards.length; i += TILES_PER_ROW)
    rows.push(cards.slice(i, i + TILES_PER_ROW));
  return (
    <div
      ref={gridRef}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap,
      }}
    >
      <style>{PART_SEARCH_MOTION_CSS}</style>
      {rows.map((row, rowIndex) => {
        const full = row.length === TILES_PER_ROW;
        return (
          <div key={row[0].id} style={{ display: "flex", gap }}>
            {row.map((card, column) => {
              const minWidth = minWidthOf(card.label);
              const ideal = idealWidthOf(card.label);
              return (
                <CategoryTile
                  key={card.id}
                  card={card}
                  index={rowIndex * TILES_PER_ROW + column}
                  active={card.id === activeId}
                  current={card.id === currentId}
                  minWidth={minWidth}
                  // Full row: every tile wants the width that keeps its name on 3 lines. If the row is too short for
                  // all of them, each shrinks in proportion, down to its longest word. Short row: one sixth of the
                  // row, or the name's width if that is more.
                  flex={
                    full ? `1 1 ${ideal}px` : `0 1 max(${ideal}px, ${share})`
                  }
                  onOpen={() => onOpen(card.id)}
                />
              );
            })}
          </div>
        );
      })}
      {dropdownWith(undefined)}
    </div>
  );
}
