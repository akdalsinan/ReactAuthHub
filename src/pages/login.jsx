import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, message, Divider, Row, Col } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';


const { Title, Text } = Typography;


export default function Login() {

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const onFinish = async (e) => {
    setLoading(true);
    try {
      await login(e);
    } catch (err) {
      setError(err.message || 'Giriş başarısız');
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',  // Yatay ortalama
      alignItems: 'center',      // Dikey ortalama
      minHeight: '100vh',        // Tüm ekran yüksekliği
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' // İsteğe bağlı arka plan
    }}>

      <Card
        style={{
          width: 400,
          borderRadius: 12,
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          padding: 24
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
            Giriş Yap
          </Title>
          <Text type="secondary">
            Hesabınıza giriş yapın
          </Text>
        </div>

        <Form
          name="login"
          onFinish={onFinish}
          autoComplete="off"
          layout="vertical"
        >
          <Form.Item
            name="gmail"
            rules={[
              { required: true, message: 'Email adresi gereklidir!' },
              { type: 'email', message: 'Geçerli bir email adresi giriniz!' }
            ]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="Email adresiniz"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: 'Şifre gereklidir!' },
              { min: 6, message: 'Şifre en az 6 karakter olmalıdır!' }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Şifreniz"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              size="large"
              style={{ width: '100%' }}
            >
              Giriş Yap
            </Button>
          </Form.Item>
        </Form>

        <Divider>
          <Text type="secondary">veya</Text>
        </Divider>

        <Button
          type="link"
          onClick={() => navigate('/register')}
          style={{ width: '100%' }}
        >
          Hesabınız yok mu? Kayıt olun
        </Button>
      </Card>
    </div>









  );
}