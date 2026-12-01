import { Gantt } from '@syncfusion/ej2-gantt';
import { baselineData } from './datasource.ts';

const taskFields = {
  id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', progress: 'Progress', parentID: 'ParentID',
  baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
  baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
  baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2'
};

const gantt = new Gantt({
  dataSource: baselineData,
  taskFields,
  renderBaseline: true,
  projectStartDate: new Date('2026-03-15'),
  projectEndDate: new Date('2026-04-05'),
  height: '450px'
});
gantt.appendTo('#Gantt');
