import { CopyOutlined, DeleteOutlined, ExclamationCircleFilled, MoreOutlined, PlusOutlined } from '@ant-design/icons';
import { useState, type Key } from 'react';

import { BRACE_DESCRIPTION_LABELS } from '../constants/options';
import { CopyBraceDestinationModal, type CopyBraceDestination } from './CopyBraceDestinationModal';
import { useSeisBrace } from '../context/SeisBraceContext';
import {
  App,
  Button,
  Dropdown,
  Empty,
  Flex,
  Space,
  Table,
  Tooltip,
  Typography,
  theme,
  type TableColumnsType,
} from '../../ui/antd';
import { useRowDragReorder } from '../../ui/useRowDragReorder';
import { shellTableLinkButtonStyle, shellTableStyles } from '../../shell/shellTablePatterns';
import type { Brace, SeismicDesign } from '../types';

/** Smallest width that shows every column on one line. */
const BRACE_TABLE_MIN_WIDTH = 1200;

type Props = {
  design: SeismicDesign | undefined;
  designs: SeismicDesign[];
  braces: Brace[];
  selectedKeys: Key[];
  onSelectionChange: (keys: Key[]) => void;
  onEditBrace: (brace: Brace) => void;
  onNewBrace: () => void;
  onBraceCopied: (designId: string) => void;
};

/**
 * Brace configurations table (real app `BraceTable`): drag to reorder, select complete braces.
 * Same table pattern as the rest of the app: default size, fixed layout, shared header style, edge to
 * edge in its card (UX-007). Every value has its own column and one line, like the real app; below
 * the minimum width the table scrolls sideways without pinned columns.
 */
export function BraceTable({
  design,
  designs,
  braces,
  selectedKeys,
  onSelectionChange,
  onEditBrace,
  onNewBrace,
  onBraceCopied,
}: Props) {
  const { token } = theme.useToken();
  const { modal, message } = App.useApp();
  const { deleteBraces, copyBrace, createDesign, reorderBrace } = useSeisBrace();
  const drag = useRowDragReorder<Brace>((id, targetId) => design && reorderBrace(design.id, id, targetId));
  const [braceToCopy, setBraceToCopy] = useState<Brace | null>(null);

  const unitSuffix = design?.unit === 'METRIC' ? 'kN' : 'lbf';
  const hasUserDefined = braces.some((b) => b.isStructureUserDefined || b.isFastenerUserDefined);

  const handleCopyConfirm = (destination: CopyBraceDestination) => {
    if (!braceToCopy || !design) return;
    let targetId = design.id;
    if (destination.kind === 'existing') {
      targetId = destination.designId;
    } else if (destination.kind === 'new') {
      targetId = createDesign(design.projectId, {
        name: destination.name,
        projectDate: new Date().toISOString(),
        codeRequirement: design.codeRequirement,
        loadType: design.loadType,
        unit: design.unit,
        notes: design.notes,
      });
    }
    const newId = copyBrace(braceToCopy.id, targetId);
    setBraceToCopy(null);
    if (newId) onBraceCopied(targetId);
  };

  const confirmDelete = (brace: Brace) => {
    modal.confirm({
      title: 'Delete brace?',
      okText: 'Delete',
      okButtonProps: { danger: true },
      content: `Are you sure you want to delete the brace "${brace.displayName}"? This action cannot be undone.`,
      onOk: () => {
        deleteBraces([brace.id]);
        message.success('Brace deleted');
      },
    });
  };

  /** User-defined structure or fastener: "* " prefix in the error colour (real app). */
  const userDefined = (value: string) => (
    <Typography.Text type="danger" ellipsis={{ tooltip: `* ${value}` }}>
      * {value}
    </Typography.Text>
  );
  /** One line per cell, as in the other app tables; long text ends with "..." and shows in a tooltip. */
  const textCell = (value: string | null) =>
    value ? <Typography.Text ellipsis={{ tooltip: value }}>{value}</Typography.Text> : '-';

  const baseStyles = shellTableStyles(token);
  const tableStyles = {
    ...baseStyles,
    header: { ...baseStyles?.header, cell: { ...baseStyles?.header?.cell, whiteSpace: 'nowrap' as const } },
  };

  const columns: TableColumnsType<Brace> = [
    { title: '', key: 'drag', width: 32, render: () => drag.handle },
    {
      title: 'Brace Name',
      dataIndex: 'displayName',
      width: 108,
      render: (value: string, row) => (
        <Flex align="center" gap={token.marginXS} style={{ minWidth: 0 }}>
          <Button
            type="link"
            style={{ ...shellTableLinkButtonStyle, maxWidth: '100%' }}
            onClick={() => onEditBrace(row)}
            title={value}
          >
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</span>
          </Button>
          {row.status !== 'COMPLETE' ? (
            <Tooltip title="Brace is incomplete. Finish the wizard to complete it.">
              <ExclamationCircleFilled style={{ color: token.colorWarning }} aria-label="Incomplete brace" />
            </Tooltip>
          ) : null}
        </Flex>
      ),
    },
    { title: 'Drawing Ref', dataIndex: 'drawingRef', width: 106, render: textCell },
    {
      title: 'Qty',
      dataIndex: 'qty',
      align: 'right',
      width: 56,
      render: (value: number | null) => (value == null ? '-' : value),
    },
    {
      title: 'Seismic Load',
      dataIndex: 'seismicLoad',
      align: 'right',
      width: 116,
      render: (value: number) => (value > 0 ? `${value.toLocaleString()} ${unitSuffix}` : '-'),
    },
    {
      title: 'Structure',
      dataIndex: 'structure',
      width: 148,
      render: (value: string, row) => (row.isStructureUserDefined ? userDefined(value) : textCell(value)),
    },
    {
      title: 'Brace Description',
      dataIndex: 'braceDescription',
      width: 178,
      render: (value: Brace['braceDescription']) => textCell(BRACE_DESCRIPTION_LABELS[value]),
    },
    {
      title: 'Fastener',
      dataIndex: 'fastener',
      width: 194,
      render: (value: string, row) => (row.isFastenerUserDefined ? userDefined(value) : textCell(value)),
    },
    {
      title: 'Attachments',
      dataIndex: 'attachments',
      width: 120,
      render: (value: string) => textCell(value && value !== '-' ? value : null),
    },
    {
      title: 'Actions',
      key: 'actions',
      align: 'right',
      width: 108,
      render: (_, row) => (
        <Space size={token.marginXS}>
          <Button size="small" onClick={() => onEditBrace(row)}>
            Edit
          </Button>
          <Dropdown
            trigger={['click']}
            menu={{
              items: [
                { key: 'copy', icon: <CopyOutlined />, label: 'Copy' },
                { type: 'divider' },
                {
                  key: 'delete',
                  icon: <DeleteOutlined />,
                  label: 'Delete',
                  danger: true,
                },
              ],
              onClick: ({ key }) => (key === 'copy' ? setBraceToCopy(row) : confirmDelete(row)),
            }}
          >
            <Button size="small" icon={<MoreOutlined />} aria-label={`More actions for ${row.displayName}`} />
          </Dropdown>
        </Space>
      ),
    },
  ];

  return (
    <div>
      {braces.length > 0 ? (
        <Table<Brace>
          rowKey="id"
          columns={columns}
          dataSource={braces}
          pagination={false}
          tableLayout="fixed"
          // Below this width the table scrolls sideways, as the BOM tables do. No pinned columns,
          // so nothing slides under Actions.
          scroll={{ x: BRACE_TABLE_MIN_WIDTH }}
          styles={tableStyles}
          onRow={drag.rowProps}
          rowSelection={{
            selectedRowKeys: selectedKeys,
            onChange: onSelectionChange,
            getCheckboxProps: (row) => ({
              disabled: row.status !== 'COMPLETE',
              title: row.status !== 'COMPLETE' ? 'Brace is incomplete and cannot be selected' : undefined,
            }),
          }}
        />
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          style={{ paddingBlock: token.paddingLG }}
          description={
            <Space orientation="vertical" size={token.marginXXS}>
              <Typography.Text>This design has no brace configurations yet.</Typography.Text>
              <Typography.Text type="secondary">Add a brace configuration to start.</Typography.Text>
            </Space>
          }
        />
      )}

      <Flex
        vertical
        gap={token.marginXS}
        align="flex-start"
        style={{ padding: `${token.paddingSM}px ${token.padding}px` }}
      >
        <Button icon={<PlusOutlined />} onClick={onNewBrace} disabled={!design}>
          New Brace Configuration
        </Button>
        {hasUserDefined ? (
          <Typography.Text type="danger" italic style={{ fontSize: token.fontSizeSM }}>
            * This field entry has been defined by the end user. Anvil International has not verified its load capacity
            for this application.
          </Typography.Text>
        ) : null}
      </Flex>

      <CopyBraceDestinationModal
        open={braceToCopy !== null}
        braceName={braceToCopy?.displayName ?? ''}
        sourceDesign={design}
        designs={designs}
        onConfirm={handleCopyConfirm}
        onCancel={() => setBraceToCopy(null)}
      />
    </div>
  );
}
