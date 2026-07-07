import { Component } from '@angular/core';
import { Employee } from '../../services/employee';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  constructor(public empstr: Employee) {}
}
