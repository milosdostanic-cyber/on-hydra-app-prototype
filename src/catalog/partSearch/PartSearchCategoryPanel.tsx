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
  /** Picks a category: the results show only its parts. */
  onSelect: (path: string[]) => void;
  onClose: () => void;
  /** Parts in a category with the search and filters applied. 0 disables the item. */
  countIn: (path: string[]) => number;
  /** Optional action in the panel header, such as "Download Revit content". */
  extra?: ReactNode;
};

/**
 * V2 categories, opened in place (Lucas, 9 Dec 2026). A top tile opens this panel right under the tile row and pushes
 * the filters and results down. Two columns, so the panel stays calm even when a category is large:
 *
 * - Left: the subcategories (level 2), one per row, with their part counts. The first row is "All <category>".
 * - Right: the items (level 3) of the subcategory being viewed, in columns. Only this one list shows at a time.
 *
 * Picking a row or an item filters the results; the picked one is marked. The 4th level (only Pipe Joining has it) opens
 * under its item once the item is picked.
 */
export function PartSearchCategoryPanel({ node, path, onSelect, onClose, countIn, extra }: Props) {
  const { token } = theme.useToken();
  const picked = path.join('/');

  // The subcategory on the right: the picked one, else the first one that has parts.
  const firstWithParts = node.children.find((child) => countIn([node.id, child.id]) > 0) ?? node.children[0];
  const pickedChild = node.children.find((child) => child.id === path[1]);
  const [viewedId, setViewedId] = useState((pickedChild ?? firstWithParts)?.id);
  useEffect(() => {
    setViewedId((pickedChild ?? firstWithParts)?.id);
    // Only when the category or the picked subcategory changes; a count change must not move the user.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [node.id, path[1]]);
  const viewed = node.children.find((child) => child.id === viewedId) ?? firstWithParts;

  const pick = (itemPath: string[]) => onSelect(itemPath);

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
    color: empty ? token.colorTextDisabled : active || viewing ? token.colorLinkHover : token.colorText,
    fontWeight: active || viewing ? hydraBaseMedium.fontWeight : undefined,
  });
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
      <div key={leafNode.id} style={{ breakInside: 'avoid' }}>
        <button
          type="button"
          disabled={empty}
          aria-current={active ? 'true' : undefined}
          onClick={() => pick(leafPath)}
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
        background: token.colorBgContainer,
        borderRadius: token.borderRadiusLG,
        boxShadow: token.boxShadowTertiary,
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
        {/* A line under the main category, so it reads as the parent of the rows below it, not as one of them. */}
        <div
          role="separator"
          style={{
            height: token.lineWidth,
            margin: `${token.marginXS}px ${token.paddingSM}px`,
            background: token.colorBorder,
          }}
        />
        {node.children.map((child) => {
          const childCount = countIn([node.id, child.id]);
          const viewing = child.id === viewed?.id;
          // Background = what filters the results. Bold blue text = the list shown on the right.
          const active = child.id === path[1];
          const empty = childCount === 0 && !viewing;
          return (
            <button
              key={child.id}
              type="button"
              disabled={empty}
              aria-current={active ? 'true' : undefined}
              onClick={() => {
                setViewedId(child.id);
                pick([node.id, child.id]);
              }}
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

      {/* Right: level 3 of the subcategory on the left. */}
      <div style={{ flex: 1, minWidth: 0, padding: token.paddingMD }}>
        <Flex align="center" gap={token.marginSM} style={{ marginBlockEnd: token.marginSM }}>
          <Typography.Title level={3} style={{ ...hydraTextStyleToReactCss(hydraTitleHeading5), margin: 0, flex: 1, minWidth: 0 }}>
            {viewed?.label ?? node.label}
          </Typography.Title>
          {extra}
          <Button type="text" icon={<CloseOutlined />} aria-label={`Close ${node.label}`} onClick={onClose} />
        </Flex>
        {viewed ? (
          <>
            {/* The subcategory itself is an item too: "all of it", before its own items. */}
            <button
              type="button"
              aria-current={viewedPicked ? 'true' : undefined}
              onClick={() => pick(viewedPath)}
              style={{ ...rowStyle(viewedPicked, countIn(viewedPath) === 0), width: 'auto', marginBlockEnd: token.marginXS }}
              {...hover(viewedPicked, countIn(viewedPath) === 0)}
            >
              <span>{`All ${viewed.label}`}</span>
              {count(countIn(viewedPath), false)}
            </button>
            {viewed.children.length > 0 ? (
              <div style={{ columnWidth: token.sizeUnit * 55, columnGap: token.padding }}>
                {viewed.children.map((leafNode) => leaf(viewed, leafNode))}
              </div>
            ) : (
              <Typography.Text style={{ color: token.colorTextSecondary }}>
                This subcategory has no deeper levels.
              </Typography.Text>
            )}
          </>
        ) : null}
      </div>
    </section>
  );
}
