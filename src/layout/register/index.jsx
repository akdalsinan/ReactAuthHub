
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, message, Divider } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

export default function Register() {


  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const onFinish = async (e) => {







    try {

      await register(e);


      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Kayıt işlemi başarısız oldu');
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
            Kayıt Ol
          </Title>
          <Text type="secondary">
            Yeni hesap oluşturun
          </Text>
        </div>

        <Form
          name="register"
          onFinish={onFinish}
          autoComplete="off"
          layout="vertical"
        >
          <Form.Item
            name="ad"
            rules={[
              { required: true, message: 'Kullanıcı adı gereklidir!' },
              {
                pattern: /^[a-zA-Z0-9_]+$/,
                message: 'Kullanıcı adı sadece harf, rakam ve alt çizgi içerebilir!'
              }
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Adınız"
              size="large"
            />
          </Form.Item>


          <Form.Item
            name="soyad"
            rules={[
              { required: true, message: 'Kullanıcı soyadı gereklidir!' },
              {
                pattern: /^[a-zA-Z0-9_]+$/,
                message: 'Kullanıcı soyadı sadece harf, rakam ve alt çizgi içerebilir!'
              }
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Soyadınız"
              size="large"
            />
          </Form.Item>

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

          <Form.Item
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Şifre tekrarı gereklidir!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Şifreler eşleşmiyor!'));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Şifrenizi tekrar girin"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"

              size="large"
              style={{ width: '100%' }}
            >
              Kayıt Ol
            </Button>
          </Form.Item>
        </Form>

        <Divider>
          <Text type="secondary">veya</Text>
        </Divider>

        <Button
          type="link"
          onClick={() => navigate('/login')}
          style={{ width: '100%' }}
        >
          Zaten hesabınız var mı? Giriş yapın
        </Button>
      </Card>
    </div>
  );
}