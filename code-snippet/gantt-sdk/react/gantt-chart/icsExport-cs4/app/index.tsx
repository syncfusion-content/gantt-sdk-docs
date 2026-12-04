import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { GanttComponent, Inject, Toolbar, IcsExport, TaskFieldsModel } from '@syncfusion/ej2-react-gantt';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { SwitchComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { GanttData } from './datasource';

function App() {
    let gantt: GanttComponent | null = null;
    let includeUnscheduledTasks: boolean = true;
    const taskFields: TaskFieldsModel = {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        endDate: 'EndDate',
        duration: 'Duration',
        parentID: 'ParentID'
    };
    const toolbarClick = (args: ClickEventArgs): void => {
        if (gantt && args.item.id === 'Gantt_icsexport') {
            gantt.icsExport({
                fileName: 'project-schedule.ics',
                includeUnscheduledTasks: includeUnscheduledTasks
            });
        }
    };
    const onChange = (args: ChangeEventArgs): void => {
        includeUnscheduledTasks = args.checked as boolean;
    };

    return <div>
        <div style={{ marginBottom: '20px', paddingLeft: '20px' }}>
            <label htmlFor="switch" style={{ marginRight: '10px', fontWeight: 'bold' }}>Include unscheduled tasks</label>
            <SwitchComponent id="switch" checked={true} change={onChange} />
        </div>
        <GanttComponent id="Gantt" ref={(instance: GanttComponent | null) => { gantt = instance; }}
            dataSource={GanttData} taskFields={taskFields} projectStartDate={new Date('2026-04-05')} projectEndDate={new Date('2026-04-30')}
            height="450px" allowIcsExport={true} toolbar={['IcsExport']} toolbarClick={toolbarClick}>
            <Inject services={[Toolbar, IcsExport]} />
        </GanttComponent>
    </div>;
}

ReactDOM.render(<App />, document.getElementById('root'));
