import { Gantt } from '@syncfusion/ej2-gantt';
import { baselineData } from './datasource.ts';

const taskFields = {
  id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', progress: 'Progress', parentID: 'ParentID',
  baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
  baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
  baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2',
  baselineStartDate3: 'BaselineStartDate3', baselineEndDate3: 'BaselineEndDate3', baselineDuration3: 'BaselineDuration3',
  baselineStartDate4: 'BaselineStartDate4', baselineEndDate4: 'BaselineEndDate4', baselineDuration4: 'BaselineDuration4',
  baselineStartDate5: 'BaselineStartDate5', baselineEndDate5: 'BaselineEndDate5', baselineDuration5: 'BaselineDuration5'
};
const gantt = new Gantt({ dataSource: baselineData, taskFields, renderBaseline: true, height: '450px' });
gantt.appendTo('#Gantt');

const controls = document.createElement('div');
controls.className = 'controls';
for (let index = 0; index <= 5; index++) {
  const button = document.createElement('button');
  button.textContent = `Set baseline ${index}`;
  button.addEventListener('click', () => gantt.setBaseline(index));
  controls.appendChild(button);
}
document.getElementById('container')!.insertBefore(controls, document.getElementById('Gantt'));
