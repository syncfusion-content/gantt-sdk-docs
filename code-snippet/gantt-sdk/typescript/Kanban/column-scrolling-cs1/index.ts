import { Kanban } from '@syncfusion/ej2-kanban';
import { kanbanData } from './datasource.ts';
const kanban = new Kanban({
    dataSource: kanbanData,
    keyField: 'Status',
    allowColumnScroll: true,
    columns: [
        { headerText: 'Backlog', keyField: 'Open' },
        { headerText: 'In Progress', keyField: 'InProgress' },
        { headerText: 'Review', keyField: 'Review' },
        { headerText: 'Testing', keyField: 'Testing' },
        { headerText: 'Done', keyField: 'Close' }
    ],
    cardSettings: {
        contentField: 'Summary',
        headerField: 'Id'
    }
});

kanban.appendTo('#Kanban');