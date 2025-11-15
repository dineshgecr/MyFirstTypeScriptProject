export interface LoginCredentials {
  username: string;
  password: string;
}

export interface EmployeeData {
  name: string;
  salary: string;
  durationWorked: string;
  grade: string;
  email: string;
}

export const loginCredentials: LoginCredentials = {
  username: 'admin',
  password: 'password',
};

export const employeeTestData: EmployeeData = {
  name: 'Robert Wilson',
  salary: '95000',
  durationWorked: '7',
  grade: '3', // Senior
  email: 'robert.wilson@company.com',
};

export const invalidEmployeeData: EmployeeData = {
  name: 'Test Employee',
  salary: 'invalid',
  durationWorked: 'invalid',
  grade: '1',
  email: 'invalid-email',
};
