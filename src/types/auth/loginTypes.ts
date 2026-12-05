export interface LoginActionResult {
  success: boolean;
  error?: string;
}

export interface LogoutActionResult {
  success: boolean;
}

export interface UseLoginReturn {
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  error: string;
  loading: boolean;
}
