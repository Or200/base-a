
import { Shifts } from "./shifts.entity"; 

export const ShiftsProviders = [
  {
    provide: 'SHIFTS_REPOSITORY',
    useValue: Shifts,
  },
];
