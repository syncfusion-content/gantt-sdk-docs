import { Component, ViewChild } from '@angular/core';
import { GanttComponent, GanttModule, TaskFieldsModel } from '@syncfusion/ej2-angular-gantt';
import { DropDownListModule, MultiSelectModule, CheckBoxSelectionService, ChangeEventArgs, MultiSelectChangeEventArgs } from '@syncfusion/ej2-angular-dropdowns';
import { baselineData } from './data';

@Component({
  imports: [GanttModule, DropDownListModule, MultiSelectModule],
  providers: [CheckBoxSelectionService],
  standalone: true,
  selector: 'app-root',
  template: `
    <div class="controls">
      <div class="baseline-visibility">
        <label for="show-baseline-selector">Show Baseline</label>
        <ejs-multiselect id="show-baseline-selector" [dataSource]="baselineOptions" [fields]="fields"
          [value]="baselineFields" mode="CheckBox" [showDropDownIcon]="true" [showClearButton]="false"
          placeholder="Show Baseline" width="185px" (change)="onShowChange($event)"></ejs-multiselect>
      </div>
      <div class="baseline-clear">
        <label for="clear-baseline-selector">Clear baseline</label>
        <ejs-dropdownlist id="clear-baseline-selector" [dataSource]="baselineOptions" [fields]="fields"
          placeholder="Select baseline to clear" width="180px" (change)="onClearChange($event)"></ejs-dropdownlist>
      </div>
    </div>
    <ejs-gantt #gantt [dataSource]="data" [taskFields]="taskFields" [renderBaseline]="true"
      height="450px" (dataBound)="onDataBound()"></ejs-gantt>
  `
})
export class AppComponent {
  @ViewChild('gantt') public gantt!: GanttComponent;
  public data = baselineData;
  public baselineOptions: { text: string; value: string }[] = [
    { text: 'Baseline 0', value: 'baseline0' },
    { text: 'Baseline 1', value: 'baseline1' },
    { text: 'Baseline 2', value: 'baseline2' }
  ];
  public baselineFields: string[] = ['baseline0', 'baseline1', 'baseline2'];
  public fields = { text: 'text', value: 'value' };
  public taskFields: TaskFieldsModel = {
    id: 'TaskID', name: 'TaskName', startDate: 'StartDate', duration: 'Duration', progress: 'Progress', parentID: 'ParentID',
    baselineStartDate: 'BaselineStartDate', baselineEndDate: 'BaselineEndDate', baselineDuration: 'BaselineDuration',
    baselineStartDate1: 'BaselineStartDate1', baselineEndDate1: 'BaselineEndDate1', baselineDuration1: 'BaselineDuration1',
    baselineStartDate2: 'BaselineStartDate2', baselineEndDate2: 'BaselineEndDate2', baselineDuration2: 'BaselineDuration2',
    baselineStartDate3: 'BaselineStartDate3', baselineEndDate3: 'BaselineEndDate3', baselineDuration3: 'BaselineDuration3',
    baselineStartDate4: 'BaselineStartDate4', baselineEndDate4: 'BaselineEndDate4', baselineDuration4: 'BaselineDuration4',
    baselineStartDate5: 'BaselineStartDate5', baselineEndDate5: 'BaselineEndDate5', baselineDuration5: 'BaselineDuration5'
  };

  public onDataBound(): void {
    for (const field of this.baselineFields) {
      this.gantt.showBaseline(field, true);
    }
  }

  public onShowChange(args: MultiSelectChangeEventArgs): void {
    const selected: string[] = args.value as string[];
    for (const field of this.baselineFields) {
      this.gantt.showBaseline(field, selected.indexOf(field) !== -1);
    }
  }

  public onClearChange(args: ChangeEventArgs): void {
    this.gantt.clearBaseline(String(args.value));
  }
}
