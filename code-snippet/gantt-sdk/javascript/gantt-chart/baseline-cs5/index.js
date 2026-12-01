var baselineNames = ['baseline0', 'baseline1', 'baseline2'];
var gantt = new ej.gantt.Gantt({
    dataSource: baselineData,
    taskFields: {
        id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', progress: 'Progress', parentID: 'ParentID',
        baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
        baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
        baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2'
    },
    renderBaseline: true,
    height: '450px'
});
gantt.appendTo('#Gantt');
baselineNames.forEach(function (name) { gantt.showBaseline(name, true); });

var controls = document.createElement('div');
controls.className = 'controls';
baselineNames.forEach(function (name) {
    var label = document.createElement('label');
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = true;
    checkbox.addEventListener('change', function () { gantt.showBaseline(name, checkbox.checked); });
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(' ' + name));
    controls.appendChild(label);
});
var clearBaseline = document.createElement('select');
clearBaseline.innerHTML = '<option value="">Select baseline to clear</option>' +
    baselineNames.map(function (name) { return '<option value="' + name + '">' + name + '</option>'; }).join('');
clearBaseline.addEventListener('change', function () {
    if (clearBaseline.value) gantt.clearBaseline(clearBaseline.value);
});
controls.appendChild(clearBaseline);
document.getElementById('container').insertBefore(controls, document.getElementById('Gantt'));
