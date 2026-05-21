import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserRole, RolePermissions } from '../types';

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  permissions: RolePermissions | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (resource: string, action: string) => boolean;
}

// 模拟用户数据
const MOCK_USERS: Record<string, { user: User; password: string }> = {
  admin: {
    password: 'admin123',
    user: {
      id: '1',
      username: 'admin',
      name: '系统管理员',
      email: 'admin@company.com',
      role: 'admin',
      department: 'IT部',
    },
  },
  hr: {
    password: 'hr123',
    user: {
      id: '2',
      username: 'hr',
      name: 'HR专员',
      email: 'hr@company.com',
      role: 'hr',
      department: '人力资源部',
    },
  },
  interviewer: {
    password: 'interviewer123',
    user: {
      id: '3',
      username: 'interviewer',
      name: '面试官',
      email: 'interviewer@company.com',
      role: 'interviewer',
      department: '技术部',
    },
  },
  consultant: {
    password: 'consultant123',
    user: {
      id: '4',
      username: 'consultant',
      name: '猎头顾问',
      email: 'consultant@company.com',
      role: 'consultant',
      department: '猎头部',
    },
  },
  manager: {
    password: 'manager123',
    user: {
      id: '5',
      username: 'manager',
      name: '部门经理',
      email: 'manager@company.com',
      role: 'manager',
      department: '市场部',
    },
  },
  partner: {
    password: 'partner123',
    user: {
      id: '6',
      username: 'partner',
      name: '合伙人',
      email: 'partner@company.com',
      role: 'partner',
      department: '管理层',
    },
  },
};

// 角色权限配置
const ROLE_PERMISSIONS: Record<UserRole, RolePermissions> = {
  admin: {
    role: 'admin',
    permissions: [{ resource: '*', actions: ['view', 'create', 'edit', 'delete', 'export'] }],
    dataScope: 'all',
    canViewDeepInfo: true,
    canExportData: true,
    canManageUsers: true,
  },
  hr: {
    role: 'hr',
    permissions: [
      { resource: 'resumes', actions: ['view', 'create', 'edit', 'export'] },
      { resource: 'talent-pool', actions: ['view', 'create', 'edit'] },
      { resource: 'interviews', actions: ['view', 'create', 'edit'] },
      { resource: 'employees', actions: ['view', 'edit'] },
    ],
    dataScope: 'department',
    canViewDeepInfo: false,
    canExportData: true,
    canManageUsers: false,
  },
  interviewer: {
    role: 'interviewer',
    permissions: [
      { resource: 'interviews', actions: ['view', 'edit'] },
      { resource: 'resumes', actions: ['view'] },
    ],
    dataScope: 'assigned',
    canViewDeepInfo: false,
    canExportData: false,
    canManageUsers: false,
  },
  consultant: {
    role: 'consultant',
    permissions: [
      { resource: 'talent-pool', actions: ['view', 'create', 'edit'] },
      { resource: 'resumes', actions: ['view', 'create', 'edit'] },
      { resource: 'interviews', actions: ['view', 'create', 'edit'] },
      { resource: 'clients', actions: ['view', 'edit'] },
      { resource: 'search', actions: ['view', 'create', 'edit'] },
    ],
    dataScope: 'self',
    canViewDeepInfo: true,
    canExportData: true,
    canManageUsers: false,
  },
  manager: {
    role: 'manager',
    permissions: [
      { resource: 'employees', actions: ['view', 'edit'] },
      { resource: 'reports', actions: ['view', 'export'] },
      { resource: 'jobs', actions: ['view', 'create', 'edit'] },
      { resource: 'interviews', actions: ['view'] },
    ],
    dataScope: 'department',
    canViewDeepInfo: false,
    canExportData: true,
    canManageUsers: false,
  },
  partner: {
    role: 'partner',
    permissions: [{ resource: '*', actions: ['view', 'create', 'edit', 'export'] }],
    dataScope: 'all',
    canViewDeepInfo: true,
    canExportData: true,
    canManageUsers: true,
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      permissions: null,

      login: async (username: string, password: string): Promise<boolean> => {
        // 模拟API调用延迟
        await new Promise((resolve) => setTimeout(resolve, 500));
        
        const mockUser = MOCK_USERS[username];
        if (mockUser && mockUser.password === password) {
          set({
            user: mockUser.user,
            isAuthenticated: true,
            permissions: ROLE_PERMISSIONS[mockUser.user.role],
          });
          return true;
        }
        return false;
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          permissions: null,
        });
      },

      hasPermission: (resource: string, action: string): boolean => {
        const { permissions } = get();
        if (!permissions) return false;
        
        // 管理员和合伙人拥有所有权限
        if (permissions.role === 'admin' || permissions.role === 'partner') return true;
        
        // 检查通配符权限
        const wildcardPermission = permissions.permissions.find((p) => p.resource === '*');
        if (wildcardPermission && wildcardPermission.actions.includes(action as any)) return true;
        
        // 检查具体资源权限
        const resourcePermission = permissions.permissions.find((p) => p.resource === resource);
        if (resourcePermission && resourcePermission.actions.includes(action as any)) return true;
        
        return false;
      },
    }),
    {
      name: 'auth-storage', // localStorage key
    }
  )
);