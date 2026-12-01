import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { GanttComponent } from '@syncfusion/ej2-react-gantt';
import { baselineData } from './datasource';

function App() {
    let gantt = null;
    const taskFields = {
        id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', progress: 'Progress', parentID: 'ParentID',
        baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
        baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
        baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2'
    };
    return <React.Fragment>
        <div className="controls">
            {['baseline0', 'baseline1', 'baseline2'].map((name) =>
                <label key={name}><input type="checkbox" defaultChecked
                    onChange={(event) => gantt && gantt.showBaseline(name, event.target.checked)} /> {name}</label>)}
            <label>Clear baseline
                <select defaultValue="" onChange={(event) => gantt && event.target.value && gantt.clearBaseline(event.target.value)}>
                    <option value="" disabled>Select baseline</option>
                    <option value="baseline0">Baseline 0</option>
                    <option value="baseline1">Baseline 1</option>
                    <option value="baseline2">Baseline 2</option>
                </select>
            </label>
        </div>
        <GanttComponent ref={(instance) => { gantt = instance; }}
            dataSource={baselineData} taskFields={taskFields} renderBaseline={true} height="450px" />
    </React.Fragment>;
}

ReactDOM.render(<App />, document.getElementById('root'));
