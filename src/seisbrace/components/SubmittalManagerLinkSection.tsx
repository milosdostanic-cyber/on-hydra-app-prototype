import { InboxOutlined, SendOutlined, SyncOutlined } from '@ant-design/icons';

import { Badge, Button, Flex, List, Space, Tooltip, Typography, theme } from '../../ui/antd';
import { hydraBaseStrong, hydraTextStyleToReactCss } from '../../theme/hydraTypography';

type LinkedPackage = {
  name: string;
  syncedAt: string;
  /** True when braces or parts changed after the last send. */
  outOfDate: boolean;
};

type Props = {
  /** The package already linked to this design, or undefined before the first send. */
  linkedPackage?: LinkedPackage;
  /** Whole-design numbers: parts that would go to the package, braces left out (no parts yet). */
  partCount: number;
  skippedBraceCount: number;
  onSend: () => void;
  onView: () => void;
};

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}

/**
 * Submittal Manager link for the selected design (SUBMGR-26 prototype). Always shown below the
 * brace table and not tied to the brace selection: it always uses the whole design (Ivan, 4 Dec).
 * - Before the first send: "Not sent yet" and "Send to Submittal Manager".
 * - After a send: the package, its status and "View in Submittal Manager". When the design changed,
 *   "Update package". Updating is manual: the user decides when the package follows the design.
 * Same list look as `FileListSection`.
 */
export function SubmittalManagerLinkSection({ linkedPackage, partCount, skippedBraceCount, onSend, onView }: Props) {
  const { token } = theme.useToken();
  const canSend = partCount > 0;
  const skippedNote =
    skippedBraceCount > 0
      ? ` ${plural(skippedBraceCount, 'brace')} ${skippedBraceCount === 1 ? 'has' : 'have'} no parts yet and ${
          skippedBraceCount === 1 ? 'is' : 'are'
        } left out.`
      : '';

  return (
    <Space orientation="vertical" size={token.marginXS} style={{ width: '100%' }}>
      <Typography.Text style={hydraTextStyleToReactCss(hydraBaseStrong)}>Submittal Manager</Typography.Text>
      <List bordered>
        <List.Item>
          <Flex align="center" justify="space-between" gap={token.marginSM} wrap="wrap" style={{ width: '100%' }}>
            <Flex align="center" gap={token.marginSM} style={{ minWidth: 0, flex: 1 }}>
              <InboxOutlined style={{ color: token.colorPrimary }} />
              {linkedPackage ? (
                <div style={{ minWidth: 0 }}>
                  <Typography.Text ellipsis={{ tooltip: linkedPackage.name }} style={{ display: 'block' }}>
                    {linkedPackage.name}
                  </Typography.Text>
                  <Flex align="center" gap={token.marginXS} wrap="wrap">
                    <Badge
                      status={linkedPackage.outOfDate ? 'warning' : 'success'}
                      text={linkedPackage.outOfDate ? 'Design changed since last send' : 'Up to date'}
                    />
                    <Typography.Text type="secondary">
                      · Sent {dateFormatter.format(new Date(linkedPackage.syncedAt))}
                    </Typography.Text>
                  </Flex>
                </div>
              ) : (
                <div style={{ minWidth: 0 }}>
                  <Badge status="default" text="Not sent yet" />
                  <Typography.Text type="secondary" style={{ display: 'block' }}>
                    {canSend
                      ? `Sends ${plural(partCount, 'part')} with quantities from the whole design, not only the selected braces.${skippedNote}`
                      : 'No brace has parts yet.'}
                  </Typography.Text>
                </div>
              )}
            </Flex>
            <Space size={token.marginXS}>
              {linkedPackage ? (
                <>
                  {linkedPackage.outOfDate ? (
                    <Button icon={<SyncOutlined />} disabled={!canSend} onClick={onSend}>
                      Update package
                    </Button>
                  ) : null}
                  <Button type="link" onClick={onView}>
                    View in Submittal Manager
                  </Button>
                </>
              ) : (
                <Tooltip title={canSend ? undefined : 'No brace has parts yet. Finish step 5 for a brace first.'}>
                  <Button icon={<SendOutlined />} disabled={!canSend} onClick={onSend}>
                    Send to Submittal Manager
                  </Button>
                </Tooltip>
              )}
            </Space>
          </Flex>
        </List.Item>
      </List>
    </Space>
  );
}
