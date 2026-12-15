import Vue from "vue";
import { GanttPlugin, Edit, Selection, DayMarkers } from "@syncfusion/ej2-vue-gantt";
import { SwitchPlugin } from "@syncfusion/ej2-vue-buttons";
import { GanttData } from './data-source.js';

Vue.use(GanttPlugin);
Vue.use(SwitchPlugin);

new Vue({
    el: '#app',
    template: `
    <div>
        <div style="margin-bottom:10px;">
            <label for="projectSwitch" style="margin-right:10px;font-weight:bold;">
                Highlight project non-working time
            </label>
            <ejs-switch
                id="projectSwitch"
                :checked="highlightProjectNonWorkingTime"
                :change="onProjectSwitchChange">
            </ejs-switch>

            <label for="taskSwitch" style="margin:0 10px;font-weight:bold;">
                Highlight task non-working time
            </label>
            <ejs-switch
                id="taskSwitch"
                :checked="highlightTaskNonWorkingTime"
                :change="onTaskSwitchChange">
            </ejs-switch>
        </div>

        <ejs-gantt
            :dataSource="data"
            :height="height"
            :projectStartDate="projectStartDate"
            :projectEndDate="projectEndDate"
            :highlightProjectNonWorkingTime="highlightProjectNonWorkingTime"
            :highlightTaskNonWorkingTime="highlightTaskNonWorkingTime"
            :taskFields="taskFields"
            :labelSettings="labelSettings"
            :calendarSettings="calendarSettings">
        </ejs-gantt>
    </div>
    `,

    data: function () {
        return {
            data: GanttData,
            height: '450px',

            projectStartDate: new Date('04/01/2026'),
            projectEndDate: new Date('04/30/2026'),

            highlightProjectNonWorkingTime: true,
            highlightTaskNonWorkingTime: true,

            taskFields: {
                id: 'TaskId',
                name: 'TaskName',
                startDate: 'StartDate',
                duration: 'Duration',
                calendarId: 'CalendarId',
                child: 'subtasks'
            },

            labelSettings: {
                leftLabel: 'TaskName'
            },

            calendarSettings: {
                projectCalendar: {
                    workingTime: [
                        { from: 9, to: 17 }
                    ],
                    holidays: [
                        {
                            from: new Date('04/14/2026'),
                            to: new Date('04/14/2026'),
                            label: 'Project Holiday'
                        }
                    ]
                },

                taskCalendars: [
                    {
                        calendarId: 'day-shift',
                        workingTime: [
                            { from: 9, to: 17 }
                        ],
                        holidays: [
                            {
                                from: new Date('04/04/2026'),
                                to: new Date('04/05/2026'),
                                label: 'Weekend Shutdown'
                            },
                            {
                                from: new Date('04/18/2026'),
                                to: new Date('04/18/2026'),
                                label: 'Training Day'
                            }
                        ],
                        exceptions: [
                            {
                                from: new Date('04/09/2026'),
                                to: new Date('04/09/2026'),
                                label: 'Team Meeting Day'
                            },
                            {
                                from: new Date('04/20/2026'),
                                to: new Date('04/20/2026'),
                                label: 'Special Work Day'
                            }
                        ]
                    },
                    {
                        calendarId: 'night-shift',
                        workingTime: [
                            { from: 17, to: 9 }
                        ],
                        holidays: [
                            {
                                from: new Date('04/12/2026'),
                                to: new Date('04/12/2026'),
                                label: 'Maintenance Break'
                            },
                            {
                                from: new Date('04/25/2026'),
                                to: new Date('04/25/2026'),
                                label: 'System Upgrade'
                            }
                        ],
                        exceptions: [
                            {
                                from: new Date('04/10/2026'),
                                to: new Date('04/10/2026'),
                                label: 'Extended Support Window',
                                exceptionWorkingTime: [
                                    { from: 18, to: 8 }
                                ]
                            },
                            {
                                from: new Date('04/24/2026'),
                                to: new Date('04/24/2026'),
                                label: 'Critical Deployment',
                                exceptionWorkingTime: [
                                    { from: 17, to: 9 }
                                ]
                            }
                        ]
                    }
                ]
            }
        };
    },

    methods: {
        onProjectSwitchChange: function (args) {
            this.highlightProjectNonWorkingTime = args.checked;
        },

        onTaskSwitchChange: function (args) {
            this.highlightTaskNonWorkingTime = args.checked;
        }
    },

    provide: {
        gantt: [Edit, Selection, DayMarkers]
    }
});