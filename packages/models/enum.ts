import { z } from 'zod'

export const MaterialUnitEnum = z.enum(['kg' , 'piece' , 'm' , 'liter' , 'viss'])
export const LocationTypeEnum = z.enum(['store' , 'factory' , 'warehouse'])
export const UserRoleEnum     = z.enum(['admin' , 'manager' , 'cashier'])
export const PurchaseStatusEnum = z.enum(['draft' , 'confirmed' , 'paid'])
export const ShipmentStatusEnum = z.enum(["draft" , 'packed' , 'shipped' ,'received'])