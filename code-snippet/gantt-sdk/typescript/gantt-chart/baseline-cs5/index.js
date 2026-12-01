var gantt = new ej.gantt.Gantt({
    dataSource: GanttData,
    height: '450px',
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
    },
    renderBaseline: true
});
gantt.appendTo('#Gantt');

ej.dropdowns.MultiSelect.Inject(ej.dropdowns.CheckBoxSelection);

var baselineOptions = [
    { text: 'Baseline 0', value: 'baseline0' },
    { text: 'Baseline 1', value: 'baseline1' },
    { text: 'Baseline 2', value: 'baseline2' }
];

var baselineFields = ['baseline0', 'baseline1', 'baseline2'];

var showBaselineDropDown = new ej.dropdowns.MultiSelect({
    dataSource: baselineOptions,
    fields: { text: 'text', value: 'value' },
    value: baselineFields,
    mode: 'CheckBox',
    showDropDownIcon: true,
    showClearButton: false,
    placeholder: 'Show Baseline',
    width: '185px',
    change: function (args) {
        var selectedBaselines = args.value;
        for (var index = 0; index < baselineFields.length; index++) {
            gantt.showBaseline(baselineFields[index], selectedBaselines.indexOf(baselineFields[index]) !== -1);
        }
    }
});
showBaselineDropDown.appendTo('#show-baseline-selector');

for (var index = 0; index < baselineFields.length; index++) {
    gantt.showBaseline(baselineFields[index], true);
}

var clearBaselineDropDown = new ej.dropdowns.DropDownList({
    dataSource: baselineOptions,
    fields: { text: 'text', value: 'value' },
    placeholder: 'Select baseline to clear',
    width: '180px',
    change: function (args) {
        gantt.clearBaseline(String(args.value));
    }
});
clearBaselineDropDown.appendTo('#clear-baseline-selector');
