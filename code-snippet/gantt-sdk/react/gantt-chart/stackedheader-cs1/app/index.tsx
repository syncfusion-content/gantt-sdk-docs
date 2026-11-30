import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { GanttComponent, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-gantt';
import { data } from './datasource';

function App() {
    const taskFields: object = {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        duration: 'Duration',
        progress: 'Progress'
    };

    return (
        <GanttComponent id="Gantt" dataSource={data} taskFields={taskFields} height="450px">
            <ColumnsDirective>
                <ColumnDirective field="TaskID" headerText="Task ID" width="90" />
                <ColumnDirective headerText="Task Information" textAlign="Center">
                    <ColumnsDirective>
                        <ColumnDirective field="TaskName" headerText="Task Name" width="200" />
                        <ColumnDirective field="Progress" headerText="Progress" width="120" />
                    </ColumnsDirective>
                </ColumnDirective>
                <ColumnDirective headerText="Schedule" textAlign="Center">
                    <ColumnsDirective>
                        <ColumnDirective field="StartDate" headerText="Start Date" width="130" />
                        <ColumnDirective field="Duration" headerText="Duration" width="110" />
                    </ColumnsDirective>
                </ColumnDirective>
            </ColumnsDirective>
        </GanttComponent>
    );
}

ReactDOM.render(<App />, document.getElementById('root'));
