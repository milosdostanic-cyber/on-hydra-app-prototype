import type { CSSProperties, ReactNode } from 'react';

import { useHydraColorMode } from '../context/HydraThemeContext';
import { hydraColorfulTagDark } from '../theme/hydraDarkSemantics';
import { hydraBaseNormal, hydraTextStyleToReactCss } from '../theme/hydraTypography';
import { Tag, theme } from './antd';

export type HydraTagTone = 'default' | 'success' | 'warning' | 'error' | 'processing';

/** Ant Design colorful Tag presets — Figma DS `Tag / Colorful` (node 137:7488). */
export type HydraColorfulPreset =
  | 'magenta'
  | 'red'
  | 'volcano'
  | 'orange'
  | 'gold'
  | 'lime'
  | 'green'
  | 'cyan'
  | 'blue'
  | 'geekblue'
  | 'purple';

function toneColors(token: ReturnType<typeof theme.useToken>['token'], tone: HydraTagTone) {
  if (tone === 'success') {
    return { background: token.colorSuccessBg, borderColor: token.colorSuccessBorder, textColor: token.colorSuccessText };
  }
  if (tone === 'warning') {
    return { background: token.colorWarningBg, borderColor: token.colorWarningBorder, textColor: token.colorWarningText };
  }
  if (tone === 'error') {
    return { background: token.colorErrorBg, borderColor: token.colorErrorBorder, textColor: token.colorErrorText };
  }
  if (tone === 'processing') {
    return { background: token.colorPrimaryBg, borderColor: token.colorPrimaryBorder, textColor: token.colorPrimaryText };
  }
  return {
    background: token.colorFillQuaternary,
    borderColor: token.colorBorder,
    textColor: token.colorText,
  };
}

/**
 * Figma `Tag` / `Tag__Colorful` `content` frame: `paddingSM` inline, 1px block, inside `lineWidth` stroke → 24px tall.
 * CSS borders sit outside the padding box, so inline padding subtracts `lineWidth` and block padding is 0.
 * Borderless keeps a transparent border so both variants share the same box.
 */
function hydraTagRootStyle(
  token: ReturnType<typeof theme.useToken>['token'],
  colors?: { background?: string; borderColor?: string; textColor?: string },
  style?: CSSProperties,
): CSSProperties {
  return {
    marginInline: 0,
    marginBlock: 0,
    borderRadius: token.borderRadiusSM,
    paddingInline: token.paddingSM - token.lineWidth,
    paddingBlock: 0,
    ...hydraTextStyleToReactCss(hydraBaseNormal),
    borderWidth: token.lineWidth,
    borderStyle: token.lineType,
    borderColor: colors?.borderColor,
    background: colors?.background,
    color: colors?.textColor,
    display: 'inline-flex',
    alignItems: 'center',
    gap: token.paddingXXS,
    ...style,
  };
}

type HydraTagProps = {
  children: ReactNode;
  tone?: HydraTagTone;
  bordered?: boolean;
  icon?: ReactNode;
  style?: CSSProperties;
  onClick?: () => void;
};

/** Figma DS `Tag / Default` (`type=default, border=true`) — Base/Normal 14/22 Regular. `bordered={false}` for borderless chips. */
export function HydraTag({
  children,
  tone = 'default',
  bordered = true,
  icon,
  style,
  onClick,
}: HydraTagProps) {
  const { token } = theme.useToken();
  const colors = toneColors(token, tone);
  const rootStyle = hydraTagRootStyle(token, {
    background: colors.background,
    borderColor: bordered ? colors.borderColor : 'transparent',
    textColor: colors.textColor,
  }, style);

  return (
    <Tag
      icon={icon}
      bordered={bordered}
      onClick={onClick}
      styles={{
        root: rootStyle,
        icon: {
          color: colors.textColor,
          fontSize: rootStyle.fontSize,
          lineHeight: rootStyle.lineHeight,
        },
      }}
    >
      {children}
    </Tag>
  );
}

type HydraColorfulTagProps = {
  children: ReactNode;
  preset: HydraColorfulPreset;
  /** Figma `Tag / Colorful` — priority chips use `border=false`. */
  bordered?: boolean;
  style?: CSSProperties;
};

/**
 * Figma DS `Tag / Colorful` (node 137:7488) — antd preset ramp `X-1` bg / `X-3` border / `X-7` text.
 * Only layout metrics are overridden so colors come from the preset.
 */
export function HydraColorfulTag({
  children,
  preset,
  bordered = false,
  style,
}: HydraColorfulTagProps) {
  const { token } = theme.useToken();
  const { colorMode } = useHydraColorMode();
  if (colorMode === 'dark') {
    // Dark: DS tokens, not antd's own Dark preset steps (see `hydraColorfulTagDark`).
    const c = hydraColorfulTagDark[preset];
    return (
      <Tag
        bordered={bordered}
        styles={{
          root: hydraTagRootStyle(
            token,
            { background: c.bg, borderColor: bordered ? c.border : 'transparent', textColor: c.text },
            style,
          ),
        }}
      >
        {children}
      </Tag>
    );
  }
  const rootStyle = hydraTagRootStyle(
    token,
    bordered ? undefined : { borderColor: 'transparent' },
    style,
  );

  return (
    <Tag color={preset} variant={bordered ? 'outlined' : 'filled'} styles={{ root: rootStyle }}>
      {children}
    </Tag>
  );
}
