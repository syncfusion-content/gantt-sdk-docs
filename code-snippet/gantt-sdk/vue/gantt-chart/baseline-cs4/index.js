import Vue from 'vue';
import { GanttPlugin, Selection } from '@syncfusion/ej2-vue-gantt';
import { baselineData } from './data-source.js';

Vue.use(GanttPlugin);

new Vue({
    el: '#app',
    template: `
        <div>
            <div class="controls">
                <button @click="setBaseline(0)">Set baseline 0</button>
                <button @click="setBaseline(1)">Set baseline 1</button>
                <button @click="setBaseline(2)">Set baseline 2</button>
                <button @click="setBaseline(3)">Set baseline 3</button>
                <button @click="setBaseline(4)">Set baseline 4</button>
                <button @click="setBaseline(5)">Set baseline 5</button>
            </div>
            <ejs-gantt
                ref="gantt"
                id="Gantt"
                :dataSource="data"
                :taskFields="taskFields"
                :renderBaseline="true"
                projectStartDate="03/15/2026"
                projectEndDate="04/05/2026"
                height="450px">
            </ejs-gantt>
        </div>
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
            }
        };
    },
    provide: {
        gantt: [Selection]
    },
    methods: {
        setBaseline: function (index) {
            this.$refs.gantt.ej2Instances.setBaseline(index);
        }
    }
});
