import { Component } from '@angular/core';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { EmpState } from '../../store/emp.state';
import { Employee } from '../../store/emp.model';
import { CommonModule } from '@angular/common';
import { AddEmp, DeleteEmp, EditEmp } from '../../store/emp.action';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-emplist',
  imports: [CommonModule, FormsModule],
  templateUrl: './emplist.html',
  styleUrl: './emplist.css',
})
export class Emplist {
  emp: Observable<Employee[]>;
  constructor(public store: Store) {
    this.emp = store.select(EmpState.getEmployee);
  }
  deleteEmployee(id: number) {
    this.store.dispatch(new DeleteEmp(id));
  }
  name = '';
  id = 0;

  editName = '';
  editId = 0;
  editIndex = -1;

  addEmp() {
    let employee: Employee = {
      name: this.name,
      id: this.id,
    };
    this.store.dispatch(new AddEmp(employee));
    this.name = '';
    this.id = 0;
  }

  editEmp(i: number) {
    this.editIndex = i;
    const employees = this.store.selectSnapshot(EmpState.getEmployee);
    this.editName = employees[i].name;
    this.editId = employees[i].id;
  }

  saveEmp() {
    let employee: Employee = {
      name: this.editName,
      id: this.editId,
    };
    this.store.dispatch(new EditEmp(employee));
    this.editIndex = -1;
  }
}
