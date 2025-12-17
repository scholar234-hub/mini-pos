import { inferRouterInputs, inferRouterOutputs } from '@trpc/server';
import { AppRouter } from '../../../main/router';


export type MaterialVariables = inferRouterInputs<AppRouter>['materials']['create']
export type MaterialCategoryVariables = inferRouterOutputs<AppRouter>['category']['create']

