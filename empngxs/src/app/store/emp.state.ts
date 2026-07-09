import { AddEmp, DeleteEmp, EditEmp } from './emp.action';
import { Employee } from './emp.model';
import { State, Selector, StateContext, Action } from '@ngxs/store';
export interface EmpModel {
  employee: Employee[];
}

@State<EmpModel>({
  name: 'emp',
  defaults: {
    employee: [
      { id: 1, name: 'Prem' },
      { id: 2, name: 'Meet' },
    ],
  },
})
export class EmpState {
  @Selector()
  static getEmployee(state: EmpModel) {
    return state.employee;
  }
  @Action(DeleteEmp)
  deleteEmployee(ctx: StateContext<EmpModel>, action: DeleteEmp) {
    const state = ctx.getState();
    const updatedEmployee = state.employee.filter((emp) => emp.id !== action.id);
    ctx.patchState({ employee: updatedEmployee });
  }

  @Action(AddEmp)
  addEmployee(ctx: StateContext<EmpModel>, action: AddEmp) {
    const state = ctx.getState();
    ctx.patchState({ employee: [...state.employee, action.emp] });
  }

  @Action(EditEmp)
  editEmployee(ctx: StateContext<EmpModel>, action: EditEmp) {
    const state = ctx.getState();
    const updatedEmployee = state.employee.map((emp) => {
      return emp.id === action.emp.id ? action.emp : emp;
    });
    ctx.patchState({ employee: updatedEmployee });
  }
}
