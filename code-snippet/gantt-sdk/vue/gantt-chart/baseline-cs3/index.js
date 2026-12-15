import Vue from 'vue';
import { GanttPlugin, Selection } from '@syncfusion/ej2-vue-gantt';
import { baselineData } from './data-source.js';

Vue.use(GanttPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-gantt
            id="Gantt"
            :dataSource="data"
            :taskFields="taskFields"
            :renderBaseline="true"
            projectStartDate="03/15/2026"
            projectEndDate="04/05/2026"
            height="450px">
        </ejs-gantt>
    `,
    data: function () {
        return {
            data: baselineData,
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
                baselineDuration2: 'BaselineDuration2'
            }
        };
    },
    provide: {
        gantt: [Selection]
    }
});
