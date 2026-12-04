import { FilePdfOutlined, SendOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';

import { hydraBaseStrong, hydraTextStyleToReactCss } from '../../theme/hydraTypography';
import { Checkbox, Flex, Modal, Typography, theme } from '../../ui/antd';
import { OptionCard } from '../../ui/OptionCard';
import type { SeisBraceFile } from '../types';

export type ReportSubmittalChoice = {
  report: boolean;
  includeSubmittal: boolean;
  sendToSubmittalManager: boolean;
  fileIds: string[];
};

type Props = {
  open: boolean;
  designName: string;
  selectedBraceCount: number;
  /** Whole-design numbers for the Submittal Manager action. */
  designPartCount: number;
  includedBraceCount: number;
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
 * Report & Submittal (real app `SubmittalOptionsModal`, extended for SUBMGR-26).
 * - Two actions, each a DS `OptionCard` (type option, checkbox, horizontal). The user can tick both
 *   and run them in one go (Matt, 1 Dec weekly).
 * - "Generate Report" uses the braces selected in the table. Its extras (the real app's "Report and a
 *   Submittal" option and the attachments) sit in a nested block under the card, because they only
 *   change the report. Nested block: `colorFillQuaternary`, `borderRadius` 6, no shadow (UX-023).
 * - "Send to Submittal Manager" always uses the whole design.
 */
export function SubmittalOptionsModal({
  open,
  designName,
  selectedBraceCount,
  designPartCount,
  includedBraceCount,
  skippedBraceCount,
  linkedPackageName,
  attachmentFiles,
  onGenerate,
  onCancel,
}: Props) {
  const { token } = theme.useToken();
  const [report, setReport] = useState(true);
  const [includeSubmittal, setIncludeSubmittal] = useState(false);
  const [sendToSubmittalManager, setSendToSubmittalManager] = useState(false);
  const [fileIds, setFileIds] = useState<string[]>([]);

  const canReport = selectedBraceCount > 0;
  const canSend = designPartCount > 0;

  useEffect(() => {
    if (open) {
      setReport(canReport);
      setIncludeSubmittal(false);
      setSendToSubmittalManager(!canReport && canSend);
      setFileIds([]);
    }
    // Reset only when the modal opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const reportOn = canReport && report;
  const sendOn = canSend && sendToSubmittalManager;
  const okText = reportOn && sendOn ? 'Generate and Send' : sendOn ? 'Send' : 'Generate';

  /** Keeps the reason readable on a disabled card (the card greys its own text). */
  const hint = (text: string) => <span style={{ color: token.colorTextSecondary }}>{text}</span>;

  const reportDescription = canReport
    ? `A PDF with all the calculations for the ${plural(selectedBraceCount, 'selected brace')}.`
    : hint('Select at least one brace in the table to create a report.');

  const sendDescription = canSend ? (
    <Flex vertical gap={token.marginXXS}>
      <span>
        {linkedPackageName
          ? `Updates the package “${linkedPackageName}” with ${plural(designPartCount, 'part')} and their quantities.`
          : `Creates a package with ${plural(designPartCount, 'part')} and their quantities.`}{' '}
        Uses all {plural(includedBraceCount, 'brace')} with parts in this design, not only the selected ones.
      </span>
      {skippedBraceCount > 0 ? (
        <span style={{ color: token.colorWarningText }}>
          {plural(skippedBraceCount, 'brace')} {skippedBraceCount === 1 ? 'has' : 'have'} no parts yet and{' '}
          {skippedBraceCount === 1 ? 'is' : 'are'} left out.
        </span>
      ) : null}
    </Flex>
  ) : (
    hint('No brace in this design has parts yet. Finish step 5 for a brace first.')
  );

  return (
    <Modal
      open={open}
      title="Report & Submittal"
      okText={okText}
      okButtonProps={{ disabled: !reportOn && !sendOn }}
      onOk={() =>
        onGenerate({
          report: reportOn,
          includeSubmittal: reportOn && includeSubmittal,
          sendToSubmittalManager: sendOn,
          fileIds: reportOn ? fileIds : [],
        })
      }
      onCancel={onCancel}
      width={640}
      destroyOnHidden
    >
      <Flex vertical gap={token.margin}>
        <Typography.Text type="secondary">
          Choose what to create for “{designName}”. You can pick both.
        </Typography.Text>

        <Flex vertical gap={token.marginXS}>
          <OptionCard
            type="option"
            layout="horizontal"
            control="checkbox"
            icon={<FilePdfOutlined />}
            title="Generate Report"
            description={reportDescription}
            selected={reportOn}
            disabled={!canReport}
            onClick={() => setReport((v) => !v)}
            style={{ alignItems: 'flex-start' }}
          />

          {reportOn ? (
            <Flex
              vertical
              gap={token.marginSM}
              style={{
                marginInlineStart: token.paddingLG,
                padding: token.padding,
                background: token.colorFillQuaternary,
                borderRadius: token.borderRadius,
              }}
            >
              <Checkbox checked={includeSubmittal} onChange={(e) => setIncludeSubmittal(e.target.checked)}>
                <Flex vertical gap={token.marginXXS}>
                  <Typography.Text style={hydraTextStyleToReactCss(hydraBaseStrong)}>
                    Add a submittal to the report
                  </Typography.Text>
                  <Typography.Text type="secondary">
                    Adds the product specifications of the parts used by the selected braces.
                  </Typography.Text>
                </Flex>
              </Checkbox>

              {attachmentFiles.length > 0 ? (
                <Flex
                  vertical
                  gap={token.marginXS}
                  style={{
                    paddingTop: token.marginSM,
                    borderTop: `${token.lineWidth}px ${token.lineType} ${token.colorBorderSecondary}`,
                  }}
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
          ) : null}
        </Flex>

        <OptionCard
          type="option"
          layout="horizontal"
          control="checkbox"
          icon={<SendOutlined />}
          title="Send to Submittal Manager"
          description={sendDescription}
          selected={sendOn}
          disabled={!canSend}
          onClick={() => setSendToSubmittalManager((v) => !v)}
          style={{ alignItems: 'flex-start' }}
        />
      </Flex>
    </Modal>
  );
}
