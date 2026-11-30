import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { GanttComponent, ColumnsDirective, ColumnDirective, Inject, Edit, Filter, Reorder, Resize, Selection, Sort, Toolbar } from '@syncfusion/ej2-react-gantt';
import { data } from './datasource';

function App() {
    const taskFields: object = {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        duration: 'Duration',
        progress: 'Progress'
    };
    const editSettings: object = { allowEditing: true, mode: 'Auto' };

    return (
        <GanttComponent id="Gantt" dataSource={data} taskFields={taskFields} height="450px"
            allowSorting={true} allowFiltering={true} allowResizing={true} allowReordering={true}
            toolbar={['Edit', 'Update', 'Cancel']} editSettings={editSettings}>
            <ColumnsDirective>
                <ColumnDirective headerText="Task Information">
                    <ColumnsDirective>
                        <ColumnDirective field="TaskName" headerText="Task Name" width="220" allowEditing={true} />
                        <ColumnDirective headerText="Progress Details">
                            <ColumnsDirective>
                                <ColumnDirective field="Progress" headerText="Progress" width="120" type="number" format="N0" allowEditing={true} />
                                <ColumnDirective field="Effort" headerText="Effort (hours)" width="130" type="number" format="N0" allowSorting={false} allowFiltering={false} allowEditing={false} visible={false} />
                            </ColumnsDirective>
                        </ColumnDirective>
                    </ColumnsDirective>
                </ColumnDirective>
                <ColumnDirective headerText="Schedule">
                    <ColumnsDirective>
                        <ColumnDirective headerText="Timeline">
                            <ColumnsDirective>
                                <ColumnDirective field="StartDate" headerText="Start Date" width="140" format="yMd" allowEditing={true} />
                                <ColumnDirective field="Duration" headerText="Duration" width="110" type="number" format="N0" allowFiltering={false} allowEditing={false} />
                            </ColumnsDirective>
                        </ColumnDirective>
                    </ColumnsDirective>
                </ColumnDirective>
                <ColumnDirective field="Budget" headerText="Budget" width="130" type="number" format="C2" allowEditing={true} />
            </ColumnsDirective>
            <Inject services={[Edit, Filter, Reorder, Resize, Selection, Sort, Toolbar]} />
        </GanttComponent>
    );
}

ReactDOM.render(<App />, document.getElementById('root'));
