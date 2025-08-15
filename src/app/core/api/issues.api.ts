import { http, API_BASE } from './http';
import { Issue } from '../models/issue.model';

export const IssuesApi = {
  list: (q?: { 
    q?: string; 
    status?: string; 
    _page?: number; 
    _limit?: number; 
    _sort?: string; 
    _order?: 'asc'|'desc' 
  }) => {
    const params = new URLSearchParams();
    
    // Only add non-empty string parameters
    if (q?.q && q.q.trim() !== '') {
      params.set('q', q.q.trim());
    }
    
    if (q?.status && q.status.trim() !== '' && q.status !== 'all') {
      params.set('status', q.status);
    }
    
    // Handle pagination - ensure positive numbers
    if (q?._page && q._page > 0) {
      params.set('_page', String(q._page));
    }
    
    if (q?._limit && q._limit > 0) {
      params.set('_limit', String(q._limit));
    }
    
    // Handle sorting
    if (q?._sort && q._sort.trim() !== '') {
      params.set('_sort', q._sort);
      
      // Only add order if sort is specified
      if (q?._order && (q._order === 'asc' || q._order === 'desc')) {
        params.set('_order', q._order);
      }
    }
    
    const queryString = params.toString();
    const url = queryString ? `${API_BASE}/issues?${queryString}` : `${API_BASE}/issues`;
    
    console.log('API Request URL:', url); // Debug logging
    
    return http<Issue[]>(url);
  },

  // Alternative list method for different mock API formats
  listWithManualFiltering: async (q?: { 
    q?: string; 
    status?: string; 
    _page?: number; 
    _limit?: number; 
    _sort?: string; 
    _order?: 'asc'|'desc' 
  }) => {
    // Get all issues first
    const allIssues = await http<Issue[]>(`${API_BASE}/issues`);
    
    let filteredIssues = [...allIssues];
    
    // Apply text search filter
    if (q?.q && q.q.trim() !== '') {
      const searchTerm = q.q.toLowerCase().trim();
      filteredIssues = filteredIssues.filter(issue => 
        issue.title.toLowerCase().includes(searchTerm) ||
        issue.description.toLowerCase().includes(searchTerm) ||
        (issue.assignee && issue.assignee.toLowerCase().includes(searchTerm))
      );
    }
    
    // Apply status filter
    if (q?.status && q.status.trim() !== '' && q.status !== 'all') {
      filteredIssues = filteredIssues.filter(issue => issue.status === q.status);
    }
    
    // Apply sorting
    if (q?._sort) {
      filteredIssues.sort((a, b) => {
        const aVal = a[q._sort as keyof Issue];
        const bVal = b[q._sort as keyof Issue];
        
        let comparison = 0;
        if (aVal < bVal) comparison = -1;
        if (aVal > bVal) comparison = 1;
        
        return q._order === 'desc' ? -comparison : comparison;
      });
    }
    
    // Apply pagination
    const page = q?._page || 1;
    const limit = q?._limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedIssues = filteredIssues.slice(startIndex, endIndex);
    
    // Return with pagination metadata (if your API supports it)
    return {
      data: paginatedIssues,
      total: filteredIssues.length,
      page: page,
      limit: limit,
      totalPages: Math.ceil(filteredIssues.length / limit)
    };
  },

  get: (id: number) => http<Issue>(`${API_BASE}/issues/${id}`),

  create: async (body: Partial<Issue>) => {
    // Validation - throw errors instead of returning them
    if (!body.title || body.title.trim() === '') {
      throw new Error('Title is required and cannot be empty');
    }
    if (!body.description || body.description.trim() === '') {
      throw new Error('Description is required and cannot be empty');
    }
    if (body.title.length > 200) {
      throw new Error('Title must be 200 characters or less');
    }

    const validStatuses = ['open', 'in-progress', 'closed'];
    if (body.status !== undefined && (!validStatuses.includes(body.status) || body.status === '')) {
      throw new Error('Status must be: open, in-progress, or closed');
    }

    const validPriorities = ['low', 'medium', 'high', 'urgent'];
    if (body.priority !== undefined && (!validPriorities.includes(body.priority) || body.priority === '')) {
      throw new Error('Priority must be: low, medium, high, or urgent');
    }

    if (body.assignee !== undefined && body.assignee.trim() === '') {
      throw new Error('Assignee cannot be empty if provided');
    }

    // Add timestamps and default values
    const now = new Date().toISOString();
    const payload = { 
      status: 'open',
      priority: 'medium',
      ...body, 
      createdAt: now, 
      updatedAt: now 
    };

    return http<Issue>(`${API_BASE}/issues`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
  },

  update: async (id: number, body: Partial<Issue>) => {
    // Validation for update
    if (body.title !== undefined && (!body.title || body.title.trim() === '')) {
      throw new Error('Title cannot be empty');
    }
    if (body.description !== undefined && (!body.description || body.description.trim() === '')) {
      throw new Error('Description cannot be empty');
    }
    if (body.title && body.title.length > 200) {
      throw new Error('Title must be 200 characters or less');
    }

    const validStatuses = ['open', 'in-progress', 'closed'];
    if (body.status !== undefined && (!validStatuses.includes(body.status) || body.status === '')) {
      throw new Error('Status must be: open, in-progress, or closed');
    }

    const validPriorities = ['low', 'medium', 'high', 'urgent'];
    if (body.priority !== undefined && (!validPriorities.includes(body.priority) || body.priority === '')) {
      throw new Error('Priority must be: low, medium, high, or urgent');
    }

    if (body.assignee !== undefined && body.assignee.trim() === '') {
      throw new Error('Assignee cannot be empty if provided');
    }

    return http<Issue>(`${API_BASE}/issues/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ...body, updatedAt: new Date().toISOString() })
    });
  },

  delete: (id: number) => http(`${API_BASE}/issues/${id}`, { method: 'DELETE' })
};