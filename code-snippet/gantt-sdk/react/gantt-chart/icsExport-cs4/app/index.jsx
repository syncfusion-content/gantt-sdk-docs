import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { GanttComponent, Inject, Toolbar, IcsExport } from '@syncfusion/ej2-react-gantt';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { GanttData } from './datasource';

function App() {
    let gantt = null;
    let includeUnscheduledTasks = true;
    const taskFields = {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        endDate: 'EndDate',
        duration: 'Duration',
        parentID: 'ParentID'
    };
    const toolbarClick = (args) => {
        if (gantt && args.item.id === 'Gantt_icsexport') {
            gantt.icsExport({
                fileName: 'project-schedule.ics',
                includeUnscheduledTasks: includeUnscheduledTasks
            });
        }
    };
    const onChange = (args) => {
        includeUnscheduledTasks = args.checked;
    };

    return <div>
        <div style={{ marginBottom: '20px', paddingLeft: '20px' }}>
            <label htmlFor="switch" style={{ marginRight: '10px', fontWeight: 'bold' }}>Include unscheduled tasks</label>
            <SwitchComponent id="switch" checked={true} change={onChange} />
        </div>
        <GanttComponent id="Gantt" ref={(instance) => { gantt = instance; }}
            dataSource={GanttData} taskFields={taskFields} projectStartDate={new Date('2026-04-05')} projectEndDate={new Date('2026-04-30')}
            height="450px" allowIcsExport={true} toolbar={['IcsExport']} toolbarClick={toolbarClick}>
            <Inject services={[Toolbar, IcsExport]} />
        </GanttComponent>
    </div>;
}

ReactDOM.render(<App />, document.getElementById('root'));
