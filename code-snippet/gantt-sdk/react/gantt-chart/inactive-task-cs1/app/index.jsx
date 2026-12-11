import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GanttComponent, InactiveTask, Edit, Inject } from '@syncfusion/ej2-react-gantt';
import { ganttData } from './datasource';

function App() {
  let ganttChart = null;
  const taskFields = {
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
  const editSettings = {
    allowAdding: true,
    allowEditing: true
  };
  const labelSettings = {
    rightLabel: 'TaskName'
  };
  const splitterSettings = {
    columnIndex: 2
  };
  const projectStartDate = new Date('03/30/2025');
  const projectEndDate = new Date('05/04/2025');
  const columns = [
    { field: 'TaskID', width: '90' },
    { field: 'TaskName', headerText: 'Task Name', width: '200' },
    { field: 'Inactive', headerText: 'Active Task', width: '110' },
    { field: 'StartDate', headerText: 'Start Date', width: '150' },
    { field: 'Duration', headerText: 'Duration', width: '150' },
    { field: 'Progress', headerText: 'Progress', width: '150', allowEditing: false }
  ];

  return (
    <GanttComponent id='Inactive' height="650px" rowHeight={46}
      taskbarHeight={25} dataSource={ganttData} taskFields={taskFields} treeColumnIndex={1} editSettings={editSettings} columns={columns}
    labelSettings={labelSettings} splitterSettings={splitterSettings} projectStartDate={projectStartDate} projectEndDate={projectEndDate} ref={(g) => ganttChart = g}>
     
      <Inject services={[Edit, InactiveTask]} />
    </GanttComponent>
  );
}
ReactDOM.render(<App />, document.getElementById('root'));