import { CloseOutlined, RightOutlined } from '@ant-design/icons';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

import { hydraBaseMedium, hydraBaseNormal, hydraTextStyleToReactCss, hydraTitleHeading5 } from '../../theme/hydraTypography';
import { Button, Flex, Typography, theme } from '../../ui/antd';
import { PART_SEARCH_MOTION_CSS } from './PartSearchCategoryCards';
import type { PartSearchNode } from './partSearchCatalog.demo';

type Props = {
  /** The top-level category the user opened. */
  node: PartSearchNode;
  /** The picked path, starting with `node.id`. The picked item is marked. */
  path: string[];
  /** Picks a category: the results show only its parts. `keepOpen` is true when the pick opens a deeper level here. */
  onSelect: (path: string[], keepOpen?: boolean) => void;
  onClose: () => void;
  /** Parts in a category with the search and filters applied. 0 disables the item. */
  countIn: (path: string[]) => number;
  /** Optional action in the panel header, such as "Download Revit content". */
  extra?: ReactNode;
  /** The open tile joins the panel at this edge, so that top corner is square. */
  joinedEdge?: 'start' | 'end';
};

/**
 * V2 categories as a large dropdown (Lucas and Ivan, 9 Dec 2026). A top tile opens this panel right under the tile row,
 * over the filters and results, so nothing below moves. Two columns, so the panel stays calm even when a category is large:
 *
 * - Left: the subcategories (level 2), one per row, with their part counts. The first row is "All <category>". A row
 *   only shows its items on the right; it does not filter yet.
 * - Right: the items (level 3) of the subcategory being viewed, in columns, after "All <subcategory>".
 *
 * Picking "All ..." or an item filters the results and closes the panel. Opening the tile again shows where the user is:
 * the picked subcategory on the right, the picked item marked. The 4th level (only Pipe Joining has it) opens under its
 * item once the item is picked, and the panel stays open for it.
 */
export function PartSearchCategoryPanel({ node, path, onSelect, onClose, countIn, extra, joinedEdge }: Props) {
  const { token } = theme.useToken();
  const picked = path.join('/');

  // The subcategory on the right: the picked one, else the first one that has parts.
  const firstWithParts = node.children.find((child) => countIn([node.id, child.id]) > 0) ?? node.children[0];
  const inThisCategory = path[0] === node.id;
  const pickedChild = inThisCategory ? node.children.find((child) => child.id === path[1]) : undefined;
  const [viewedId, setViewedId] = useState((pickedChild ?? firstWithParts)?.id);
  useEffect(() => {
    setViewedId((pickedChild ?? firstWithParts)?.id);
    // Only when the category or the picked subcategory changes; a count change must not move the user.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [node.id, path[1]]);
  const viewed = node.children.find((child) => child.id === viewedId) ?? firstWithParts;

  const pick = (itemPath: string[], keepOpen = false) => onSelect(itemPath, keepOpen);
  /** Width of one item column on the right. */
  const itemWidth = token.sizeUnit * 60;

  const rowStyle = (active: boolean, empty: boolean, viewing = false): CSSProperties => ({
    ...hydraTextStyleToReactCss(hydraBaseNormal),
    display: 'flex',
    alignItems: 'center',
    gap: token.marginXS,
    width: '100%',
    minHeight: token.controlHeight,
    padding: `0 ${token.paddingSM}px`,
    border: 'none',
    borderRadius: token.borderRadius,
    textAlign: 'start',
    cursor: empty ? 'not-allowed' : 'pointer',
    background: active ? token.controlItemBgActive : 'transparent',
    // Picked and viewed rows change colour and background only, never the weight: a bolder name is wider and would
    // break into lines at other places when it is clicked.
    color: empty ? token.colorTextDisabled : active || viewing ? token.colorLinkHover : token.colorText,
  });
  /** A line under an "All ..." row, so it reads as the parent of the rows below it. Same on both sides of the panel. */
  const separator = (
    <div
      role="separator"
      style={{
        height: token.lineWidth,
        margin: `${token.marginXS}px ${token.paddingSM}px`,
        background: token.colorBorder,
      }}
    />
  );
  const hover = (active: boolean, empty: boolean) => ({
    onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
      if (!active && !empty) e.currentTarget.style.background = token.controlItemBgHover;
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      if (!active) e.currentTarget.style.background = 'transparent';
    },
  });
  const count = (value: number, empty: boolean) => (
    <span style={{ color: empty ? token.colorTextDisabled : token.colorTextTertiary, fontVariantNumeric: 'tabular-nums' }}>
      {value}
    </span>
  );

  /** One item on the right. Its own level (4th) opens under it once it is picked. */
  const leaf = (child: PartSearchNode, leafNode: PartSearchNode): ReactNode => {
    const leafPath = [node.id, child.id, leafNode.id];
    const leafCount = countIn(leafPath);
    const active = leafPath.join('/') === picked;
    const empty = leafCount === 0 && !active;
    const open = leafNode.children.length > 0 && picked.startsWith(leafPath.join('/'));
    return (
      <div key={leafNode.id} style={{ minWidth: 0 }}>
        <button
          type="button"
          disabled={empty}
          aria-current={active ? 'true' : undefined}
          onClick={() => pick(leafPath, leafNode.children.length > 0)}
          style={rowStyle(active, empty)}
          {...hover(active, empty)}
        >
          <span style={{ flex: 1, minWidth: 0 }}>{leafNode.label}</span>
          {count(leafCount, empty)}
        </button>
        {open ? (
          <div style={{ paddingInlineStart: token.padding }}>
            {leafNode.children.map((deep) => {
              const deepPath = [...leafPath, deep.id];
              const deepCount = countIn(deepPath);
              const deepActive = deepPath.join('/') === picked;
              const deepEmpty = deepCount === 0 && !deepActive;
              return (
                <button
                  key={deep.id}
                  type="button"
                  disabled={deepEmpty}
                  aria-current={deepActive ? 'true' : undefined}
                  onClick={() => pick(deepPath)}
                  style={rowStyle(deepActive, deepEmpty)}
                  {...hover(deepActive, deepEmpty)}
                >
                  <span style={{ flex: 1, minWidth: 0 }}>{deep.label}</span>
                  {count(deepCount, deepEmpty)}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
    );
  };

  const allActive = picked === node.id;
  const viewedPath = viewed ? [node.id, viewed.id] : [node.id];
  const viewedPicked = viewedPath.join('/') === picked;

  return (
    <section
      aria-label={`${node.label} subcategories`}
      className="part-search-fade"
      style={{
        display: 'flex',
        // Same line as the part cards; the dropdown shadow, because it lies over the content. The open tile above covers
        // the top line where it joins the panel.
        background: token.colorBgContainer,
        border: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
        borderRadius: token.borderRadiusLG,
        borderStartStartRadius: joinedEdge === 'start' ? 0 : token.borderRadiusLG,
        borderStartEndRadius: joinedEdge === 'end' ? 0 : token.borderRadiusLG,
        boxShadow: token.boxShadowSecondary,
        overflow: 'hidden',
        animation: `part-search-fade ${token.motionDurationMid} ${token.motionEaseOut}`,
      }}
    >
      <style>{PART_SEARCH_MOTION_CSS}</style>

      {/* Left: level 2. A fixed width, so the right column has the same room whatever the names are. */}
      <nav
        aria-label={`${node.label} subcategories`}
        style={{
          flex: 'none',
          width: token.sizeUnit * 80,
          padding: token.paddingSM,
          background: token.colorFillQuaternary,
          borderInlineEnd: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
        }}
      >
        <button
          type="button"
          aria-current={allActive ? 'true' : undefined}
          onClick={() => onSelect([node.id])}
          style={{ ...rowStyle(allActive, false), fontWeight: hydraBaseMedium.fontWeight }}
          {...hover(allActive, false)}
        >
          <span style={{ flex: 1, minWidth: 0 }}>{`All ${node.label}`}</span>
          {count(countIn([node.id]), false)}
        </button>
        {separator}
        {node.children.map((child) => {
          const childCount = countIn([node.id, child.id]);
          const viewing = child.id === viewed?.id;
          // Background = what filters the results. Bold blue text = the list shown on the right.
          const active = inThisCategory && child.id === path[1];
          const empty = childCount === 0 && !viewing;
          return (
            <button
              key={child.id}
              type="button"
              disabled={empty}
              aria-current={active ? 'true' : undefined}
              onClick={() => setViewedId(child.id)}
              style={rowStyle(active, empty, viewing)}
              {...hover(active, empty)}
            >
              <span style={{ flex: 1, minWidth: 0 }}>{child.label}</span>
              {count(childCount, empty)}
              {child.children.length > 0 ? (
                <RightOutlined style={{ fontSize: token.fontSizeSM, color: viewing ? token.colorLinkHover : token.colorTextQuaternary }} />
              ) : null}
            </button>
          );
        })}
      </nav>

      {/* Right: level 3 of the subcategory on the left. Same padding as the left column, so the title sits on the line of
          "All <category>", and the title starts where the row names start. Then "All <subcategory>", a line, the items. */}
      <div style={{ flex: 1, minWidth: 0, padding: token.paddingSM }}>
        <Flex
          align="center"
          gap={token.marginSM}
          style={{ minHeight: token.controlHeight, paddingInlineStart: token.paddingSM, marginBlockEnd: token.marginXS }}
        >
          <Typography.Title level={3} style={{ ...hydraTextStyleToReactCss(hydraTitleHeading5), margin: 0, flex: 1, minWidth: 0 }}>
            {viewed?.label ?? node.label}
          </Typography.Title>
          {extra}
          <Button type="text" icon={<CloseOutlined />} aria-label={`Close ${node.label}`} onClick={onClose} />
        </Flex>
        {viewed ? (
          <>
            {/* The subcategory itself is an item too: "all of it", before its own items. */}
            {/* As wide as one item column, so its count lines up with the counts of the first column. */}
            <button
              type="button"
              aria-current={viewedPicked ? 'true' : undefined}
              onClick={() => pick(viewedPath)}
              style={{
                ...rowStyle(viewedPicked, countIn(viewedPath) === 0),
                width: 'auto',
                minWidth: itemWidth,
                fontWeight: hydraBaseMedium.fontWeight,
              }}
              {...hover(viewedPicked, countIn(viewedPath) === 0)}
            >
              <span style={{ flex: 1, minWidth: 0 }}>{`All ${viewed.label}`}</span>
              {count(countIn(viewedPath), false)}
            </button>
            {viewed.children.length > 0 ? (
              <>
                {separator}
                {/* Columns of a fixed width, filled left to right: a count stays next to its name instead of far away
                    at the end of a wide column. */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(auto-fill, ${itemWidth}px)`,
                    columnGap: token.padding,
                    alignItems: 'start',
                  }}
                >
                  {viewed.children.map((leafNode) => leaf(viewed, leafNode))}
                </div>
              </>
            ) : (
              <Typography.Text style={{ display: 'block', padding: `${token.paddingXS}px ${token.paddingSM}px`, color: token.colorTextSecondary }}>
                This subcategory has no deeper levels.
              </Typography.Text>
            )}
          </>
        ) : null}
      </div>
    </section>
  );
}
