import { Gantt } from '@syncfusion/ej2-gantt';
import { baselineData } from './datasource.ts';

const baselineNames = ['baseline0', 'baseline1', 'baseline2'];
const gantt = new Gantt({
  dataSource: baselineData,
  taskFields: {
    id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', progress: 'Progress', parentID: 'ParentID',
    baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
    baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
    baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2'
  },
  renderBaseline: true,
  height: '450px'
});
gantt.appendTo('#Gantt');
baselineNames.forEach((name) => gantt.showBaseline(name, true));

const controls = document.createElement('div');
controls.className = 'controls';
baselineNames.forEach((name) => {
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = true;
  checkbox.addEventListener('change', () => gantt.showBaseline(name, checkbox.checked));
  label.append(checkbox, ` ${name}`);
  controls.appendChild(label);
});
const clearBaseline = document.createElement('select');
clearBaseline.innerHTML = '<option value="">Select baseline to clear</option>' +
  baselineNames.map((name) => `<option value="${name}">${name}</option>`).join('');
clearBaseline.addEventListener('change', () => {
  if (clearBaseline.value) gantt.clearBaseline(clearBaseline.value);
});
controls.appendChild(clearBaseline);
document.getElementById('container')!.insertBefore(controls, document.getElementById('Gantt'));
