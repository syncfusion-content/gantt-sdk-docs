import { Component } from '@angular/core';
import { GanttModule, TaskFieldsModel } from '@syncfusion/ej2-angular-gantt';
import { baselineData } from './data';

@Component({
  imports: [GanttModule],
  standalone: true,
  selector: 'app-root',
  template: `
    <ejs-gantt [dataSource]="data" [taskFields]="taskFields" [renderBaseline]="true"
      [projectStartDate]="projectStartDate" [projectEndDate]="projectEndDate" height="450px">
    </ejs-gantt>
  `
})
export class AppComponent {
  public data = baselineData;
  public projectStartDate = new Date('2026-03-15');
  public projectEndDate = new Date('2026-04-05');
  public taskFields: TaskFieldsModel = {
    id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration',
    progress: 'Progress', parentID: 'ParentID',
    baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
    baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
    baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2'
  };
}
