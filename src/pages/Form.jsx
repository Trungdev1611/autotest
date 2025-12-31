import { useState } from 'react';
import { Form, Input, Select, DatePicker, Button, Card, message, Space } from 'antd';
import { useNavigate } from 'react-router-dom';

const { Option } = Select;
const { TextArea } = Input;

const FormPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      message.success('Gửi form thành công!');
      console.log('Form values:', values);
      form.resetFields();
    }, 1000);
  };

  return (
    <div style={{ padding: '24px', maxWidth: 800, margin: '0 auto' }}>
      <Card 
        title={<h2>Trang Form - Đăng ký thông tin</h2>}
        data-testid="form-page"
      >
        <Form
          form={form}
          name="register"
          onFinish={onFinish}
          layout="vertical"
          autoComplete="off"
        >
          <Form.Item
            label="Họ và tên"
            name="fullName"
            rules={[{ required: true, message: 'Vui lòng nhập họ và tên!' }]}
          >
            <Input 
              placeholder="Nhập họ và tên"
              data-testid="fullname-input"
            />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Vui lòng nhập email!' },
              { type: 'email', message: 'Email không hợp lệ!' }
            ]}
          >
            <Input 
              placeholder="Nhập email"
              data-testid="email-input"
            />
          </Form.Item>

          <Form.Item
            label="Số điện thoại"
            name="phone"
            rules={[
              { required: true, message: 'Vui lòng nhập số điện thoại!' },
              { pattern: /^[0-9]{10,11}$/, message: 'Số điện thoại không hợp lệ!' }
            ]}
          >
            <Input 
              placeholder="Nhập số điện thoại"
              data-testid="phone-input"
            />
          </Form.Item>

          <Form.Item
            label="Giới tính"
            name="gender"
            rules={[{ required: true, message: 'Vui lòng chọn giới tính!' }]}
          >
            <Select 
              placeholder="Chọn giới tính"
              data-testid="gender-select"
            >
              <Option value="male">Nam</Option>
              <Option value="female">Nữ</Option>
              <Option value="other">Khác</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Ngày sinh"
            name="birthday"
            rules={[{ required: true, message: 'Vui lòng chọn ngày sinh!' }]}
          >
            <DatePicker 
              style={{ width: '100%' }}
              placeholder="Chọn ngày sinh"
              data-testid="birthday-picker"
            />
          </Form.Item>

          <Form.Item
            label="Ghi chú"
            name="notes"
          >
            <TextArea 
              rows={4}
              placeholder="Nhập ghi chú (tùy chọn)"
              data-testid="notes-textarea"
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={loading}
                data-testid="submit-button"
              >
                Gửi Form
              </Button>
              <Button 
                onClick={() => form.resetFields()}
                data-testid="reset-button"
              >
                Làm mới
              </Button>
              <Button 
                onClick={() => navigate('/dashboard')}
                data-testid="back-button"
              >
                Quay lại
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default FormPage;

