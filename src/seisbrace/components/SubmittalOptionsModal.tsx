import { FilePdfOutlined, SnippetsOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';

import { hydraBaseStrong, hydraTextStyleToReactCss } from '../../theme/hydraTypography';
import { Checkbox, Col, Flex, Modal, Row, Typography, theme } from '../../ui/antd';
import { OptionCard } from '../../ui/OptionCard';
import type { SeisBraceFile } from '../types';

export type ReportSubmittalChoice = {
  includeSubmittal: boolean;
  fileIds: string[];
};

type ReportOption = 'report' | 'report-and-submittal';

type Props = {
  open: boolean;
  selectedBraceCount: number;
  /** Files the user uploaded to the project (fastener calculations). Only these can be attached. */
  attachmentFiles: SeisBraceFile[];
  onGenerate: (choice: ReportSubmittalChoice) => void;
  onCancel: () => void;
};

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}

/**
 * "Choose Submittal Option" (real app `SubmittalOptionsModal`, 782px). Only the report, for the
 * selected braces. Sending to Submittal Manager is not here: it is a design action below the brace
 * table, so it does not look tied to the selection (Ivan, 4 Dec).
 * - The real app's two options, side by side, as DS `OptionCard` (type option, radio, horizontal).
 *   The user picks one; clicking the picked one again clears it.
 * - Nothing is picked when the modal opens, so "Generate" stays disabled until the user picks.
 * - "Select Attachments to Include" as in the real app, in a nested block (`colorFillQuaternary`,
 *   `borderRadius` 6, no shadow, UX-023).
 */
export function SubmittalOptionsModal({
  open,
  selectedBraceCount,
  attachmentFiles,
  onGenerate,
  onCancel,
}: Props) {
  const { token } = theme.useToken();
  const [reportOption, setReportOption] = useState<ReportOption | null>(null);
  const [fileIds, setFileIds] = useState<string[]>([]);

  useEffect(() => {
    if (open) {
      setReportOption(null);
      setFileIds([]);
    }
  }, [open]);

  const pick = (option: ReportOption) => setReportOption((current) => (current === option ? null : option));
  const braces = plural(selectedBraceCount, 'selected brace');
  const cardStyle = { height: '100%', alignItems: 'flex-start' } as const;

  return (
    <Modal
      open={open}
      title="Choose Submittal Option"
      okText="Generate"
      okButtonProps={{ disabled: reportOption === null }}
      onOk={() => onGenerate({ includeSubmittal: reportOption === 'report-and-submittal', fileIds })}
      onCancel={onCancel}
      width={782}
      destroyOnHidden
    >
      <Flex vertical gap={token.margin}>
        {/* Icon colours match the same icons elsewhere: PDF `colorError`, submittal `colorPrimary`. */}
        <Row gutter={[token.margin, token.margin]} role="radiogroup" aria-label="Report option">
          <Col span={12}>
            <OptionCard
              type="option"
              layout="horizontal"
              control="radio"
              icon={<FilePdfOutlined style={{ color: token.colorError }} />}
              title="Generate Report"
              description={`A report of all calculations for the ${braces}.`}
              selected={reportOption === 'report'}
              onClick={() => pick('report')}
              style={cardStyle}
            />
          </Col>
          <Col span={12}>
            <OptionCard
              type="option"
              layout="horizontal"
              control="radio"
              icon={<SnippetsOutlined style={{ color: token.colorPrimary }} />}
              title="Generate Report and a Submittal"
              description="The calculations report plus a submittal with the product specifications of the selected parts."
              selected={reportOption === 'report-and-submittal'}
              onClick={() => pick('report-and-submittal')}
              style={cardStyle}
            />
          </Col>
        </Row>

        {attachmentFiles.length > 0 ? (
          <Flex
            vertical
            gap={token.marginSM}
            style={{ padding: token.padding, background: token.colorFillQuaternary, borderRadius: token.borderRadius }}
          >
            <Typography.Text style={hydraTextStyleToReactCss(hydraBaseStrong)}>
              Select Attachments to Include
            </Typography.Text>
            <Checkbox.Group value={fileIds} onChange={(vals) => setFileIds(vals as string[])}>
              <Flex vertical gap={token.marginXS}>
                {attachmentFiles.map((file) => (
                  <Checkbox key={file.id} value={file.id}>
                    {file.title}
                  </Checkbox>
                ))}
              </Flex>
            </Checkbox.Group>
          </Flex>
        ) : null}
      </Flex>
    </Modal>
  );
}
