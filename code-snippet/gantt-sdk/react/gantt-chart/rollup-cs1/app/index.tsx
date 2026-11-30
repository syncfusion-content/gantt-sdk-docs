import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { GanttComponent, Inject, Edit, EditSettingsModel } from '@syncfusion/ej2-react-gantt';
import { data } from './datasource';

function App() {
    const taskFields = {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        endDate: 'EndDate',
        duration: 'Duration',
        progress: 'Progress',
        parentID: 'ParentID',
        isRollup: 'IsRollup'
    };
    const editSettings: EditSettingsModel = {
        allowEditing: true,
        allowTaskbarEditing: true
    };

    return <GanttComponent dataSource={data} taskFields={taskFields} showRollups={true}
        editSettings={editSettings} height='450px'>
        <Inject services={[Edit]} />
    </GanttComponent>;
}

ReactDOM.render(<App />, document.getElementById('root'));
