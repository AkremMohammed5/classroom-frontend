export const DEPARTMENTS = [
    'Computer Science',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'History',
];

export const DEPARTMENTS_OPTIONS = DEPARTMENTS.map(dept => ({ label: dept, value: dept.toLowerCase().replace(/\s+/g, '-') }));