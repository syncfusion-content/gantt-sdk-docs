ej.gantt.Gantt.Inject(ej.gantt.Toolbar, ej.gantt.IcsExport);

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
        parentID: 'ParentID'
    },
    allowIcsExport: true,
    toolbar: ['IcsExport'],
    toolbarClick: function (args) {
        if (args.item.id === 'Gantt_icsexport') {
            ganttChart.icsExport();
        }
    }
});

ganttChart.appendTo('#Gantt');
