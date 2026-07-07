import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-emplyee',
  imports: [CommonModule, FormsModule],
  templateUrl: './emplyee.html',
  styleUrl: './emplyee.css',
})
export class Emplyee {
  a = 12;
  img = 'images/rokad.jpeg';
  isDisabled = true;

  toggleImage = true;

  hidden = false;
  show = true;

  currentValue = 0;

  toggeleButton() {
    this.isDisabled = !this.isDisabled;
  }

  increament() {
    this.currentValue = this.currentValue + 1;
  }

  decrement() {
    this.currentValue -= this.currentValue - 1;
  }

  handleImage() {
    this.hidden = !this.hidden;
    this.show = !this.hidden;
  }

  newName = '';
  newId = 0;

  addEmployee() {
    this.employee.push({
      name: this.newName,
      id: this.newId,
    });

    this.newName = '';
    this.newId = 0;
  }
  removeEmp(id: number) {
    this.employee = this.employee.filter((emp) => emp.id !== id);
  }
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
}
