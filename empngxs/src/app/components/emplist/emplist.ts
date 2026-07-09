import { Component } from '@angular/core';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { EmpState } from '../../store/emp.state';
import { Employee } from '../../store/emp.model';
import { CommonModule } from '@angular/common';
import { DeleteEmp } from '../../store/emp.action';

@Component({
  selector: 'app-emplist',
  imports: [CommonModule],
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
}
