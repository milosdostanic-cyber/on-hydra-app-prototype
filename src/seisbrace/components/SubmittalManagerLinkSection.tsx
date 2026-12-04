import { InboxOutlined, SyncOutlined } from '@ant-design/icons';

import { Badge, Button, Flex, List, Space, Typography, theme } from '../../ui/antd';
import { hydraBaseStrong, hydraTextStyleToReactCss } from '../../theme/hydraTypography';

type Props = {
  packageName: string;
  syncedAt: string;
  /** True when braces or parts changed after the last send. */
  outOfDate: boolean;
  onView: () => void;
  onUpdate: () => void;
};

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

/**
 * The Submittal Manager package linked to the selected design (SUBMGR-26 prototype). Same list
 * look as `FileListSection`. Updating is manual: the user decides when the package follows the design.
 */
export function SubmittalManagerLinkSection({ packageName, syncedAt, outOfDate, onView, onUpdate }: Props) {
  const { token } = theme.useToken();

  return (
    <Space orientation="vertical" size={token.marginXS} style={{ width: '100%' }}>
      <Typography.Text style={hydraTextStyleToReactCss(hydraBaseStrong)}>Submittal Manager</Typography.Text>
      <List bordered>
        <List.Item>
          <Flex align="center" justify="space-between" gap={token.marginSM} wrap="wrap" style={{ width: '100%' }}>
            <Flex align="center" gap={token.marginSM} style={{ minWidth: 0 }}>
              <InboxOutlined style={{ color: token.colorPrimary }} />
              <div style={{ minWidth: 0 }}>
                <Typography.Text ellipsis={{ tooltip: packageName }} style={{ display: 'block' }}>
                  {packageName}
                </Typography.Text>
                <Flex align="center" gap={token.marginXS} wrap="wrap">
                  <Badge
                    status={outOfDate ? 'warning' : 'success'}
                    text={outOfDate ? 'Design changed since last send' : 'Up to date'}
                  />
                  <Typography.Text type="secondary">· Sent {dateFormatter.format(new Date(syncedAt))}</Typography.Text>
                </Flex>
              </div>
            </Flex>
            <Space size={token.marginXS}>
              {outOfDate ? (
                <Button icon={<SyncOutlined />} onClick={onUpdate}>
                  Update package
                </Button>
              ) : null}
              <Button type="link" onClick={onView}>
                View in Submittal Manager
              </Button>
            </Space>
          </Flex>
        </List.Item>
      </List>
    </Space>
  );
}
