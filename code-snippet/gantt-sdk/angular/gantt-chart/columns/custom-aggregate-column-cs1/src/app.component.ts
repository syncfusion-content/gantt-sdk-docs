import { Component, ViewEncapsulation, ViewChild, OnInit } from '@angular/core';
import { GanttModule, GanttComponent, AggregateService, EditService, ToolbarService, PdfExportService, SortService, FilterService } from '@syncfusion/ej2-angular-gantt';
import { GanttData } from './data';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GanttModule],
  providers: [AggregateService, EditService, ToolbarService, PdfExportService, SortService, FilterService],
  template: `
    <ejs-gantt #gantt id="ganttChart" height="640px" [dataSource]="data" [aggregates]= "aggregates" [editSettings]="editSettings" [taskFields]="taskSettings" [toolbar]="toolbar" [treeColumnIndex]="1" [splitterSettings]="splitterSettings" [labelSettings]="labelSettings" [projectStartDate]="projectStartDate" [projectEndDate]="projectEndDate" (toolbarClick)="toolbarClick($event)" [allowSorting]="true" [allowFiltering]="true" [allowPdfExport]="true">
      <e-columns>
        <e-column field="TaskID" width="80"></e-column>
        <e-column field="TaskName" headerText="Task Name" width="240"></e-column>
        <e-column field="PlannedBudget" headerText="Planned Budget" format="C0" width="170"></e-column>
        <e-column field="ActualCost" headerText="Actual Cost" format="C0" width="170"></e-column>
        <e-column field="StartDate" headerText="Start Date"></e-column>
        <e-column field="Duration" headerText="Duration"></e-column>
        <e-column field="Progress" headerText="Progress"></e-column>
      </e-columns>
    </ejs-gantt>`,
  encapsulation: ViewEncapsulation.None
})

export class AppComponent implements OnInit {
  @ViewChild('gantt', { static: true }) public ganttInstance?: GanttComponent;
  public data: object[] = [];
  public taskSettings: object = {};
  public splitterSettings: object = {};
  public labelSettings: object;
  public projectStartDate: Date;
  public projectEndDate: Date;
  public editSettings: object;
  public toolbar: string[];
  public aggregates: object[] =[];

  ngOnInit(): void {
    this.data = GanttData;
    this.taskSettings = {
      id: 'TaskID',
      name: 'TaskName',
      parentID: 'ParentID',
      startDate: 'StartDate',
      duration: 'Duration',
      progress: 'Progress',
      dependency: 'Predecessor'
    };
    this.aggregates = [
      // First summary row
      {
        showChildSummary: true,
        columns: [
          {
            field: 'PlannedBudget',
            columnName: 'PlannedBudget',
            type: 'Sum',
            format: 'C0',
            footerTemplate: 'Planned: $${Sum}'
          },
          {
            field: 'ActualCost',
            columnName: 'ActualCost',
            type: 'Sum',
            format: 'C0',
            footerTemplate: 'Actual: $${Sum}'
          }
        ]
      },
      // Second summary row
      {
        showChildSummary: true,
        columns: [
          {
          field: 'ActualCost',
          columnName: 'ActualCost',
          type: 'Custom',
          customAggregate: this.budgetUtilizationAggregate,
          footerTemplate: 'Utilization: ${Custom}%'
          }
        ]
      }
    ];
    this.editSettings = {
      allowAdding: true,
      allowEditing: true,
      allowDeleting: true,
      allowTaskbarEditing: true,
      showDeleteConfirmDialog: true
    };
    this.toolbar= ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'];
    this.labelSettings = {
      taskLabel: 'Progress',
      rightLabel: 'TaskName'
    };
    this.projectStartDate= new Date('12/30/2025');
    this.projectEndDate= new Date('05/30/2026');
    this.splitterSettings = {
      position: "40%"
    };
  }
  public toolbarClick(args: ClickEventArgs): void {
    if (args.item.id === 'ganttChart_pdfexport') {
      this.ganttInstance?.pdfExport();
    }
  }

  public budgetUtilizationAggregate(data: any) {
    const records = data.result || data;
    let plannedBudget = 0;
    let actualCost = 0;
    for (let i = 0; i < records.length; i++) {
      if (records[i].isSummaryRow) {
        continue;
      }
      plannedBudget += records[i].PlannedBudget || 0;
      actualCost += records[i].ActualCost || 0;
    }
    return plannedBudget > 0
      ? ((actualCost / plannedBudget) * 100).toFixed(1)
      : '0.0';
  }
}
