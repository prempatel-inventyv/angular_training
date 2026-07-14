import { createReducer, on } from '@ngrx/store';
import { ProductModel } from './product.model';
import { addToCartAction } from './product.action';

const initialValue: ProductModel[] = [];

export const productReducer = createReducer(
  initialValue,
  on(addToCartAction, (state) => ({
    ...state,
  })),
);
