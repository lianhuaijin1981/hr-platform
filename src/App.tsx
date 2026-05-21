import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ConfigProvider, Layout, Menu, theme, Avatar, Dropdown, Typography } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import {
  DashboardOutlined,
  TeamOutlined,
  FileTextOutlined,
  CalendarOutlined,
  BarChartOutlined,
  SettingOutlined,
  SolutionOutlined,
  ContactsOutlined,
  SearchOutlined,
  BankOutlined,
  LogoutOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { EditionProvider } from './contexts/EditionContext';
import { useAuthStore } from './stores/authStore';
import { useTalentStore } from './stores/talentStore';
import DashboardPage from './pages/Dashboard';
import TalentPoolPage from './pages/TalentPool';
import ResumePage from './pages/Resume';
import JobPage from './pages/Job';
import InterviewPage from './pages/Interview';
import EmployeePage from './pages/Employee';
import ReportPage from './pages/Report';
import SearchPage from './pages/Search';
import ClientPage from './pages/Client';
import SettingsPage from './pages/Settings';
import LoginPage from './pages/Login';

const { Sider, Content, Header } = Layout;
const { Text } = Typography;

// 路由守卫组件
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

// 主布局组件
const MainLayout: React.FC = () => {
  const { token: { colorBgContainer } } = theme.useToken();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuthStore();
  const { initializeData } = useTalentStore();

  // 初始化数据
  useEffect(() => {
    if (isAuthenticated) {
      initializeData();
    }
  }, [isAuthenticated, initializeData]);

  const menuItems = [
    { key: '/dashboard', icon: <DashboardOutlined />, label: '工作台' },
    { key: '/talent-pool', icon: <TeamOutlined />, label: '人才库' },
    { key: '/resumes', icon: <FileTextOutlined />, label: '简历管理' },
    { key: '/jobs', icon: <SolutionOutlined />, label: '职位管理' },
    { key: '/interviews', icon: <CalendarOutlined />, label: '面试管理' },
    { key: '/employees', icon: <ContactsOutlined />, label: '员工档案' },
    { key: '/reports', icon: <BarChartOutlined />, label: '数据报表' },
    { key: '/search', icon: <SearchOutlined />, label: '人才寻访' },
    { key: '/clients', icon: <BankOutlined />, label: '客户管理' },
    { key: '/settings', icon: <SettingOutlined />, label: '系统设置' },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userMenuItems = [
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: handleLogout,
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider theme="dark" collapsible defaultCollapsed={false}>
        <div style={{ padding: '16px', textAlign: 'center' }}>
          <h2 style={{ color: 'white', margin: 0 }}>AI 人才管理平台</h2>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: '0 16px', background: colorBgContainer, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <Avatar icon={<UserOutlined />} style={{ marginRight: 8 }} />
              <Text>{user?.name}</Text>
            </div>
          </Dropdown>
        </Header>
        <Content style={{ margin: '16px' }}>
          <div style={{ padding: 24, minHeight: 360, background: colorBgContainer, borderRadius: 8 }}>
            <Routes>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/talent-pool" element={<TalentPoolPage />} />
              <Route path="/resumes" element={<ResumePage />} />
              <Route path="/jobs" element={<JobPage />} />
              <Route path="/interviews" element={<InterviewPage />} />
              <Route path="/employees" element={<EmployeePage />} />
              <Route path="/reports" element={<ReportPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/clients" element={<ClientPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <ConfigProvider locale={zhCN}>
      <EditionProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <MainLayout />
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </EditionProvider>
    </ConfigProvider>
  );
};

export default App;
