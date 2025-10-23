// User types
export interface User {
  _id: string;
  email: string;
  name?: string;
}

// Auth types
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
  name?: string;
}

export interface AuthResponse {
  token: string;
  user?: User;
}

// Todo types
export interface Todo {
  _id: string;
  title: string;
  descr: string;
  isCompleted?: boolean; 
  createdAt: string;
  owner?: string;
}

export interface CreateTodoRequest {
  title: string;
  descr: string;
  isCompleted?: boolean;
}

export interface UpdateTodoRequest {
  title?: string;
  descr?: string;
  isCompleted?: boolean;
}

// Form validation types
export interface FormValues {
  email: string;
  password: string;
  username?: string;
  name?: string;
  title?: string;
  descr?: string;
}

export interface FormErrors {
  email?: string;
  password?: string;
  username?: string;
  name?: string;
  title?: string;
  descr?: string;
}

export interface FormValidation {
  email: boolean;
  password: boolean;
  username?: boolean;
  name?: boolean;
  title?: boolean;
  descr?: boolean;
}

// Component prop types
export interface LoginProps {
  name: string;
  onLogin: (email: string, password: string) => void;
  setIsError: (error: boolean) => void;
}

export interface RegisterProps {
  name: string;
  onRegistration: (username: string, email: string, password: string) => void;
  setIsError: (error: boolean) => void;
}

export interface InputProps {
  selectname?: string;
  name: keyof FormValues;
  type: string;
  title: string;
  minLength?: number;
  maxLength?: number; 
  value: string;
  isInputValid: boolean;
  error: string;
  onChange: (evt: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  isEdit?: boolean;
  pattern?: string;
}
// API response types
export interface ApiError {
  statusCode: number;
  error: string;
  message: string;
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: ApiError;
}

// Context types
export interface CurrentUserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
}

export interface ErrorContextType {
  isError: boolean;
  setIsError: (error: boolean) => void;
}

export interface SendContextType {
  isSend: boolean;
  setIsSend: (send: boolean) => void;
}

// Task component types
export interface TaskProps {
  task: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  
}

export interface TaskListProps {
  tasks: Todo[];
  onToggle?: (id: string) => void;
  onDelete?: (id: string) => void;
  onAddTodo?: (data: { title: string; descr: string }, reset: () => void) => Promise<void>;
}