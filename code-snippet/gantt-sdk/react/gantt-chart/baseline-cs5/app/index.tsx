import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { GanttComponent, TaskFieldsModel } from '@syncfusion/ej2-react-gantt';
import { baselineData } from './datasource';

function App() {
    let gantt: GanttComponent | null = null;
    const taskFields: TaskFieldsModel = {
        id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', progress: 'Progress', parentID: 'ParentID',
        baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
        baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
        baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2'
    };
    const toggleBaseline = (name: string, event: React.ChangeEvent<HTMLInputElement>): void =>
        gantt?.showBaseline(name, event.target.checked);
    const clearBaseline = (event: React.ChangeEvent<HTMLSelectElement>): void =>
        gantt?.clearBaseline(event.target.value);

    return <React.Fragment>
        <div className="controls">
            {['baseline0', 'baseline1', 'baseline2'].map((name) =>
                <label key={name}><input type="checkbox" defaultChecked
                    onChange={(event) => toggleBaseline(name, event)} /> {name}</label>)}
            <label>Clear baseline
                <select defaultValue="" onChange={clearBaseline}>
                    <option value="" disabled>Select baseline</option>
                    <option value="baseline0">Baseline 0</option>
                    <option value="baseline1">Baseline 1</option>
                    <option value="baseline2">Baseline 2</option>
                </select>
            </label>
        </div>
        <GanttComponent ref={(instance: GanttComponent | null) => { gantt = instance; }}
            dataSource={baselineData} taskFields={taskFields} renderBaseline={true} height="450px" />
    </React.Fragment>;
}

ReactDOM.render(<App />, document.getElementById('root'));
