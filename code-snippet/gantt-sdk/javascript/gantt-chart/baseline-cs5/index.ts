import { Gantt } from '@syncfusion/ej2-gantt';
import { ChangeEventArgs, DropDownList, MultiSelect, CheckBoxSelection, MultiSelectChangeEventArgs } from '@syncfusion/ej2-dropdowns';
import { multipleBaselineData } from './datasource.ts';

MultiSelect.Inject(CheckBoxSelection);

let gantt: Gantt = new Gantt({
  dataSource: multipleBaselineData,
  height: '450px',
  taskFields: {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    parentID: 'ParentID',
    baselineStartDate: 'BaselineStartDate',
    baselineEndDate: 'BaselineEndDate',
    baselineDuration: 'BaselineDuration',
    baselineStartDate1: 'BaselineStartDate1',
    baselineEndDate1: 'BaselineEndDate1',
    baselineDuration1: 'BaselineDuration1',
    baselineStartDate2: 'BaselineStartDate2',
    baselineEndDate2: 'BaselineEndDate2',
    baselineDuration2: 'BaselineDuration2',
    baselineStartDate3: 'BaselineStartDate3',
    baselineEndDate3: 'BaselineEndDate3',
    baselineDuration3: 'BaselineDuration3',
    baselineStartDate4: 'BaselineStartDate4',
    baselineEndDate4: 'BaselineEndDate4',
    baselineDuration4: 'BaselineDuration4',
    baselineStartDate5: 'BaselineStartDate5',
    baselineEndDate5: 'BaselineEndDate5',
    baselineDuration5: 'BaselineDuration5'
  },
  renderBaseline: true
});
gantt.appendTo('#Gantt');

const baselineOptions: { text: string; value: string }[] = [
  { text: 'Baseline 0', value: 'baseline0' },
  { text: 'Baseline 1', value: 'baseline1' },
  { text: 'Baseline 2', value: 'baseline2' }
];

const baselineFields: string[] = ['baseline0', 'baseline1', 'baseline2'];

const showBaselineDropDown: MultiSelect = new MultiSelect({
  dataSource: baselineOptions,
  fields: { text: 'text', value: 'value' },
  value: baselineFields,
  mode: 'CheckBox',
  showDropDownIcon: true,
  showClearButton: false,
  placeholder: 'Show Baseline',
  width: '185px',
  change: (args: MultiSelectChangeEventArgs): void => {
    const selectedBaselines: string[] = args.value as string[];
    for (let index: number = 0; index < baselineFields.length; index++) {
      gantt.showBaseline(baselineFields[index], selectedBaselines.indexOf(baselineFields[index]) !== -1);
    }
  }
});
showBaselineDropDown.appendTo('#show-baseline-selector');

for (let index: number = 0; index < baselineFields.length; index++) {
  gantt.showBaseline(baselineFields[index], true);
}

const clearBaselineDropDown: DropDownList = new DropDownList({
  dataSource: baselineOptions,
  fields: { text: 'text', value: 'value' },
  placeholder: 'Select baseline to clear',
  width: '180px',
  change: (args: ChangeEventArgs): void => {
    gantt.clearBaseline(String(args.value));
  }
});
clearBaselineDropDown.appendTo('#clear-baseline-selector');
