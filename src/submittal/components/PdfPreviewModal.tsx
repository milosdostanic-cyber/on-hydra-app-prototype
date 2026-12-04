import { FilePdfOutlined } from '@ant-design/icons';

import { App, Button, Flex, Modal, Typography, theme } from '../../ui/antd';
import { EmptyStateBlock } from '../../ui/EmptyStateBlock';
import type { SubmittalPackage } from '../types';
import { hydraBaseStrong, hydraTextStyleToReactCss } from '../../theme/hydraTypography';

type Props = {
  open: boolean;
  pkg: SubmittalPackage | null;
  onCancel: () => void;
};

/**
 * Package preview and download (real app `PdfPreviewModal`, 900px wide). The real app shows the
 * server-made PDF in an iframe; the prototype draws a stand-in page that lists the cut sheets.
 */
export function PdfPreviewModal({ open, pkg, onCancel }: Props) {
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const count = pkg?.parts.length ?? 0;

  const handleDownload = () => {
    if (!pkg) return;
    const file = `${pkg.name.replace(/[\\/:*?"<>|]/g, '_') || 'Submittal-Package'}.pdf`;
    message.success(`${file} downloaded`);
    onCancel();
  };

  return (
    <Modal
      open={open}
      centered
      width={900}
      onCancel={onCancel}
      title={
        <Flex vertical gap={token.marginXXS}>
          <span>{pkg?.name ?? 'Preview'}</span>
          <Typography.Text type="secondary" style={{ fontWeight: 'normal' }}>
            {count} item{count === 1 ? '' : 's'}
          </Typography.Text>
        </Flex>
      }
      footer={[
        <Button key="back" onClick={onCancel}>
          Go Back and Review
        </Button>,
        <Button key="download" type="primary" onClick={handleDownload} disabled={count === 0}>
          Download
        </Button>,
      ]}
    >
      {pkg && count > 0 ? (
        <Flex
          vertical
          gap={token.marginSM}
          style={{
            height: '60vh',
            overflowY: 'auto',
            background: token.colorFillQuaternary,
            borderRadius: token.borderRadius,
            padding: token.paddingLG,
          }}
        >
          {pkg.parts.map((part, index) => (
            <Flex
              key={part.id}
              align="center"
              gap={token.marginSM}
              style={{
                background: token.colorBgContainer,
                borderRadius: token.borderRadiusSM,
                padding: `${token.paddingSM}px ${token.padding}px`,
              }}
            >
              <FilePdfOutlined style={{ color: token.colorError, fontSize: token.fontSizeLG }} />
              <Flex vertical style={{ minWidth: 0 }}>
                <Typography.Text style={hydraTextStyleToReactCss(hydraBaseStrong)} ellipsis>
                  {index + 1}. {part.displayName}
                </Typography.Text>
                <Typography.Text type="secondary">
                  Cut sheet · Fig. {part.figureNumber.replace(/^Fig\. /, '')}
                  {part.qty !== undefined ? ` · Qty ${part.qty}` : ''}
                </Typography.Text>
              </Flex>
            </Flex>
          ))}
        </Flex>
      ) : (
        <EmptyStateBlock
          title="Nothing to preview yet"
          description="Add parts to this package first. Their cut sheets make up the submittal PDF."
        />
      )}
    </Modal>
  );
}
