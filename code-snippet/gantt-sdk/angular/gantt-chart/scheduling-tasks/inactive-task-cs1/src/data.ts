/**
 * TreeGrid DataSource
 */
export let GanttData: Object[] = [
  { TaskID: 1, TaskName: 'Project planning', StartDate: new Date('04/02/2025'), Duration: 10, Progress: 40 },
  { TaskID: 2, TaskName: 'Requirements gathering', StartDate: new Date('04/02/2025'), Duration: 3, Progress: 50, ParentId: 1, inActive: false },
  { TaskID: 3, TaskName: 'Stakeholder interviews', StartDate: new Date('04/07/2025'), Duration: 2, Progress: 30, ParentId: 1, inActive: true },
  { TaskID: 4, TaskName: 'Plan approval', StartDate: new Date('04/09/2025'), Duration: 0, Progress: 100, ParentId: 1, inActive: false },
  { TaskID: 5, TaskName: 'Design phase', StartDate: new Date('04/10/2025'), Duration: 10, Progress: 20, inActive: false },
  { TaskID: 6, TaskName: 'UI design', StartDate: new Date('04/10/2025'), Duration: 5, Progress: 50, ParentId: 5, inActive: true },
  { TaskID: 7, TaskName: 'Create wireframes', StartDate: new Date('04/03/2025'), Duration: 2, Progress: 80, ParentId: 6, inActive: false },
  { TaskID: 8, TaskName: 'Review wireframes', StartDate: new Date('04/14/2025'), Duration: 2, Progress: 25, ParentId: 6, inActive: true },
  { TaskID: 9, TaskName: 'Build prototype', StartDate: new Date('04/15/2025'), Duration: 4, Progress: 10, ParentId: 5, inActive: false },
  { TaskID: 10, TaskName: 'Development', StartDate: new Date('04/20/2025'), Duration: 10, Progress: 30, inActive: true },
  { TaskID: 11, TaskName: 'Frontend implementation', StartDate: new Date('04/06/2025'), Duration: 5, Progress: 60, ParentId: 10, inActive: false },
  { TaskID: 12, TaskName: 'Backend implementation', StartDate: new Date('04/20/2025'), Duration: 5, Progress: 35, ParentId: 10, inActive: true },
  { TaskID: 13, TaskName: 'Testing', StartDate: new Date('04/01/2025'), Duration: 5, Progress: 0, inActive: false },
  { TaskID: 14, TaskName: 'Functional testing', StartDate: new Date('04/01/2025'), Duration: 3, Progress: 40, ParentId: 13, inActive: true },
  { TaskID: 15, TaskName: 'Regression testing', StartDate: new Date('04/04/2025'), Duration: 2, Progress: 90, ParentId: 13, inActive: false }
];
