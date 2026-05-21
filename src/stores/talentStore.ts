import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ResumeParsed, TalentProfile, EmployeeProfile, JobPosition, Interview, ClientCompany } from '../types';
import { mockResumes, mockTalentProfiles, mockEmployees, mockJobs, mockInterviews, mockClients } from '../data/mockData';

interface TalentState {
  // 简历数据
  resumes: ResumeParsed[];
  selectedResume: ResumeParsed | null;
  
  // 人才池数据
  talents: TalentProfile[];
  selectedTalent: TalentProfile | null;
  
  // 员工数据
  employees: EmployeeProfile[];
  selectedEmployee: EmployeeProfile | null;
  
  // 职位数据
  jobs: JobPosition[];
  selectedJob: JobPosition | null;
  
  // 面试数据
  interviews: Interview[];
  selectedInterview: Interview | null;
  
  // 客户数据
  clients: ClientCompany[];
  selectedClient: ClientCompany | null;
  
  // 加载状态
  isLoading: boolean;
  error: string | null;
  
  // 简历操作
  setResumes: (resumes: ResumeParsed[]) => void;
  addResume: (resume: ResumeParsed) => void;
  updateResume: (id: string, resume: Partial<ResumeParsed>) => void;
  deleteResume: (id: string) => void;
  setSelectedResume: (resume: ResumeParsed | null) => void;
  
  // 人才操作
  setTalents: (talents: TalentProfile[]) => void;
  addTalent: (talent: TalentProfile) => void;
  updateTalent: (id: string, talent: Partial<TalentProfile>) => void;
  deleteTalent: (id: string) => void;
  setSelectedTalent: (talent: TalentProfile | null) => void;
  
  // 员工操作
  setEmployees: (employees: EmployeeProfile[]) => void;
  addEmployee: (employee: EmployeeProfile) => void;
  updateEmployee: (id: string, employee: Partial<EmployeeProfile>) => void;
  deleteEmployee: (id: string) => void;
  setSelectedEmployee: (employee: EmployeeProfile | null) => void;
  
  // 职位操作
  setJobs: (jobs: JobPosition[]) => void;
  addJob: (job: JobPosition) => void;
  updateJob: (id: string, job: Partial<JobPosition>) => void;
  deleteJob: (id: string) => void;
  setSelectedJob: (job: JobPosition | null) => void;
  
  // 面试操作
  setInterviews: (interviews: Interview[]) => void;
  addInterview: (interview: Interview) => void;
  updateInterview: (id: string, interview: Partial<Interview>) => void;
  deleteInterview: (id: string) => void;
  setSelectedInterview: (interview: Interview | null) => void;
  
  // 客户操作
  setClients: (clients: ClientCompany[]) => void;
  addClient: (client: ClientCompany) => void;
  updateClient: (id: string, client: Partial<ClientCompany>) => void;
  deleteClient: (id: string) => void;
  setSelectedClient: (client: ClientCompany | null) => void;
  
  // 数据初始化
  initializeData: () => void;
}

export const useTalentStore = create<TalentState>()(
  persist(
    (set, get) => ({
      // 初始状态
      resumes: [],
      selectedResume: null,
      talents: [],
      selectedTalent: null,
      employees: [],
      selectedEmployee: null,
      jobs: [],
      selectedJob: null,
      interviews: [],
      selectedInterview: null,
      clients: [],
      selectedClient: null,
      isLoading: false,
      error: null,
      
      // 简历操作
      setResumes: (resumes) => set({ resumes }),
      addResume: (resume) => set((state) => ({ resumes: [...state.resumes, resume] })),
      updateResume: (id, resume) => set((state) => ({
        resumes: state.resumes.map((r) => (r.id === id ? { ...r, ...resume } : r)),
      })),
      deleteResume: (id) => set((state) => ({
        resumes: state.resumes.filter((r) => r.id !== id),
      })),
      setSelectedResume: (resume) => set({ selectedResume: resume }),
      
      // 人才操作
      setTalents: (talents) => set({ talents }),
      addTalent: (talent) => set((state) => ({ talents: [...state.talents, talent] })),
      updateTalent: (id, talent) => set((state) => ({
        talents: state.talents.map((t) => (t.id === id ? { ...t, ...talent } : t)),
      })),
      deleteTalent: (id) => set((state) => ({
        talents: state.talents.filter((t) => t.id !== id),
      })),
      setSelectedTalent: (talent) => set({ selectedTalent: talent }),
      
      // 员工操作
      setEmployees: (employees) => set({ employees }),
      addEmployee: (employee) => set((state) => ({ employees: [...state.employees, employee] })),
      updateEmployee: (id, employee) => set((state) => ({
        employees: state.employees.map((e) => (e.id === id ? { ...e, ...employee } : e)),
      })),
      deleteEmployee: (id) => set((state) => ({
        employees: state.employees.filter((e) => e.id !== id),
      })),
      setSelectedEmployee: (employee) => set({ selectedEmployee: employee }),
      
      // 职位操作
      setJobs: (jobs) => set({ jobs }),
      addJob: (job) => set((state) => ({ jobs: [...state.jobs, job] })),
      updateJob: (id, job) => set((state) => ({
        jobs: state.jobs.map((j) => (j.id === id ? { ...j, ...job } : j)),
      })),
      deleteJob: (id) => set((state) => ({
        jobs: state.jobs.filter((j) => j.id !== id),
      })),
      setSelectedJob: (job) => set({ selectedJob: job }),
      
      // 面试操作
      setInterviews: (interviews) => set({ interviews }),
      addInterview: (interview) => set((state) => ({ interviews: [...state.interviews, interview] })),
      updateInterview: (id, interview) => set((state) => ({
        interviews: state.interviews.map((i) => (i.id === id ? { ...i, ...interview } : i)),
      })),
      deleteInterview: (id) => set((state) => ({
        interviews: state.interviews.filter((i) => i.id !== id),
      })),
      setSelectedInterview: (interview) => set({ selectedInterview: interview }),
      
      // 客户操作
      setClients: (clients) => set({ clients }),
      addClient: (client) => set((state) => ({ clients: [...state.clients, client] })),
      updateClient: (id, client) => set((state) => ({
        clients: state.clients.map((c) => (c.id === id ? { ...c, ...client } : c)),
      })),
      deleteClient: (id) => set((state) => ({
        clients: state.clients.filter((c) => c.id !== id),
      })),
      setSelectedClient: (client) => set({ selectedClient: client }),
      
      // 数据初始化
      initializeData: () => {
        const state = get();
        if (state.resumes.length === 0) {
          set({
            resumes: mockResumes,
            talents: mockTalentProfiles,
            employees: mockEmployees,
            jobs: mockJobs,
            interviews: mockInterviews,
            clients: mockClients,
          });
        }
      },
    }),
    {
      name: 'talent-storage',
    }
  )
);