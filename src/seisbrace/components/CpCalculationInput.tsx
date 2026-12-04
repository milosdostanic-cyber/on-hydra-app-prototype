import type { ReactNode } from 'react';

import {
  HEIGHT_OF_BRACE_OPTIONS,
  IMPORTANCE_CATEGORY_OPTIONS,
  RISK_CATEGORY_OPTIONS,
  SEISMIC_CATEGORY_OPTIONS,
  SITE_CLASS_OPTIONS,
  SITE_WITH_DEFAULT_OPTIONS,
} from '../constants/options';
import { Col, InputNumber, Radio, Row, Select, Space, Typography, theme } from '../../ui/antd';
import type { CpMethod } from '../types';

type CpInputs = Record<string, number | string>;

type Props = {
  method: CpMethod;
  inputs: CpInputs;
  onChange: (next: CpInputs) => void;
};

/**
 * Method-specific Cp inputs, with the field set and labels of the real Seis Brace app
 * (`CpCalculationMethodF/G/I` and friends). The parent recomputes a representative Cp or Vp with
 * `computeCp`; there is no real seismic engine in the prototype.
 */
export function CpCalculationInput({ method, inputs, onChange }: Props) {
  const { token } = theme.useToken();
  const set = (key: string, value: number | string | null) => onChange({ ...inputs, [key]: value ?? '' });

  const label = (text: ReactNode) => (
    <Typography.Text style={{ display: 'block', marginBottom: token.marginXXS }}>{text}</Typography.Text>
  );

  const numberField = (
    key: string,
    text: ReactNode,
    props?: { min?: number; max?: number; step?: number; placeholder?: string },
  ) => (
    <Col xs={24} sm={12} key={key}>
      {label(text)}
      <InputNumber
        value={inputs[key] as number}
        onChange={(v) => set(key, v)}
        style={{ width: '100%' }}
        min={props?.min ?? 0}
        max={props?.max}
        step={props?.step ?? 0.001}
        placeholder={props?.placeholder}
        controls={false}
      />
    </Col>
  );

  const selectField = (key: string, text: ReactNode, options: { value: string; label: string }[]) => (
    <Col xs={24} sm={12} key={key}>
      {label(text)}
      <Select
        value={(inputs[key] as string) || undefined}
        onChange={(v) => set(key, v)}
        options={options}
        style={{ width: '100%' }}
        placeholder="Select"
      />
    </Col>
  );

  const ss = (max: number) => numberField('ss', <>Enter S<sub>s</sub></>, { min: 0.001, max });
  const zAndH = [numberField('z', 'z (ft.)', { step: 1 }), numberField('h', 'h (ft.)', { step: 1 })];

  return (
    <Row gutter={[token.marginMD, token.marginSM]}>
      {(method === 'A' || method === 'B') && ss(4.1)}
      {method === 'C' && numberField('cp', <>Enter C<sub>p</sub></>, { min: 0.001, max: 999 })}

      {(method === 'D' || method === 'E') && [ss(4.5), selectField('site', 'Site', SITE_CLASS_OPTIONS), ...zAndH]}

      {method === 'F' && [
        numberField('ss', <>S<sub>s</sub></>, { min: 0.001, max: 4.5 }),
        selectField('heightOfBrace', 'Height of Brace', HEIGHT_OF_BRACE_OPTIONS),
        selectField('site', 'Site', SITE_WITH_DEFAULT_OPTIONS),
      ]}

      {method === 'G' && [
        numberField('sDs', <>S<sub>DS</sub></>, { max: 4, placeholder: 'Enter your SDS value' }),
        selectField('heightOfBrace', 'Height of Brace', HEIGHT_OF_BRACE_OPTIONS),
      ]}

      {method === 'H' && [
        numberField('sDs', <>S<sub>DS</sub></>, { max: 4, placeholder: 'Enter your SDS value' }),
        selectField('buildingRiskCategory', 'Building Risk Category', RISK_CATEGORY_OPTIONS),
        ...zAndH,
      ]}

      {method === 'I' && [
        numberField('s02', <>S<sub>(0.2)</sub></>, { max: 4 }),
        numberField('hx', 'hx (ft)', { step: 1 }),
        selectField('importanceCategory', 'Importance Category', IMPORTANCE_CATEGORY_OPTIONS),
        numberField('hn', 'hn (ft)', { step: 1 }),
        <Col xs={24} key="seismicCategory">
          {label('Seismic Category (per NBC 2020 Table 4.1.8.5.-B)')}
          <Radio.Group value={inputs.seismicCategory} onChange={(e) => set('seismicCategory', e.target.value)}>
            <Space orientation="vertical" size={token.marginXXS}>
              {SEISMIC_CATEGORY_OPTIONS.map((o) => (
                <Radio key={o.value} value={o.value}>
                  {o.label} <Typography.Text type="secondary">{o.description}</Typography.Text>
                </Radio>
              ))}
            </Space>
          </Radio.Group>
        </Col>,
      ]}
    </Row>
  );
}
