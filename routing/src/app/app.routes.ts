import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { AddEmployee } from './components/add-employee/add-employee';
import { EmployeeList } from './components/employee-list/employee-list';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,
  },
  {
    path: 'addemp',
    component: AddEmployee,
  },
  {
    path: 'emplist',
    component: EmployeeList,
  },
];
