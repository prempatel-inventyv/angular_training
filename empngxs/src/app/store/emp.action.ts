import { Employee } from './emp.model';

export class DeleteEmp {
  static readonly type = '[Emp] Delete';
  constructor(public id: number) {}
}

export class AddEmp {
  static readonly type = '[Emp] Add';
  constructor(public emp: Employee) {}
}

export class EditEmp {
  static readonly type = '[Emp] Edit';
  constructor(public emp: Employee) {}
}
