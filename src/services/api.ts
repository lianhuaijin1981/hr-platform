import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

// API基础配置
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

// 创建axios实例
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth-token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // 未授权，清除token并跳转到登录页
          localStorage.removeItem('auth-token');
          localStorage.removeItem('auth-storage');
          window.location.href = '/login';
          break;
        case 403:
          console.error('没有权限访问该资源');
          break;
        case 404:
          console.error('请求的资源不存在');
          break;
        case 500:
          console.error('服务器错误');
          break;
        default:
          console.error(`请求错误: ${error.response.status}`);
      }
    }
    return Promise.reject(error);
  }
);

// 通用请求方法
export const request = {
  get: <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.get(url, config);
  },
  post: <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.post(url, data, config);
  },
  put: <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.put(url, data, config);
  },
  delete: <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.delete(url, config);
  },
};

// 认证API
export const authApi = {
  login: (username: string, password: string) => {
    return request.post<{ token: string; user: any }>('/auth/login', { username, password });
  },
  logout: () => {
    return request.post('/auth/logout');
  },
  getCurrentUser: () => {
    return request.get<any>('/auth/me');
  },
  refreshToken: () => {
    return request.post<{ token: string }>('/auth/refresh');
  },
};

// 简历API
export const resumeApi = {
  getList: (params?: any) => {
    return request.get<any[]>('/resumes', { params });
  },
  getById: (id: string) => {
    return request.get<any>(`/resumes/${id}`);
  },
  create: (data: any) => {
    return request.post<any>('/resumes', data);
  },
  update: (id: string, data: any) => {
    return request.put<any>(`/resumes/${id}`, data);
  },
  delete: (id: string) => {
    return request.delete<any>(`/resumes/${id}`);
  },
  parseResume: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return request.post<any>('/resumes/parse', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

// 人才API
export const talentApi = {
  getList: (params?: any) => {
    return request.get<any[]>('/talents', { params });
  },
  getById: (id: string) => {
    return request.get<any>(`/talents/${id}`);
  },
  create: (data: any) => {
    return request.post<any>('/talents', data);
  },
  update: (id: string, data: any) => {
    return request.put<any>(`/talents/${id}`, data);
  },
  delete: (id: string) => {
    return request.delete<any>(`/talents/${id}`);
  },
  addTag: (talentId: string, tag: string) => {
    return request.post<any>(`/talents/${talentId}/tags`, { tag });
  },
  removeTag: (talentId: string, tag: string) => {
    return request.delete<any>(`/talents/${talentId}/tags/${tag}`);
  },
  addCommunicationRecord: (talentId: string, record: any) => {
    return request.post<any>(`/talents/${talentId}/communications`, record);
  },
};

// 员工API
export const employeeApi = {
  getList: (params?: any) => {
    return request.get<any[]>('/employees', { params });
  },
  getById: (id: string) => {
    return request.get<any>(`/employees/${id}`);
  },
  create: (data: any) => {
    return request.post<any>('/employees', data);
  },
  update: (id: string, data: any) => {
    return request.put<any>(`/employees/${id}`, data);
  },
  delete: (id: string) => {
    return request.delete<any>(`/employees/${id}`);
  },
};

// 职位API
export const jobApi = {
  getList: (params?: any) => {
    return request.get<any[]>('/jobs', { params });
  },
  getById: (id: string) => {
    return request.get<any>(`/jobs/${id}`);
  },
  create: (data: any) => {
    return request.post<any>('/jobs', data);
  },
  update: (id: string, data: any) => {
    return request.put<any>(`/jobs/${id}`, data);
  },
  delete: (id: string) => {
    return request.delete<any>(`/jobs/${id}`);
  },
  generateJD: (jobData: any) => {
    return request.post<any>('/jobs/generate-jd', jobData);
  },
};

// 面试API
export const interviewApi = {
  getList: (params?: any) => {
    return request.get<any[]>('/interviews', { params });
  },
  getById: (id: string) => {
    return request.get<any>(`/interviews/${id}`);
  },
  create: (data: any) => {
    return request.post<any>('/interviews', data);
  },
  update: (id: string, data: any) => {
    return request.put<any>(`/interviews/${id}`, data);
  },
  delete: (id: string) => {
    return request.delete<any>(`/interviews/${id}`);
  },
  submitFeedback: (id: string, feedback: any) => {
    return request.post<any>(`/interviews/${id}/feedback`, feedback);
  },
  generateQuestions: (jobId: string, talentId: string) => {
    return request.get<any>(`/interviews/generate-questions`, {
      params: { jobId, talentId },
    });
  },
};

// 客户API
export const clientApi = {
  getList: (params?: any) => {
    return request.get<any[]>('/clients', { params });
  },
  getById: (id: string) => {
    return request.get<any>(`/clients/${id}`);
  },
  create: (data: any) => {
    return request.post<any>('/clients', data);
  },
  update: (id: string, data: any) => {
    return request.put<any>(`/clients/${id}`, data);
  },
  delete: (id: string) => {
    return request.delete<any>(`/clients/${id}`);
  },
};

// 数据报表API
export const reportApi = {
  getDashboard: () => {
    return request.get<any>('/reports/dashboard');
  },
  getDepartmentStats: () => {
    return request.get<any[]>('/reports/departments');
  },
  getRecruitmentFunnel: () => {
    return request.get<any[]>('/reports/funnel');
  },
  exportData: (type: string, params?: any) => {
    return request.get<any>(`/reports/export/${type}`, { params });
  },
};

// AI能力API
export const aiApi = {
  matchResume: (jobId: string) => {
    return request.get<any[]>(`/ai/match/${jobId}`);
  },
  generateJD: (jobData: any) => {
    return request.post<any>('/ai/generate-jd', jobData);
  },
  generateInterviewQuestions: (jobId: string, talentId: string) => {
    return request.get<any>('/ai/generate-questions', {
      params: { jobId, talentId },
    });
  },
  assessRisk: (employeeId: string) => {
    return request.get<any>(`/ai/risk-assessment/${employeeId}`);
  },
};

export default apiClient;