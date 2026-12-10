import { PictureOutlined } from '@ant-design/icons';
import { useState } from 'react';

import {
  hydraBaseMedium,
  hydraBaseNormal,
  hydraLargeMedium,
  hydraTextStyleToReactCss,
} from '../../theme/hydraTypography';
import { HydraColorfulTag } from '../../ui/HydraTag';
import { useProductPhotoWellBg } from '../productPhotoWell';
import { Card, Flex, Typography, theme } from '../../ui/antd';
import { formatPartSearchSizeRange, partSearchDisplayName, type PartSearchPart } from './partSearchCatalog.demo';

/** Origin as written on the ConnectED part page ("Domestic, Global"). */
export function partSearchOriginLabel(origin: PartSearchPart['origin']): string {
  return origin.join(', ');
}

/** "Sizes 2"–8"", or "Size 2½"" for a part that comes in one size. */
export function partSearchSizesLabel(sizes: PartSearchPart['sizes']): string {
  return `${sizes.min === sizes.max ? 'Size' : 'Sizes'} ${formatPartSearchSizeRange(sizes)}`;
}

/** Product photo that keeps its box when the file is missing or broken, so every card in a row has the same height. */
export function PartSearchPartImage({
  src,
  height,
  maxWidth,
  zoomed = false,
}: {
  src: string;
  height: number;
  maxWidth: string | number;
  /** Card hover: the photo grows a little. */
  zoomed?: boolean;
}) {
  const { token } = theme.useToken();
  const [broken, setBroken] = useState(false);
  if (broken) {
    return (
      <PictureOutlined
        aria-label="No photo"
        style={{ fontSize: token.fontSizeHeading2, color: token.colorTextQuaternary }}
      />
    );
  }
  return (
    <img
      alt=""
      src={src}
      onError={() => setBroken(true)}
      style={{
        maxWidth,
        maxHeight: height,
        objectFit: 'contain',
        mixBlendMode: 'multiply',
        transform: zoomed ? 'scale(1.06)' : 'none',
        transition: `transform ${token.motionDurationMid} ${token.motionEaseOut}`,
      }}
    />
  );
}

/**
 * Part card (Figma Part Search - RSFC, "Results · scroll viewport" 11415:27954), one card per figure (not per size):
 * a 128 px photo box, then the name (Large/Medium, one line), "Brand · Figure 7811" with the figure in Medium, and
 * the description (two lines, secondary). The whole card opens the part page; on hover the border turns blue and the
 * photo grows a little.
 *
 * V2 (`details="tags"`) drops the description, which mostly repeats the name. Instead it shows the two facts that
 * decide whether the part fits the job: the size range and the material.
 */
export function PartSearchPartCard({
  item,
  onOpen,
  details = 'description',
}: {
  item: PartSearchPart;
  onOpen: () => void;
  details?: 'description' | 'tags';
}) {
  const { token } = theme.useToken();
  const [highlighted, setHighlighted] = useState(false);
  const imageHeight = token.controlHeight * 4;
  const photoWellBg = useProductPhotoWellBg();
  const name = partSearchDisplayName(item);
  return (
    <Card
      variant="borderless"
      role="button"
      tabIndex={0}
      aria-label={`Open ${item.brand} figure ${item.figure}, ${name}`}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onOpen();
        }
      }}
      onMouseEnter={() => setHighlighted(true)}
      onMouseLeave={() => setHighlighted(false)}
      onFocus={() => setHighlighted(true)}
      onBlur={() => setHighlighted(false)}
      styles={{ body: { padding: 0, display: 'flex', flexDirection: 'column', height: '100%' } }}
      style={{
        cursor: 'pointer',
        overflow: 'hidden',
        height: '100%',
        borderRadius: token.borderRadiusLG,
        background: token.colorBgContainer,
        boxShadow: token.boxShadowTertiary,
        outline: 'none',
        border: `${token.lineWidth}px ${token.lineType} ${highlighted ? token.colorPrimary : token.colorBorderSecondary}`,
        transition: `border-color ${token.motionDurationMid}`,
      }}
    >
      <Flex
        align="center"
        justify="center"
        style={{
          height: imageHeight,
          flex: 'none',
          overflow: 'hidden',
          background: photoWellBg,
          borderBottom: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
        }}
      >
        <PartSearchPartImage src={item.image} height={token.controlHeight * 3} maxWidth="80%" zoomed={highlighted} />
      </Flex>
      <Flex vertical gap={token.marginXXS} style={{ flex: 1, padding: token.paddingSM, minWidth: 0 }}>
        <Typography.Text
          ellipsis={{ tooltip: name }}
          style={{ ...hydraTextStyleToReactCss(hydraLargeMedium), color: token.colorText }}
        >
          {name}
        </Typography.Text>
        <Typography.Text ellipsis style={{ ...hydraTextStyleToReactCss(hydraBaseNormal), color: token.colorText }}>
          {`${item.brand} · Figure `}
          <Typography.Text style={{ ...hydraTextStyleToReactCss(hydraBaseMedium), color: token.colorText }}>
            {item.figure}
          </Typography.Text>
        </Typography.Text>
        {details === 'description' && item.description ? (
          <Typography.Paragraph
            ellipsis={{ rows: 2, tooltip: item.description }}
            // `pretty` keeps a single word from ending up alone on the last line.
            style={{
              ...hydraTextStyleToReactCss(hydraBaseNormal),
              color: token.colorTextDescription,
              margin: 0,
              textWrap: 'pretty',
            }}
          >
            {item.description}
          </Typography.Paragraph>
        ) : null}
      </Flex>
      {details === 'tags' ? (
        // V2 footer: one colour per kind of fact (size = blue, material = purple), never per value, so the colour tells
        // the reader what the tag is. A line above keeps it apart from the name, and it sticks to the bottom so tags
        // line up across a row.
        <Flex
          gap={token.marginXS}
          wrap="wrap"
          style={{
            flex: 'none',
            // Same space above and below the tags, so they sit in the middle between the line and the card edge.
            padding: token.paddingSM,
            alignItems: 'center',
            borderBlockStart: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
          }}
        >
          <HydraColorfulTag preset="blue">{partSearchSizesLabel(item.sizes)}</HydraColorfulTag>
          {item.material ? <HydraColorfulTag preset="purple">{item.material}</HydraColorfulTag> : null}
        </Flex>
      ) : null}
    </Card>
  );
}
