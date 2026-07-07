import { Component } from '@angular/core';
import { Employee } from '../../services/employee';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-employee',
  imports: [FormsModule],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css',
})
export class AddEmployee {
  constructor(public empser: Employee) {}
}
