import { useEffect } from 'react';

import { Form, Input, Modal } from '../../ui/antd';

type Props = {
  open: boolean;
  /** Shown under the field, as in the real app's subtitle. Optional (SPEC reuses this modal). */
  projectName?: string;
  /** When provided, the modal edits an existing package; otherwise it creates a new one. */
  initialName?: string;
  onSubmit: (name: string) => void;
  onCancel: () => void;
};

type FormValues = { name: string };

/** Create or edit a submittal package (real app `PackageCreateEditModal`, name field only). */
export function PackageCreateEditModal({ open, projectName, initialName, onSubmit, onCancel }: Props) {
  const [form] = Form.useForm<FormValues>();
  const isEdit = initialName !== undefined;

  useEffect(() => {
    if (open) form.setFieldsValue({ name: initialName ?? '' });
  }, [open, initialName, form]);

  const handleOk = () => {
    form
      .validateFields()
      .then(({ name }) => {
        onSubmit(name.trim());
        form.resetFields();
      })
      .catch(() => undefined);
  };

  return (
    <Modal
      open={open}
      title={isEdit ? 'Edit Submittal Package' : 'Create Submittal Package'}
      okText={isEdit ? 'Save Package' : 'Create Package'}
      onOk={handleOk}
      onCancel={() => {
        form.resetFields();
        onCancel();
      }}
      destroyOnHidden
    >
      <Form form={form} layout="vertical" requiredMark={false} onFinish={handleOk}>
        <Form.Item
          name="name"
          label="Package Name"
          extra={
            projectName
              ? isEdit
                ? `Edit submittal package for '${projectName}'.`
                : `Create a new submittal package for '${projectName}'.`
              : undefined
          }
          rules={[{ required: true, whitespace: true, message: 'Please enter a package name' }]}
        >
          <Input placeholder="e.g. Electrical" autoFocus maxLength={120} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
