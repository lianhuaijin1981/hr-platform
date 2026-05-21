import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Typography, Alert } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

const { Title, Text } = Typography;

const LoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuthStore();

  // 如果已登录，跳转到工作台
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const onFinish = async (values: { username: string; password: string }) => {
    setLoading(true);
    setError(null);
    
    try {
      const success = await login(values.username, values.password);
      if (success) {
        message.success('登录成功');
        navigate('/dashboard');
      } else {
        setError('用户名或密码错误');
      }
    } catch (err) {
      setError('登录失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  // 测试账号信息
  const testAccounts = [
    { role: '系统管理员', username: 'admin', password: 'admin123' },
    { role: 'HR专员', username: 'hr', password: 'hr123' },
    { role: '面试官', username: 'interviewer', password: 'interviewer123' },
    { role: '猎头顾问', username: 'consultant', password: 'consultant123' },
    { role: '部门经理', username: 'manager', password: 'manager123' },
    { role: '合伙人', username: 'partner', password: 'partner123' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    }}>
      <Card
        style={{
          width: 400,
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <Title level={2}>AI 人才管理平台</Title>
          <Text type="secondary">请登录您的账号</Text>
        </div>

        {error && (
          <Alert
            message={error}
            type="error"
            showIcon
            style={{ marginBottom: 20 }}
          />
        )}

        <Form
          name="login"
          onFinish={onFinish}
          autoComplete="off"
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="用户名"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
            >
              登录
            </Button>
          </Form.Item>
        </Form>

        <div style={{ marginTop: 20 }}>
          <Text type="secondary" style={{ fontSize: 12 }}>测试账号：</Text>
          <div style={{ marginTop: 10 }}>
            {testAccounts.map((account) => (
              <div
                key={account.username}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '4px 0',
                  fontSize: 12,
                  cursor: 'pointer',
                }}
                onClick={() => {
                  // 自动填充表单
                  const form = document.querySelector('form');
                  if (form) {
                    const inputs = form.querySelectorAll('input');
                    if (inputs[0]) (inputs[0] as HTMLInputElement).value = account.username;
                    if (inputs[1]) (inputs[1] as HTMLInputElement).value = account.password;
                  }
                }}
              >
                <Text>{account.role}</Text>
                <Text type="secondary">{account.username} / {account.password}</Text>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;