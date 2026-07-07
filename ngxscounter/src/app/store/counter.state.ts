import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Increment } from './counter.action';

export interface CounterModel {
  counter: number;
}

@State<CounterModel>({
  name: 'counter',
  defaults: {
    counter: 0,
  },
})
export class CounterState {
  @Selector()
  static getCount(state: CounterModel) {
    return state.counter;
  }
  @Action(Increment)
  increment(ctx: StateContext<CounterModel>) {
    const state = ctx.getState();
    ctx.setState({
      counter: state.counter + 1,
    });
  }
}
