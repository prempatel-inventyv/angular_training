import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CounterModel } from './counter.reducer';

const allState = createFeatureSelector<CounterModel>('counter');

export const counter = createSelector(allState, (state) => state.counter);
