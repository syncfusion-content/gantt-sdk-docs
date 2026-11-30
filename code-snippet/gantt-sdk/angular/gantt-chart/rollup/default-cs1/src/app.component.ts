import { Component, ViewEncapsulation } from '@angular/core';
import { GanttModule, EditService, EditSettingsModel } from '@syncfusion/ej2-angular-gantt';
import { GanttData } from './data';

@Component({
    imports: [GanttModule],
    providers: [EditService],
    standalone: true,
    selector: 'app-root',
    template: `<ejs-gantt height="450px" [dataSource]="data" [taskFields]="taskSettings"
        [showRollups]="showRollups" [editSettings]="editSettings"></ejs-gantt>`,
    encapsulation: ViewEncapsulation.None
})
export class AppComponent {
    public data: object[] = GanttData;
    public taskSettings: object = {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        endDate: 'EndDate',
        duration: 'Duration',
        progress: 'Progress',
        parentID: 'ParentID',
        isRollup: 'IsRollup'
    };
    public showRollups: boolean = true;
    public editSettings: EditSettingsModel = {
        allowEditing: true,
        allowTaskbarEditing: true
    };
}
