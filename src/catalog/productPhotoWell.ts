import { useHydraColorMode } from '../context/HydraThemeContext';
import { theme } from '../ui/antd';

/**
 * Background of the box behind a product photo.
 *
 * Product photos are shot on white (jpg) or cut out (transparent webp/png) and drawn with `mix-blend-mode: multiply`
 * so their white melts into the box. On Dark navy, multiply darkens the part itself, so in Dark the box is white
 * (`colorWhite`): photos keep their real colours and both kinds of file look the same.
 * `lightBg` keeps a box's own Light background (default `colorFillQuaternary`).
 */
export function useProductPhotoWellBg(lightBg?: string): string {
  const { token } = theme.useToken();
  const { colorMode } = useHydraColorMode();
  return colorMode === 'dark' ? token.colorWhite : (lightBg ?? token.colorFillQuaternary);
}
