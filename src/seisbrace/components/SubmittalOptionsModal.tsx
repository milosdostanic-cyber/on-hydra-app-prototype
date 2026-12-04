import { FilePdfOutlined, SendOutlined, SnippetsOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';

import { hydraBaseStrong, hydraTextStyleToReactCss } from '../../theme/hydraTypography';
import { Checkbox, Col, Flex, Modal, Row, Typography, theme } from '../../ui/antd';
import { OptionCard } from '../../ui/OptionCard';
import type { SeisBraceFile } from '../types';

export type ReportSubmittalChoice = {
  report: boolean;
  includeSubmittal: boolean;
  sendToSubmittalManager: boolean;
  fileIds: string[];
};

type ReportOption = 'report' | 'report-and-submittal';

type Props = {
  open: boolean;
  selectedBraceCount: number;
  /** Whole-design numbers for the Submittal Manager action. */
  designPartCount: number;
  skippedBraceCount: number;
  /** Name of the package already linked to this design, if any. */
  linkedPackageName?: string;
  /** Files the user uploaded to the project (fastener calculations). Only these can be attached. */
  attachmentFiles: SeisBraceFile[];
  onGenerate: (choice: ReportSubmittalChoice) => void;
  onCancel: () => void;
};

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}

/**
 * "Choose Submittal Option" (real app `SubmittalOptionsModal`, 782px, extended for SUBMGR-26).
 * - The real app's two report options, side by side, as DS `OptionCard` (type option, radio,
 *   horizontal). The user picks one; clicking the picked one again clears it.
 * - "Send to Submittal Manager" (new) is a checkbox card below. It can run together with a report,
 *   so the modal does not have to be opened twice (Matt, 1 Dec weekly). It uses the whole design.
 * - Nothing is picked when the modal opens, so "Generate" stays disabled until the user picks.
 * - "Select Attachments to Include" as in the real app, in a nested block (`colorFillQuaternary`,
 *   `borderRadius` 6, no shadow, UX-023). Always active, as in the real app; the files only go with a report.
 */
export function SubmittalOptionsModal({
  open,
  selectedBraceCount,
  designPartCount,
  skippedBraceCount,
  linkedPackageName,
  attachmentFiles,
  onGenerate,
  onCancel,
}: Props) {
  const { token } = theme.useToken();
  const [reportOption, setReportOption] = useState<ReportOption | null>(null);
  const [sendToSubmittalManager, setSendToSubmittalManager] = useState(false);
  const [fileIds, setFileIds] = useState<string[]>([]);

  const canSend = designPartCount > 0;

  useEffect(() => {
    if (open) {
      setReportOption(null);
      setSendToSubmittalManager(false);
      setFileIds([]);
    }
  }, [open]);

  const reportOn = reportOption !== null;
  const sendOn = canSend && sendToSubmittalManager;
  const okText = reportOn && sendOn ? 'Generate and Send' : sendOn ? 'Send' : 'Generate';
  const pick = (option: ReportOption) => setReportOption((current) => (current === option ? null : option));
  const braces = plural(selectedBraceCount, 'selected brace');

  const sendDescription = canSend ? (
    <Flex vertical gap={token.marginXXS}>
      <span>
        {linkedPackageName ? `Updates “${linkedPackageName}”` : 'Creates a package'} with{' '}
        {plural(designPartCount, 'part')} and quantities. It uses the whole design, not only the selected braces.
      </span>
      {skippedBraceCount > 0 ? (
        <span style={{ color: token.colorWarningText }}>
          {plural(skippedBraceCount, 'brace')} {skippedBraceCount === 1 ? 'has' : 'have'} no parts yet and{' '}
          {skippedBraceCount === 1 ? 'is' : 'are'} left out.
        </span>
      ) : null}
    </Flex>
  ) : (
    <span style={{ color: token.colorTextSecondary }}>
      No brace has parts yet. Finish step 5 for a brace first.
    </span>
  );

  const cardStyle = { height: '100%', alignItems: 'flex-start' } as const;
  /**
   * Icon colours match the same icons elsewhere in the app: PDF red as in the SeisBrace file list and
   * the Submittal PDF preview (`colorError`); submittal package `colorPrimary` and send `colorInfo`
   * as in the BOM Export cards. A disabled card greys its icon.
   */
  const iconColor = (color: string, disabled = false) => ({ color: disabled ? token.colorTextDisabled : color });

  return (
    <Modal
      open={open}
      title="Choose Submittal Option"
      okText={okText}
      okButtonProps={{ disabled: !reportOn && !sendOn }}
      onOk={() =>
        onGenerate({
          report: reportOn,
          includeSubmittal: reportOption === 'report-and-submittal',
          sendToSubmittalManager: sendOn,
          fileIds: reportOn ? fileIds : [],
        })
      }
      onCancel={onCancel}
      width={782}
      destroyOnHidden
    >
      <Flex vertical gap={token.margin}>
        <Row gutter={[token.margin, token.margin]} role="radiogroup" aria-label="Report option">
          <Col span={12}>
            <OptionCard
              type="option"
              layout="horizontal"
              control="radio"
              icon={<FilePdfOutlined style={iconColor(token.colorError)} />}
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
              icon={<SnippetsOutlined style={iconColor(token.colorPrimary)} />}
              title="Generate Report and a Submittal"
              description="The calculations report plus a submittal with the product specifications of the selected parts."
              selected={reportOption === 'report-and-submittal'}
              onClick={() => pick('report-and-submittal')}
              style={cardStyle}
            />
          </Col>
        </Row>

        <OptionCard
          type="option"
          layout="horizontal"
          control="checkbox"
          icon={<SendOutlined style={iconColor(token.colorInfo, !canSend)} />}
          title="Send to Submittal Manager"
          description={sendDescription}
          selected={sendOn}
          disabled={!canSend}
          onClick={() => setSendToSubmittalManager((v) => !v)}
          style={{ alignItems: 'flex-start' }}
        />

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
