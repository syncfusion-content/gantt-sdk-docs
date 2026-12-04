import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { GanttComponent, TaskFieldsModel } from '@syncfusion/ej2-react-gantt';
import { multipleBaselineData } from './datasource';

function App() {
    const taskFields: TaskFieldsModel = {
        id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration',
        progress: 'Progress', parentID: 'ParentID',
        baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
        baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
        baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2'
    };

    return <GanttComponent dataSource={multipleBaselineData} taskFields={taskFields} renderBaseline={true}
        projectStartDate={new Date('2026-03-15')} projectEndDate={new Date('2026-04-05')} height="450px" />;
}

ReactDOM.render(<App />, document.getElementById('root'));
