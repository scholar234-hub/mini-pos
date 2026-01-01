import { inferRouterInputs, inferRouterOutputs } from '@trpc/server';
import { AppRouter } from '../../../main/router';

export type MaterialVariables = inferRouterInputs<AppRouter>['materials']['create']
export type MaterialRow = inferRouterOutputs<AppRouter>['materials']['list']['materials'][number]
export type MaterialUpdateVariables = inferRouterInputs<AppRouter>['materials']['update']
export type MaterialCreateManyVariables = inferRouterInputs<AppRouter>['materials']['createMany']
export type MaterialCategoryVariables = inferRouterOutputs<AppRouter>['category']['create']
export type CategoryRow = inferRouterOutputs<AppRouter>['category']['list']['categories'][number]
export type CustomerTypeRow = inferRouterOutputs<AppRouter>['customerType']['list'][number]
