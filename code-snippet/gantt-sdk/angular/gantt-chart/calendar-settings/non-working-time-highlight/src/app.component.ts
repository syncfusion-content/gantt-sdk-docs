import { Component } from '@angular/core';
import {
  GanttModule,
  EditService,
  SelectionService,
  DayMarkersService,
  TaskFieldsModel,
  LabelSettingsModel,
  CalendarSettingsModel
} from '@syncfusion/ej2-angular-gantt';
import { SwitchModule, ChangeEventArgs } from '@syncfusion/ej2-angular-buttons';
import { GanttData } from './data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GanttModule, SwitchModule],
  providers: [EditService, SelectionService, DayMarkersService],
  template: `
    <div style="margin-bottom: 10px;">
      <label for="projectSwitch" style="margin-right: 10px; font-weight: bold;">Highlight project non-working time</label>
      <ejs-switch id="projectSwitch" [checked]="highlightProjectNonWorkingTime" (change)="onProjectSwitchChange($event)"></ejs-switch>
      <label for="taskSwitch" style="margin: 0 10px; font-weight: bold;">Highlight task non-working time</label>
      <ejs-switch id="taskSwitch" [checked]="highlightTaskNonWorkingTime" (change)="onTaskSwitchChange($event)"></ejs-switch>
    </div>
    <ejs-gantt
      [dataSource]="data"
      height="450px"
      [projectStartDate]="projectStartDate"
      [projectEndDate]="projectEndDate"
      [highlightProjectNonWorkingTime]="highlightProjectNonWorkingTime"
      [highlightTaskNonWorkingTime]="highlightTaskNonWorkingTime"
      [taskFields]="taskFields"
      [labelSettings]="labelSettings"
      [calendarSettings]="calendarSettings">
    </ejs-gantt>
  `
})
export class AppComponent {
  public data: object[] = GanttData;
  public projectStartDate: Date = new Date('04/01/2026');
  public projectEndDate: Date = new Date('04/30/2026');
  public highlightProjectNonWorkingTime: boolean = true;
  public highlightTaskNonWorkingTime: boolean = true;

  public taskFields: TaskFieldsModel = {
    id: 'TaskId',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    calendarId: 'CalendarId',
    child: 'subtasks'
  };

  public labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName'
  };

  public calendarSettings: CalendarSettingsModel = {
    projectCalendar: {
      workingTime: [
        { from: 9, to: 17 }
      ],
      holidays: [
        {
          from: new Date('04/14/2026'),
          to: new Date('04/14/2026'),
          label: 'Project Holiday'
        }
      ]
    },
    taskCalendars: [
      {
        calendarId: 'day-shift',
        workingTime: [
          { from: 9, to: 17 }
        ],
        holidays: [
          {
            from: new Date('04/04/2026'),
            to: new Date('04/05/2026'),
            label: 'Weekend Shutdown'
          },
          {
            from: new Date('04/18/2026'),
            to: new Date('04/18/2026'),
            label: 'Training Day'
          }
        ],
        exceptions: [
          {
            from: new Date('04/09/2026'),
            to: new Date('04/09/2026'),
            label: 'Team Meeting Day'
          },
          {
            from: new Date('04/20/2026'),
            to: new Date('04/20/2026'),
            label: 'Special Work Day'
          }
        ]
      },
      {
        calendarId: 'night-shift',
        workingTime: [
          { from: 17, to: 9 }
        ],
        holidays: [
          {
            from: new Date('04/12/2026'),
            to: new Date('04/12/2026'),
            label: 'Maintenance Break'
          },
          {
            from: new Date('04/25/2026'),
            to: new Date('04/25/2026'),
            label: 'System Upgrade'
          }
        ],
        exceptions: [
          {
            from: new Date('04/10/2026'),
            to: new Date('04/10/2026'),
            label: 'Extended Support Window',
            exceptionWorkingTime: [
              { from: 18, to: 8 }
            ]
          },
          {
            from: new Date('04/24/2026'),
            to: new Date('04/24/2026'),
            label: 'Critical Deployment',
            exceptionWorkingTime: [
              { from: 17, to: 9 }
            ]
          }
        ]
      }
    ]
  };

  public onProjectSwitchChange(args: ChangeEventArgs): void {
    this.highlightProjectNonWorkingTime = args.checked as boolean;
  }

  public onTaskSwitchChange(args: ChangeEventArgs): void {
    this.highlightTaskNonWorkingTime = args.checked as boolean;
  }
}
