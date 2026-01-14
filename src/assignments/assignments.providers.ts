
import { Assignments } from "./assignments.entity";  

export const AssignmentsProviders = [
  {
    provide: 'ASSIGNMENTS_REPOSITORY',
    useValue: Assignments,
  },
];
