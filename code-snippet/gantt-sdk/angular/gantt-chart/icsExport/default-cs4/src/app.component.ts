import { Component, ViewChild } from '@angular/core';
import { GanttComponent, GanttModule, ToolbarService, IcsExportService } from '@syncfusion/ej2-angular-gantt';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { SwitchModule, ChangeEventArgs } from '@syncfusion/ej2-angular-buttons';
import { GanttData } from './data';

@Component({
  imports: [GanttModule, SwitchModule],
  providers: [ToolbarService, IcsExportService],
  standalone: true,
  selector: 'app-root',
  template: `
    <div style="margin-bottom: 20px; padding-left: 20px;">
      <label for="switch" style="margin-right: 10px; font-weight: bold;">Include unscheduled tasks</label>
      <ejs-switch id="switch" [checked]="true" (change)="onSwitchChange($event)"></ejs-switch>
    </div>
    <ejs-gantt #gantt id="Gantt" [dataSource]="data" [taskFields]="taskFields" [projectStartDate]="projectStartDate"
      [projectEndDate]="projectEndDate" height="450px" [allowIcsExport]="true" [toolbar]="toolbar"
      (toolbarClick)="toolbarClick($event)"></ejs-gantt>
  `
})
export class AppComponent {
  @ViewChild('gantt', { static: true }) public gantt!: GanttComponent;
  public data: object[] = GanttData;
  public projectStartDate = new Date('2026-04-05');
  public projectEndDate = new Date('2026-04-30');
  public toolbar = ['IcsExport'];
  public includeUnscheduledTasks: boolean = true;
  public taskFields = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    parentID: 'ParentID'
  };

  public onSwitchChange(args: ChangeEventArgs): void {
    this.includeUnscheduledTasks = args.checked as boolean;
  }

  public toolbarClick(args: ClickEventArgs): void {
    if (args.item.id === 'Gantt_icsexport') {
      this.gantt.icsExport({
        fileName: 'project-schedule.ics',
        includeUnscheduledTasks: this.includeUnscheduledTasks
      });
    }
  }
}
