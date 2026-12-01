import { Gantt } from '@syncfusion/ej2-gantt';
import { DropDownButton, MenuEventArgs } from '@syncfusion/ej2-splitbuttons';
import { multipleBaselineData } from './datasource.ts';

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

const setBaselineButton: DropDownButton = new DropDownButton({
  content: 'Set Baseline',
  items: [
    { text: 'Set baseline 0', id: 'set-baseline-0' },
    { text: 'Set baseline 1', id: 'set-baseline-1' },
    { text: 'Set baseline 2', id: 'set-baseline-2' },
    { text: 'Set baseline 3', id: 'set-baseline-3' },
    { text: 'Set baseline 4', id: 'set-baseline-4' },
    { text: 'Set baseline 5', id: 'set-baseline-5' }
  ],
  select: (args: MenuEventArgs): void => {
    setBaseline(parseInt(args.item.id.replace('set-baseline-', ''), 10));
  }
});
setBaselineButton.appendTo('#set-baseline-button');

function setBaseline(index: number): void {
  gantt.setBaseline(index);
}
