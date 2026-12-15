import { Component, ViewEncapsulation, ViewChild, OnInit } from '@angular/core';
import { GanttModule, GanttComponent, InactiveTaskService, EditService } from '@syncfusion/ej2-angular-gantt';
import { GanttData } from './data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GanttModule],
  providers: [InactiveTaskService, EditService],
  template: `
    <ejs-gantt #gantt id="ganttChart" height="640px" [dataSource]="data" [editSettings]="editSettings" [taskFields]="taskSettings" [treeColumnIndex]="1" [rowHeight]="46" [taskbarHeight]="25" [splitterSettings]="splitterSettings" [labelSettings]="labelSettings" [projectStartDate]="projectStartDate" [projectEndDate]="projectEndDate" >
      <e-columns>
        <e-column field="TaskID" width="80"></e-column>
        <e-column field="TaskName" headerText="Task Name" width="240"></e-column>
        <e-column field="inActive" headerText="Active Task" width="170"></e-column>
        <e-column field="StartDate" headerText="Start Date"></e-column>
        <e-column field="Duration" headerText="Duration"></e-column>
        <e-column field="Progress" headerText="Progress"></e-column>
      </e-columns>
    </ejs-gantt>`,
  encapsulation: ViewEncapsulation.None
})

export class AppComponent implements OnInit {
  @ViewChild('gantt', { static: true }) public ganttInstance?: GanttComponent;
  public data: object[] = [];
  public taskSettings: object = {};
  public splitterSettings: object = {};
  public labelSettings: object;
  public projectStartDate: Date;
  public projectEndDate: Date;
  public editSettings: object;
  public aggregates: object[] = [];

  ngOnInit(): void {
    this.data = GanttData;
    this.taskSettings = {
      id: 'TaskID',
      name: 'TaskName',
      parentID: 'ParentId',
      startDate: 'StartDate',
      endDate: 'EndDate',
      duration: 'Duration',
      progress: 'Progress',
      dependency: 'Predecessor',
      inactiveState: 'Inactive'
    };
    this.editSettings = {
      allowEditing: true,
      allowAdding: true,
    };
    this.labelSettings = {
      rightLabel: 'TaskName'
    };
    this.projectStartDate = new Date('03/30/2025');
    this.projectEndDate = new Date('05/04/2025');
    this.splitterSettings = {
      columnIndex: 2
    };
  }

}
