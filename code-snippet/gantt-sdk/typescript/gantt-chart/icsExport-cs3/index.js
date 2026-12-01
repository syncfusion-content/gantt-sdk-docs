ej.gantt.Gantt.Inject(ej.gantt.Toolbar, ej.gantt.IcsExport);

var includeMilestones = true;
var ganttChart = new ej.gantt.Gantt({
    dataSource: GanttData,
    projectStartDate: new Date('2026-04-05'),
    projectEndDate: new Date('2026-04-30'),
    height: '450px',
    taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        duration: 'Duration',
        milestone: 'IsMilestone',
        parentID: 'ParentID'
    },
    allowIcsExport: true,
    toolbar: ['IcsExport'],
    toolbarClick: function (args) {
        if (args.item.id === 'Gantt_icsexport') {
            ganttChart.icsExport({ includeMilestones: includeMilestones });
        }
    }
});

ganttChart.appendTo('#Gantt');

var switchObj = new ej.buttons.Switch({
    checked: true,
    change: function (args) {
        includeMilestones = args.checked;
    }
});
switchObj.appendTo('#switch');
