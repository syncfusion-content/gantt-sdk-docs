import { Component, ViewChild } from '@angular/core';
import { GanttComponent, GanttModule, ToolbarService, IcsExportService } from '@syncfusion/ej2-angular-gantt';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { GanttData } from './data';

@Component({
  imports: [GanttModule],
  providers: [ToolbarService, IcsExportService],
  standalone: true,
  selector: 'app-root',
  template: `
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
  public taskFields = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    parentID: 'ParentID'
  };

  public toolbarClick(args: ClickEventArgs): void {
    if (args.item.id === 'Gantt_icsexport') {
      this.gantt.icsExport();
    }
  }
}
