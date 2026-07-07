import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Employee {
  employee = [
    {
      name: 'Prem',
      id: 1,
    },
    {
      name: 'Poojan',
      id: 2,
    },
  ];

  id = 0;
  name = '';
  total_emp = this.employee.length;
  editIndex = -1;

  getEmp() {
    return this.employee;
  }

  addEmp() {
    this.employee.push({
      id: this.id,
      name: this.name,
    });

    this.total_emp = this.employee.length;
    this.id = 0;
    this.name = '';
  }

  editEmp(i: number) {
    this.editIndex = i;
    this.id = this.employee[i].id;
    this.name = this.employee[i].name;
  }

  update() {
    this.employee[this.editIndex].id = this.id;
    this.employee[this.editIndex].name = this.name;

    this.editIndex = -1;
    this.id = 0;
    this.name = '';
  }

  removeEmp(i: number) {
    this.employee.splice(i, 1);
    this.total_emp = this.employee.length;

    if (this.editIndex === i) {
      this.editIndex = -1;
      this.id = 0;
      this.name = '';
    }

    if (this.editIndex > i) {
      this.editIndex--;
    }
  }
}
