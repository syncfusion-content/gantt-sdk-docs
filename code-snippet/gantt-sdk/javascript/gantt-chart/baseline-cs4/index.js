var gantt = new ej.gantt.Gantt({
    dataSource: baselineData,
    taskFields: {
        id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', progress: 'Progress', parentID: 'ParentID',
        baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
        baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
        baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2',
        baselineStartDate3: 'BaselineStartDate3', baselineEndDate3: 'BaselineEndDate3', baselineDuration3: 'BaselineDuration3',
        baselineStartDate4: 'BaselineStartDate4', baselineEndDate4: 'BaselineEndDate4', baselineDuration4: 'BaselineDuration4',
        baselineStartDate5: 'BaselineStartDate5', baselineEndDate5: 'BaselineEndDate5', baselineDuration5: 'BaselineDuration5'
    },
    renderBaseline: true,
    height: '450px'
});
gantt.appendTo('#Gantt');

var controls = document.createElement('div');
controls.className = 'controls';
for (var index = 0; index <= 5; index++) {
    var button = document.createElement('button');
    button.textContent = 'Set baseline ' + index;
    button.addEventListener('click', (function (baselineIndex) {
        return function () { gantt.setBaseline(baselineIndex); };
    })(index));
    controls.appendChild(button);
}
document.getElementById('container').insertBefore(controls, document.getElementById('Gantt'));
