import { DeleteEmp } from './emp.action';
import { Employee } from './emp.model';
import { State, Selector, StateContext, Action } from '@ngxs/store';
export interface EmpModel {
  employee: Employee[];
}

@State<EmpModel>({
  name: 'emp',
  defaults: {
    employee: [
      { id: 1, name: 'John' },
      { id: 2, name: 'Meet' },
      { id: 3, name: 'Rahul' },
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
    ctx.setState({ employee: updatedEmployee });
  }
}
