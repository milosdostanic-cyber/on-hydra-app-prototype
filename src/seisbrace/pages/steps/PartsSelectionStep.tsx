import type React from 'react';
import { useNavigate } from 'react-router-dom';

import { PIPE_ATTACHMENTS, STRUCTURAL_ATTACHMENTS, SWIVEL_TYPES } from '../../data/partsCatalog';
import { useSeisBrace } from '../../context/SeisBraceContext';
import { useSeisBraceWizard } from '../../context/SeisBraceWizardContext';
import { WizardFooter } from '../../components/WizardFooter';
import { PageDescription } from '../../../shell/PageDescription';
import { PartOptionCard } from '../../components/PartOptionCard';
import { draftToBraceFields } from '../../utils/draft';
import {
  App,
  Card,
  Radio,
  Space,
  Table,
  Typography,
  theme,
  type TableColumnsType,
} from '../../../ui/antd';
import type { PipeAttachment, StructuralAttachment, SwivelType } from '../../types';

export function PartsSelectionStep() {
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { updateBrace } = useSeisBrace();
  const { draft, patchDraft, goToStep } = useSeisBraceWizard();

  const cardGrid: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: token.marginSM,
  };

  const structuralColumns: TableColumnsType<StructuralAttachment> = [
    {
      title: '',
      key: 'select',
      width: 48,
      render: (_, row) => <Radio checked={draft.structuralAttachmentId === row.id} />,
    },
    { title: 'Attachment', dataIndex: 'name', ellipsis: true },
    { title: 'Fastener fig.', dataIndex: 'fastenerFigure', width: 130 },
    {
      title: 'Fastener load',
      dataIndex: 'fastenerLoadCapacity',
      width: 120,
      render: (v: number) => `${v.toLocaleString()} lbf`,
    },
    {
      title: 'Structural capacity',
      dataIndex: 'structuralAttachmentCapacity',
      width: 150,
      render: (v: number) => `${v.toLocaleString()} lbf`,
    },
    { title: 'Min slab', dataIndex: 'minSlabThickness', width: 100 },
  ];

  const finish = () => {
    if (draft.braceId) updateBrace(draft.braceId, draftToBraceFields(draft, 'COMPLETE'));
    message.success('Brace configuration completed.');
    navigate('/seisbrace');
  };

  const save = () => {
    if (draft.braceId) updateBrace(draft.braceId, draftToBraceFields(draft, 'INCOMPLETE'));
    message.success('Brace saved.');
    navigate('/seisbrace');
  };

  return (
    <Space orientation="vertical" size={token.marginLG} style={{ width: '100%' }}>
      <div>
        <Typography.Title level={4} style={{ margin: 0 }}>
          5. Select Parts
        </Typography.Title>
        <PageDescription>
          Select the swivel fitting, structural attachment, and pipe attachment for this brace.
        </PageDescription>
      </div>

      <Card size="small" title="Sway Brace Structural Fitting (aka Swivel)">
        <div role="radiogroup" aria-label="Sway Brace Structural Fitting" style={cardGrid}>
          {SWIVEL_TYPES.map((swivel: SwivelType) => (
            <PartOptionCard
              key={swivel.id}
              figure={swivel.figureNumber}
              image={swivel.image}
              details={[
                { label: 'Listed Load Rating', value: `${swivel.listedLoadRating.toLocaleString()} lbf` },
                { label: 'Adjusted Load Rating', value: `${swivel.adjustedLoadRating.toLocaleString()} lbf` },
              ]}
              selected={draft.swivelTypeId === swivel.id}
              disabled={swivel.disabled}
              disabledReason="Not available with current configuration"
              onSelect={() => patchDraft({ swivelTypeId: swivel.id })}
            />
          ))}
        </div>
      </Card>

      <Card size="small" title="Structural Attachments">
        <Table<StructuralAttachment>
          rowKey="id"
          size="small"
          columns={structuralColumns}
          dataSource={STRUCTURAL_ATTACHMENTS}
          pagination={false}
          scroll={{ x: 'max-content' }}
          onRow={(row) => ({
            onClick: () => patchDraft({ structuralAttachmentId: row.id }),
            style: { cursor: 'pointer' },
          })}
        />
      </Card>

      <Card size="small" title="Sway Brace Fitting">
        <div role="radiogroup" aria-label="Sway Brace Fitting" style={cardGrid}>
          {PIPE_ATTACHMENTS.map((pipe: PipeAttachment) => (
            <PartOptionCard
              key={pipe.id}
              figure={pipe.figureNumber}
              image={pipe.image}
              details={[
                { label: 'Attachment Size', value: pipe.size },
                { label: 'Attachment Capacity', value: `${pipe.capacity.toLocaleString()} lbf` },
              ]}
              selected={draft.pipeAttachmentId === pipe.id}
              onSelect={() => patchDraft({ pipeAttachmentId: pipe.id })}
            />
          ))}
        </div>
      </Card>

      <WizardFooter
        onBack={() => goToStep('structure-sway-brace')}
        onSave={save}
        onNext={finish}
        nextLabel="Finish"
      />
    </Space>
  );
}
