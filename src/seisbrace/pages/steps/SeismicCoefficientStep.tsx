import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  CANADIAN_CP_METHODS,
  CODE_REQUIREMENT_TO_METHODS,
  CP_METHOD_EXTRAS,
  CP_METHOD_LABELS,
} from '../../constants/options';
import { computeCp } from '../../constants/wizardSteps';
import { useSeisBrace } from '../../context/SeisBraceContext';
import { useSeisBraceWizard } from '../../context/SeisBraceWizardContext';
import { CpCalculationInput } from '../../components/CpCalculationInput';
import { WizardFooter } from '../../components/WizardFooter';
import { PageDescription } from '../../../shell/PageDescription';
import { draftToBraceFields } from '../../utils/draft';
import {
  App,
  Card,
  Col,
  Form,
  Input,
  InputNumber,
  Radio,
  Row,
  Space,
  Typography,
  theme,
} from '../../../ui/antd';
import type { CpMethod } from '../../types';
import { hydraBaseStrong, hydraTextStyleToReactCss } from '../../../theme/hydraTypography';

export function SeismicCoefficientStep() {
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { createBrace, updateBrace } = useSeisBrace();
  const { draft, patchDraft, markStepReached, goToStep } = useSeisBraceWizard();
  const [form] = Form.useForm();

  const methods = CODE_REQUIREMENT_TO_METHODS[draft.codeRequirement] ?? ['F', 'E', 'C', 'I'];
  const usMethods = methods.filter((m) => !CANADIAN_CP_METHODS.includes(m));
  const canadianMethods = methods.filter((m) => CANADIAN_CP_METHODS.includes(m));
  const isCanadian = CANADIAN_CP_METHODS.includes(draft.cpMethod);

  // Methods depend on the design's code. A brace whose method is not offered for that code (seed
  // data, or a changed code) starts on the first method that is.
  useEffect(() => {
    if (!methods.includes(draft.cpMethod)) {
      patchDraft({ cpMethod: methods[0], cpValue: computeCp(methods[0], draft.cpInputs) });
    }
    // Run when the code changes, not on every input.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft.codeRequirement]);

  const methodRadio = (m: CpMethod) => (
    <Radio key={m} value={m}>
      <Space orientation="vertical" size={0}>
        <Typography.Text>{CP_METHOD_LABELS[m]}</Typography.Text>
        {CP_METHOD_EXTRAS[m] ? <Typography.Text type="secondary">{CP_METHOD_EXTRAS[m]}</Typography.Text> : null}
      </Space>
    </Radio>
  );

  const handleMethodChange = (method: CpMethod) => {
    const cpValue = computeCp(method, draft.cpInputs);
    patchDraft({ cpMethod: method, cpValue });
  };

  const handleInputsChange = (next: Record<string, number | string>) => {
    const cpValue = computeCp(draft.cpMethod, next);
    patchDraft({ cpInputs: next, cpValue });
  };

  const persist = (): string | null => {
    if (!draft.seismicDesignId) {
      message.warning('Start from a seismic design first.');
      return null;
    }
    const fields = draftToBraceFields(draft, 'INCOMPLETE');
    if (draft.braceId) {
      updateBrace(draft.braceId, fields);
      return draft.braceId;
    }
    const id = createBrace(draft.seismicDesignId, fields);
    patchDraft({ braceId: id });
    return id;
  };

  const handleNext = () => {
    form.validateFields().then(() => {
      const id = persist();
      if (!id) return;
      markStepReached(3);
      goToStep('brace-type');
    });
  };

  const handleSave = () => {
    form.validateFields().then(() => {
      if (persist()) {
        message.success('Brace saved.');
        navigate('/seisbrace');
      }
    });
  };

  return (
    <Space orientation="vertical" size={token.marginLG} style={{ width: '100%' }}>
      <div>
        <Typography.Title level={4} style={{ margin: 0 }}>
          2. Seismic Coefficient (C<sub>p</sub>) Calculation
        </Typography.Title>
        <PageDescription>
          Name your brace, enter a drawing reference and choose a method below for finding the Seismic
          Coefficient for your project.
        </PageDescription>
      </div>

      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        initialValues={{ name: draft.braceName, drawingRef: draft.drawingRef, quantity: draft.qty }}
        onValuesChange={(changed) => {
          if ('name' in changed) patchDraft({ braceName: changed.name });
          if ('drawingRef' in changed) patchDraft({ drawingRef: changed.drawingRef });
          if ('quantity' in changed) patchDraft({ qty: changed.quantity });
        }}
        style={{ maxWidth: 720 }}
      >
        <Card size="small" title="Brace Information" style={{ marginBottom: token.marginLG }}>
          <Row gutter={token.marginMD}>
            <Col xs={24} sm={12}>
              <Form.Item name="name" label="Brace Name" rules={[{ required: true, message: 'Brace name is required' }]}>
                <Input placeholder="Enter brace name" maxLength={256} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item name="drawingRef" label="Drawing Reference">
                <Input placeholder="Enter drawing reference" maxLength={256} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="quantity"
                label="Quantity"
                extra="for Bill of Materials"
                rules={[{ type: 'number', min: 0, message: 'Quantity cannot be negative' }]}
              >
                <InputNumber controls={false} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        <Card
          size="small"
          title={
            <>
              Seismic Coefficient (C<sub>p</sub>) Calculation
            </>
          }
        >
          <Space orientation="vertical" size={token.margin} style={{ width: '100%' }}>
            <div>
              <Radio.Group
                value={draft.cpMethod}
                onChange={(e) => handleMethodChange(e.target.value as CpMethod)}
              >
                <Space orientation="vertical" size={token.marginSM}>
                  <Typography.Text style={hydraTextStyleToReactCss(hydraBaseStrong)}>US Methods</Typography.Text>
                  {usMethods.map(methodRadio)}
                  {canadianMethods.length > 0 ? <Typography.Text style={hydraTextStyleToReactCss(hydraBaseStrong)}>Canadian Methods</Typography.Text> : null}
                  {canadianMethods.map(methodRadio)}
                </Space>
              </Radio.Group>
            </div>

            <CpCalculationInput method={draft.cpMethod} inputs={draft.cpInputs} onChange={handleInputsChange} />

            <Card
              size="small"
              style={{ background: token.colorFillQuaternary }}
              styles={{ body: { padding: token.paddingSM } }}
            >
              <Space align="baseline" size={token.marginXS}>
                <Typography.Title level={4} style={{ margin: 0 }}>
                  {isCanadian ? (
                    <>
                      V<sub>p</sub>
                    </>
                  ) : (
                    <>
                      C<sub>p</sub>
                    </>
                  )}{' '}
                  = {draft.cpValue || '-'}
                </Typography.Title>
              </Space>
            </Card>
          </Space>
        </Card>
      </Form>

      <WizardFooter
        onBack={() => goToStep('seismic-design')}
        onSave={handleSave}
        onNext={handleNext}
      />
    </Space>
  );
}
