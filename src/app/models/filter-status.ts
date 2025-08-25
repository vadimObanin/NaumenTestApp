export const FILTER_STATUS = ['all', 'active', 'inactive'] as const;

export type FilterStatus = typeof FILTER_STATUS[number];
