import { Component, ViewChild } from '@angular/core';
import { GanttComponent, GanttModule, TaskFieldsModel } from '@syncfusion/ej2-angular-gantt';
import { baselineData } from './data';

@Component({
  imports: [GanttModule],
  standalone: true,
  selector: 'app-root',
  template: `
    <div class="controls">
      <label><input type="checkbox" checked (change)="toggleBaseline('baseline0', $event)"> Baseline 0</label>
      <label><input type="checkbox" checked (change)="toggleBaseline('baseline1', $event)"> Baseline 1</label>
      <label><input type="checkbox" checked (change)="toggleBaseline('baseline2', $event)"> Baseline 2</label>
      <select #clearIndex>
        <option value="baseline0">Baseline 0</option>
        <option value="baseline1">Baseline 1</option>
        <option value="baseline2">Baseline 2</option>
      </select>
      <button (click)="clearBaseline(clearIndex.value)">Clear baseline</button>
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
    baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2'
  };

  public toggleBaseline(name: string, event: Event): void {
    this.gantt.showBaseline(name, (event.target as HTMLInputElement).checked);
  }

  public clearBaseline(name: string): void {
    this.gantt.clearBaseline(name);
  }
}
