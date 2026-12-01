import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { GanttComponent, TaskFieldsModel } from '@syncfusion/ej2-react-gantt';
import { DropDownListComponent, MultiSelectComponent, CheckBoxSelection, Inject, ChangeEventArgs, MultiSelectChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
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
    const baselineOptions: { text: string; value: string }[] = [
        { text: 'Baseline 0', value: 'baseline0' },
        { text: 'Baseline 1', value: 'baseline1' },
        { text: 'Baseline 2', value: 'baseline2' }
    ];
    const baselineFields: string[] = ['baseline0', 'baseline1', 'baseline2'];
    const fields = { text: 'text', value: 'value' };

    const showBaseline = (args: MultiSelectChangeEventArgs): void => {
        const selectedBaselines: string[] = args.value as string[] || [];
        for (let index = 0; index < baselineFields.length; index++) {
            gantt.showBaseline(baselineFields[index], selectedBaselines.indexOf(baselineFields[index]) !== -1);
        }
    };
    const clearBaseline = (args: ChangeEventArgs): void => {
        gantt.clearBaseline(String(args.value));
    };
    const created = (): void => {
        for (let index = 0; index < baselineFields.length; index++) {
            gantt.showBaseline(baselineFields[index], true);
        }
    };

    return <React.Fragment>
        <div className="controls">
            <div className="baseline-visibility">
                <label htmlFor="show-baseline-selector">Show Baseline</label>
                <MultiSelectComponent id="show-baseline-selector" dataSource={baselineOptions} fields={fields}
                    value={baselineFields} mode="CheckBox" showDropDownIcon={true} showClearButton={false}
                    placeholder="Show Baseline" width="185px" change={showBaseline}>
                    <Inject services={[CheckBoxSelection]} />
                </MultiSelectComponent>
            </div>
            <div className="baseline-clear">
                <label htmlFor="clear-baseline-selector">Clear baseline</label>
                <DropDownListComponent id="clear-baseline-selector" dataSource={baselineOptions} fields={fields}
                    placeholder="Select baseline to clear" width="180px" change={clearBaseline} />
            </div>
        </div>
        <GanttComponent ref={(instance: GanttComponent | null) => { gantt = instance; }} created={created}
            dataSource={multipleBaselineData} taskFields={taskFields} renderBaseline={true} height="450px" />
    </React.Fragment>;
}

ReactDOM.render(<App />, document.getElementById('root'));
