import * as React from 'react';
import * as ReactDOM from 'react-dom';
import {
    GanttComponent, Inject, Edit, Selection, DayMarkers,
    LabelSettingsModel, TaskFieldsModel, CalendarSettingsModel
} from '@syncfusion/ej2-react-gantt';
import { SwitchComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { GanttData } from './datasource';

function App() {
    let ganttObj: GanttComponent | null;

    const taskFields: TaskFieldsModel = {
        id: 'TaskId',
        name: 'TaskName',
        startDate: 'StartDate',
        duration: 'Duration',
        calendarId: 'CalendarId',
        child: 'subtasks'
    };

    const labelSettings: LabelSettingsModel = {
        leftLabel: 'TaskName'
    };

    const calendarSettings: CalendarSettingsModel = {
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
    };

    const updateProjectNonWorkingTime = (args: ChangeEventArgs): void => {
        if (ganttObj) {
            ganttObj.highlightProjectNonWorkingTime = args.checked as boolean;
            ganttObj.refresh();
        }
    };

    const updateTaskNonWorkingTime = (args: ChangeEventArgs): void => {
        if (ganttObj) {
            ganttObj.highlightTaskNonWorkingTime = args.checked as boolean;
            ganttObj.refresh();
        }
    };

    return (
        <div>
            <div style={{ marginBottom: '10px' }}>
                <label htmlFor="projectSwitch" style={{ marginRight: '10px', fontWeight: 'bold' }}>
                    Highlight project non-working time
                </label>
                <SwitchComponent
                    id="projectSwitch"
                    checked={true}
                    change={updateProjectNonWorkingTime}
                    ref={(scope: SwitchComponent) => { projectSwitch = scope; }}
                />
                <label htmlFor="taskSwitch" style={{ margin: '0 10px', fontWeight: 'bold' }}>
                    Highlight task non-working time
                </label>
                <SwitchComponent
                    id="taskSwitch"
                    checked={true}
                    change={updateTaskNonWorkingTime}
                    ref={(scope: SwitchComponent) => { taskSwitch = scope; }}
                />
            </div>

            <GanttComponent
                dataSource={GanttData}
                height="450px"
                projectStartDate={new Date('04/01/2026')}
                projectEndDate={new Date('04/30/2026')}
                highlightProjectNonWorkingTime={true}
                highlightTaskNonWorkingTime={true}
                taskFields={taskFields}
                labelSettings={labelSettings}
                calendarSettings={calendarSettings}
                ref={(gantt: GanttComponent) => { ganttObj = gantt; }}
            >
                <Inject services={[Edit, Selection, DayMarkers]} />
            </GanttComponent>
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('root'));