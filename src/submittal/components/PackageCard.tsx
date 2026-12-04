import {
  DeleteOutlined,
  DownloadOutlined,
  DownOutlined,
  EditOutlined,
  ExportOutlined,
  FileImageOutlined,
  PlusOutlined,
  RightOutlined,
  SyncOutlined,
} from '@ant-design/icons';
import { useCallback, useEffect, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

import { CATALOG_DEMO_PARTS } from '../../catalog/catalogDemoData';
import { PIPE_ATTACHMENTS, SWIVEL_TYPES } from '../../seisbrace/data/partsCatalog';
import { useActionTrail } from '../../context/ActionTrailContext';
import { markItemViewed, shouldShowNewTag } from '../../context/actionTrailStore';
import { useSubmittalPackages } from '../../context/SubmittalPackagesContext';
import { ActionTrailNewTag } from '../../search/components/ActionTrailNewTag';
import { actionTrailTableRowProps } from '../../search/actionTrailStyles';
import { shellTableLinkButtonStyle, shellTableStyles } from '../../shell/shellTablePatterns';
import { hydraBaseStrong, hydraTextStyleToReactCss } from '../../theme/hydraTypography';
import {
  Alert,
  App,
  Button,
  Card,
  Flex,
  Table,
  Tooltip,
  Typography,
  theme,
  type TableColumnsType,
} from '../../ui/antd';
import { EmptyStateBlock } from '../../ui/EmptyStateBlock';
import { HydraColorfulTag } from '../../ui/HydraTag';
import { useRowDragReorder } from '../../ui/useRowDragReorder';
import type { SubmittalPackage, SubmittalPackagePart } from '../types';

/** State of the SeisBrace design behind a linked package (SUBMGR-26 prototype). */
export type PackageSeisBraceLink = {
  designName: string;
  /** False when the design was deleted after the last send. */
  designExists: boolean;
  /** True when braces or parts changed after the last send. */
  outOfDate: boolean;
  onOpenDesign: () => void;
  onUpdate: () => void;
};

type Props = {
  pkg: SubmittalPackage;
  /** The page owns which packages are open; each one can be opened and closed on its own. */
  open: boolean;
  /** Open this package (used when it just got a part). */
  onOpen: (pkg: SubmittalPackage) => void;
  /** Open or close this package from its header. */
  onToggle: (pkg: SubmittalPackage) => void;
  onDownload: (pkg: SubmittalPackage) => void;
  onEdit: (pkg: SubmittalPackage) => void;
  onAddPart: (pkg: SubmittalPackage) => void;
  /** Set only for packages linked to a SeisBrace design. */
  seisBrace?: PackageSeisBraceLink;
};

/** "3 items • May 28, 2026, 3:12 PM", the real app's card subtitle. */
const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

/** Catalog photos, plus SeisBrace part photos for rows sent from SeisBrace (part key `sb-<id>`). */
const imageByPartKey = new Map<string, string | undefined>([
  ...CATALOG_DEMO_PARTS.map((p) => [p.key, p.featuredImageUrl] as const),
  ...[...SWIVEL_TYPES, ...PIPE_ATTACHMENTS].map((p) => [`sb-${p.id}`, p.image] as const),
]);

/**
 * Submittal package card (real app `PackageCard`): every card opens and closes from its header, and
 * the page opens the first one on the first visit. The footer holds download, edit and
 * delete. Parts reorder by drag. Card and body are white (UX-023), the table runs edge to edge (UX-007).
 */
export function PackageCard({ pkg, open, onOpen, onToggle, onDownload, onEdit, onAddPart, seisBrace }: Props) {
  const { token } = theme.useToken();
  const { modal, message } = App.useApp();
  const { entries, activateItemGuidance, markSubProjectViewed } = useActionTrail();
  const navigate = useNavigate();
  const { deletePackage, removePartFromPackage, reorderPart } = useSubmittalPackages();
  const expanded = open;
  const drag = useRowDragReorder<SubmittalPackagePart>((id, targetId) => reorderPart(pkg.id, id, targetId));

  const isTrailRow = useCallback(
    (row: SubmittalPackagePart) => shouldShowNewTag('submittal', pkg.id, row.id, row.partKey),
    // `entries` re-evaluates the trail after a new add.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pkg.id, entries],
  );
  const hasTrailItems = pkg.parts.some(isTrailRow);

  // A package that just got a part opens by itself (real app: the highlighted card is forced open).
  useEffect(() => {
    if (hasTrailItems && !open) onOpen(pkg);
    // Only when the trail state changes, so the user can still open another package.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasTrailItems]);

  useEffect(() => {
    if (!expanded) return;
    activateItemGuidance('submittal', pkg.id);
    if (pkg.parts.some((row) => shouldShowNewTag('submittal', pkg.id, row.id, row.partKey))) {
      markSubProjectViewed('submittal', pkg.id);
    }
  }, [expanded, pkg.id, pkg.parts, activateItemGuidance, markSubProjectViewed]);

  const confirmRemovePart = (row: SubmittalPackagePart) => {
    modal.confirm({
      title: 'Remove part from package?',
      content: `"${row.displayName}" leaves "${pkg.name}". The part stays in the catalog.`,
      okText: 'Remove',
      okButtonProps: { danger: true },
      onOk: () => {
        removePartFromPackage(pkg.id, row.id);
        message.success('Part removed');
      },
    });
  };

  const confirmDeletePackage = () => {
    modal.confirm({
      title: 'Delete package?',
      content: 'Are you sure you want to delete this package? This action cannot be undone.',
      okText: 'Delete',
      okButtonProps: { danger: true },
      onOk: () => {
        deletePackage(pkg.id);
        message.success('Package deleted');
      },
    });
  };

  const openPart = (row: SubmittalPackagePart) => {
    markItemViewed('submittal', pkg.id, row.id, row.partKey);
    navigate(`/search/parts/${row.partKey}`);
  };

  /** SeisBrace parts have no catalog page until the PIM Sync epic links them (INT-1). */
  const partLink = (row: SubmittalPackagePart, text: string) =>
    row.fromSeisBrace ? (
      <Typography.Text ellipsis={{ tooltip: text }}>{text}</Typography.Text>
    ) : (
      <Button
        type="link"
        style={{ ...shellTableLinkButtonStyle, maxWidth: '100%' }}
        onClick={() => openPart(row)}
        title={text}
      >
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{text}</span>
      </Button>
    );

  const columns: TableColumnsType<SubmittalPackagePart> = [
    { title: '', key: 'drag', width: 40, render: () => drag.handle },
    {
      title: 'Part Image',
      key: 'image',
      width: 100,
      render: (_, row) => {
        const src = imageByPartKey.get(row.partKey);
        return (
          <Flex
            align="center"
            justify="center"
            style={{
              width: 48,
              height: 48,
              borderRadius: token.borderRadiusSM,
              background: token.colorFillQuaternary,
              color: token.colorTextQuaternary,
              overflow: 'hidden',
            }}
          >
            {src ? (
              <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            ) : (
              <FileImageOutlined />
            )}
          </Flex>
        );
      },
    },
    {
      title: 'Part Name',
      dataIndex: 'displayName',
      render: (value: string, row) => (
        <Flex align="center" gap={token.marginXS} style={{ minWidth: 0 }}>
          {partLink(row, value || row.figureNumber)}
          <ActionTrailNewTag module="submittal" subProjectId={pkg.id} itemId={row.id} partKey={row.partKey} />
        </Flex>
      ),
    },
    {
      title: 'Fig Number',
      dataIndex: 'figureNumber',
      width: 120,
      render: (value: string, row) => partLink(row, value),
    },
    ...(pkg.source
      ? [
          {
            title: 'Qty',
            dataIndex: 'qty',
            key: 'qty',
            width: 72,
            align: 'right' as const,
            render: (value: number | undefined) => (value === undefined ? '-' : value),
          },
        ]
      : []),
    {
      title: 'Actions',
      key: 'actions',
      width: 104,
      align: 'right',
      render: (_, row) =>
        row.fromSeisBrace ? (
          <Tooltip title="This part comes from SeisBrace. Change it in the design.">
            <Button size="small" danger disabled>
              Remove
            </Button>
          </Tooltip>
        ) : (
          <Button size="small" danger onClick={() => confirmRemovePart(row)}>
            Remove
          </Button>
        ),
    },
  ];

  const toggleThis = () => onToggle(pkg);
  const itemCount = `${pkg.parts.length} item${pkg.parts.length === 1 ? '' : 's'}`;

  const footerAction = (title: string, icon: ReactNode, onClick: () => void, danger = false) => (
    <Tooltip title={title} key={title}>
      <Button type="text" danger={danger} icon={icon} aria-label={title} onClick={onClick} />
    </Tooltip>
  );

  return (
    <Card
      variant="borderless"
      style={{ boxShadow: token.boxShadowTertiary, borderRadius: token.borderRadiusLG, overflow: 'hidden' }}
      styles={{ body: { padding: 0 } }}
      actions={[
        footerAction('Download package', <DownloadOutlined />, () => onDownload(pkg)),
        footerAction('Edit package', <EditOutlined />, () => onEdit(pkg)),
        footerAction('Delete package', <DeleteOutlined />, confirmDeletePackage, true),
      ]}
    >
      <Flex
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        onClick={toggleThis}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleThis();
          }
        }}
        align="center"
        justify="space-between"
        gap={token.marginSM}
        wrap="wrap"
        style={{ padding: `${token.paddingSM}px ${token.padding}px`, cursor: 'pointer' }}
      >
        <Flex align="center" gap={token.marginXS} style={{ minWidth: 0 }}>
          {expanded ? (
            <DownOutlined style={{ color: token.colorTextTertiary }} />
          ) : (
            <RightOutlined style={{ color: token.colorTextTertiary }} />
          )}
          <Typography.Text ellipsis={{ tooltip: pkg.name }} style={hydraTextStyleToReactCss(hydraBaseStrong)}>
            {pkg.name}
          </Typography.Text>
          {seisBrace ? <HydraColorfulTag preset="blue">From SeisBrace</HydraColorfulTag> : null}
        </Flex>
        <Typography.Text type="secondary">
          {itemCount} • {dateTimeFormatter.format(new Date(pkg.updatedAt))}
        </Typography.Text>
      </Flex>

      {expanded ? (
        <div style={{ borderTop: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}` }}>
          {seisBrace ? (
            <Flex
              vertical
              gap={token.marginSM}
              style={{
                padding: `${token.paddingSM}px ${token.padding}px`,
                borderBottom: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
              }}
            >
              <Flex align="center" justify="space-between" gap={token.marginSM} wrap="wrap">
                <Typography.Text type="secondary">
                  Parts and quantities come from the SeisBrace design &ldquo;{seisBrace.designName}&rdquo;.
                </Typography.Text>
                {seisBrace.designExists ? (
                  <Button size="small" icon={<ExportOutlined />} onClick={seisBrace.onOpenDesign}>
                    Open design in SeisBrace
                  </Button>
                ) : null}
              </Flex>
              {seisBrace.designExists && seisBrace.outOfDate ? (
                <Alert
                  type="warning"
                  showIcon
                  title="The SeisBrace design changed after the last send."
                  description="Update the package to get the current parts and quantities. Parts you added from the catalog stay."
                  action={
                    <Button size="small" icon={<SyncOutlined />} onClick={seisBrace.onUpdate}>
                      Update from SeisBrace
                    </Button>
                  }
                />
              ) : null}
              {!seisBrace.designExists ? (
                <Alert
                  type="info"
                  showIcon
                  title="The SeisBrace design was deleted."
                  description="The parts stay in this package, but they can no longer be updated."
                />
              ) : null}
            </Flex>
          ) : null}

          {pkg.parts.length > 0 ? (
            <>
              <Table
                rowKey="id"
                columns={columns}
                dataSource={pkg.parts}
                pagination={false}
                tableLayout="fixed"
                onRow={(record) => {
                  const trail = actionTrailTableRowProps(token, isTrailRow(record));
                  const dragProps = drag.rowProps(record);
                  return { ...trail, ...dragProps, style: { ...trail.style, ...dragProps.style } };
                }}
                styles={shellTableStyles(token)}
              />
              <div style={{ padding: `${token.paddingSM}px ${token.padding}px` }}>
                <Button icon={<PlusOutlined />} onClick={() => onAddPart(pkg)}>
                  Add another Part
                </Button>
              </div>
            </>
          ) : (
            <EmptyStateBlock
              title="You have no parts yet"
              description="Add parts from the product catalog to build this submittal package."
              action={{ label: 'Add a New Part', icon: <PlusOutlined />, onClick: () => onAddPart(pkg) }}
            />
          )}
        </div>
      ) : null}
    </Card>
  );
}
