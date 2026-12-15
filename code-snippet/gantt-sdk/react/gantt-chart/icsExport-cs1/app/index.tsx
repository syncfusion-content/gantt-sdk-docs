import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { GanttComponent, Inject, Toolbar, IcsExport, TaskFieldsModel } from '@syncfusion/ej2-react-gantt';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { GanttData } from './datasource';

function App() {
    let gantt: GanttComponent | null = null;
    const taskFields: TaskFieldsModel = {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        duration: 'Duration',
        parentID: 'ParentID'
    };
    const toolbarClick = (args: ClickEventArgs): void => {
        if (gantt && args.item.id === 'Gantt_icsexport') {
            gantt.icsExport();
        }
    };

    return <div>
        <GanttComponent id="Gantt" ref={(instance: GanttComponent | null) => { gantt = instance; }}
            dataSource={GanttData} taskFields={taskFields} projectStartDate={new Date('2026-04-05')} projectEndDate={new Date('2026-04-30')}
            height="450px" allowIcsExport={true} toolbar={['IcsExport']} toolbarClick={toolbarClick}>
            <Inject services={[Toolbar, IcsExport]} />
        </GanttComponent>
    </div>;
}

ReactDOM.render(<App />, document.getElementById('root'));
