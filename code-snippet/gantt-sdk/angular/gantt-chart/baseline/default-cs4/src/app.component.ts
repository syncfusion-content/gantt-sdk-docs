import { Component, ViewChild } from '@angular/core';
import { GanttComponent, GanttModule, TaskFieldsModel } from '@syncfusion/ej2-angular-gantt';
import { baselineData } from './data';

@Component({
  imports: [GanttModule],
  standalone: true,
  selector: 'app-root',
  template: `
    <div class="controls">
      <button (click)="setBaseline(0)">Set baseline 0</button>
      <button (click)="setBaseline(1)">Set baseline 1</button>
      <button (click)="setBaseline(2)">Set baseline 2</button>
      <button (click)="setBaseline(3)">Set baseline 3</button>
      <button (click)="setBaseline(4)">Set baseline 4</button>
      <button (click)="setBaseline(5)">Set baseline 5</button>
    </div>
    <ejs-gantt #gantt [dataSource]="data" [taskFields]="taskFields" [renderBaseline]="true"
      height="450px"></ejs-gantt>
  `
})
export class AppComponent {
  @ViewChild('gantt') public gantt!: GanttComponent;
  public data = baselineData;
  public taskFields: TaskFieldsModel = {
    id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', progress: 'Progress', parentID: 'ParentID',
    baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
    baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
    baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2',
    baselineStartDate3: 'BaselineStartDate3', baselineEndDate3: 'BaselineEndDate3', baselineDuration3: 'BaselineDuration3',
    baselineStartDate4: 'BaselineStartDate4', baselineEndDate4: 'BaselineEndDate4', baselineDuration4: 'BaselineDuration4',
    baselineStartDate5: 'BaselineStartDate5', baselineEndDate5: 'BaselineEndDate5', baselineDuration5: 'BaselineDuration5'
  };

  public setBaseline(index: number): void {
    this.gantt.setBaseline(index);
  }
}
