export type IssueStatus = 'todo' | 'in_progress' | 'done';
export type IssuePriority = 'low' | 'medium' | 'high' | 'critical';

export const statuses = ['todo', 'in_progress', 'done'];
export const priorities = ['low', 'medium', 'high', 'critical'];

export interface Issue {
  id: number;
  title: string;
  description?: string;
  status: IssueStatus;
  priority: IssuePriority;
  assignee?: string;
  createdAt: string;
  updatedAt: string;
}
