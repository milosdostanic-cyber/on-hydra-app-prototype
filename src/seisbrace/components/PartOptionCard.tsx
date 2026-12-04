import { useState, type KeyboardEvent } from 'react';

import { hydraBaseNormal, hydraTextStyleToReactCss, hydraTitleHeading5 } from '../../theme/hydraTypography';
import { Flex, Tooltip, Typography, theme } from '../../ui/antd';

export type PartOptionDetail = { label: string; value: string };

type Props = {
  figure: string;
  image: string;
  details: PartOptionDetail[];
  selected: boolean;
  disabled?: boolean;
  /** Shown on hover when the part is disabled. */
  disabledReason?: string;
  onSelect: () => void;
};

/**
 * Selectable part card for the SeisBrace Parts Selection step. Same composition as Figma BOM - RSFC
 * "BOM / SKU Match Card / Horizontal" (5499:144987), which the BOM SKU match card also follows:
 * - Row: padding and gap `paddingMD`, items start.
 * - Photo frame 72 x 72: `colorFillQuaternary`, `colorBorderSecondary`, `borderRadiusLG`, image set to Fit.
 * - Title `Title/Heading 5` + `colorText`; details "Label: value", label `colorTextDescription`,
 *   value `colorText`, `Base/Normal`.
 * - Selected: `colorPrimary` stroke and `colorPrimaryBgSubtle` fill. Hover: `colorPrimaryBorder` stroke.
 * The cards sit inside a white section card, so they use `borderRadius` (6) and no shadow (UX-023).
 * The whole card is one radio option (click, Enter or Space).
 */
export function PartOptionCard({ figure, image, details, selected, disabled = false, disabledReason, onSelect }: Props) {
  const { token } = theme.useToken();
  const [hovered, setHovered] = useState(false);
  const photoSize = token.controlHeightLG + token.paddingXL;

  const borderColor = selected
    ? token.colorPrimary
    : hovered && !disabled
      ? token.colorPrimaryBorder
      : token.colorBorderSecondary;

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect();
    }
  };

  const card = (
    <div
      role="radio"
      aria-checked={selected}
      aria-disabled={disabled || undefined}
      aria-label={figure}
      tabIndex={disabled ? -1 : 0}
      onClick={disabled ? undefined : onSelect}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: token.paddingMD,
        height: '100%',
        boxSizing: 'border-box',
        padding: token.paddingMD,
        borderRadius: token.borderRadius,
        border: `${token.lineWidth}px ${token.lineType} ${borderColor}`,
        background: selected ? token.colorPrimaryBgSubtle : token.colorBgContainer,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: `border-color ${token.motionDurationMid}, background ${token.motionDurationMid}`,
      }}
    >
      <Flex
        align="center"
        justify="center"
        style={{
          flex: '0 0 auto',
          width: photoSize,
          height: photoSize,
          background: token.colorFillQuaternary,
          border: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
          borderRadius: token.borderRadiusLG,
          overflow: 'hidden',
          opacity: disabled ? 0.5 : 1,
        }}
      >
        <img
          src={image}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'contain', padding: token.paddingXXS }}
        />
      </Flex>

      <Flex vertical gap={token.marginXS} style={{ flex: 1, minWidth: 0 }}>
        <Typography.Text
          style={{
            ...hydraTextStyleToReactCss(hydraTitleHeading5),
            color: disabled ? token.colorTextDisabled : token.colorText,
          }}
        >
          {figure}
        </Typography.Text>
        <Flex vertical gap={token.marginXXS}>
          {details.map(({ label, value }) => (
            <Typography.Text
              key={label}
              style={{
                ...hydraTextStyleToReactCss(hydraBaseNormal),
                color: disabled ? token.colorTextDisabled : token.colorText,
              }}
            >
              <span style={{ color: disabled ? token.colorTextDisabled : token.colorTextDescription }}>
                {label}:{' '}
              </span>
              {value}
            </Typography.Text>
          ))}
        </Flex>
      </Flex>
    </div>
  );

  return disabled && disabledReason ? <Tooltip title={disabledReason}>{card}</Tooltip> : card;
}
