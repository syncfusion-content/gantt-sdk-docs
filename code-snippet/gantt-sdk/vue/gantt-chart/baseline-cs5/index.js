import Vue from 'vue';
import { GanttPlugin, Selection } from '@syncfusion/ej2-vue-gantt';
import { baselineData } from './data-source.js';

Vue.use(GanttPlugin);

new Vue({
    el: '#app',
    template: `
        <div>
            <div class="controls">
                <label>
                    <input type="checkbox" checked @change="toggleBaseline('baseline0', $event)">
                    Show baseline0
                </label>
                <label>
                    <input type="checkbox" checked @change="toggleBaseline('baseline1', $event)">
                    Show baseline1
                </label>
                <label>
                    <input type="checkbox" checked @change="toggleBaseline('baseline2', $event)">
                    Show baseline2
                </label>
                <label>
                    Clear baseline
                    <select @change="clearBaseline($event.target.value)">
                        <option value="" disabled selected>Select baseline</option>
                        <option value="baseline0">baseline0</option>
                        <option value="baseline1">baseline1</option>
                        <option value="baseline2">baseline2</option>
                    </select>
                </label>
            </div>
            <ejs-gantt
                ref="gantt"
                id="Gantt"
                :dataSource="data"
                :taskFields="taskFields"
                :renderBaseline="true"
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
        toggleBaseline: function (name, event) {
            this.$refs.gantt.ej2Instances.showBaseline(name, event.target.checked);
        },
        clearBaseline: function (name) {
            if (name) {
                this.$refs.gantt.ej2Instances.clearBaseline(name);
            }
        }
    }
});
