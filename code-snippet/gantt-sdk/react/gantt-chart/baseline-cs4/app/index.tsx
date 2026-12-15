import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { GanttComponent, TaskFieldsModel } from '@syncfusion/ej2-react-gantt';
import { DropDownButtonComponent, MenuEventArgs } from '@syncfusion/ej2-react-splitbuttons';
import { multipleBaselineData } from './datasource';

function App() {
    let gantt: GanttComponent | null = null;
    const taskFields: TaskFieldsModel = {
        id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', progress: 'Progress', parentID: 'ParentID',
        baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
        baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
        baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2',
        baselineStartDate3: 'BaselineStartDate3', baselineEndDate3: 'BaselineEndDate3', baselineDuration3: 'BaselineDuration3',
        baselineStartDate4: 'BaselineStartDate4', baselineEndDate4: 'BaselineEndDate4', baselineDuration4: 'BaselineDuration4',
        baselineStartDate5: 'BaselineStartDate5', baselineEndDate5: 'BaselineEndDate5', baselineDuration5: 'BaselineDuration5'
    };
    const items = [0, 1, 2, 3, 4, 5].map((index) => ({ text: 'Set baseline ' + index, id: 'set-baseline-' + index }));
    const select = (args: MenuEventArgs): void => {
        if (gantt) {
            gantt.setBaseline(parseInt(args.item.id.replace('set-baseline-', ''), 10));
        }
    };

    return <React.Fragment>
        <div className="controls">
            <DropDownButtonComponent content="Set Baseline" items={items} select={select} />
        </div>
        <GanttComponent ref={(instance: GanttComponent | null) => { gantt = instance; }}
            dataSource={multipleBaselineData} taskFields={taskFields} renderBaseline={true} height="450px" />
    </React.Fragment>;
}

ReactDOM.render(<App />, document.getElementById('root'));
