/**
 * TreeGrid DataSource
 */
export let GanttData: Object[] = [
    // Site Preparation
    {
        TaskID: 1,
        TaskName: 'Site Preparation',
        StartDate: new Date('01/01/2026'),
        Duration: 15,
        Progress: 100,
        Cost: 50000
    },
    {
        TaskID: 2,
        ParentID: 1,
        TaskName: 'Land Survey',
        StartDate: new Date('01/01/2026'),
        Duration: 3,
        Progress: 25,
        Cost: 10000
    },
    {
        TaskID: 3,
        ParentID: 1,
        TaskName: 'Excavation',
        StartDate: new Date('01/04/2026'),
        Duration: 6,
        Progress: 85,
        Cost: 25000
    },
    {
        TaskID: 4,
        ParentID: 1,
        TaskName: 'Site Clearing',
        StartDate: new Date('01/10/2026'),
        Duration: 4,
        Progress: 30,
        Cost: 15000,
        Predecessor: '3FS'
    },

    // Foundation Works
    {
        TaskID: 5,
        TaskName: 'Foundation Works',
        StartDate: new Date('01/16/2026'),
        Duration: 20,
        Progress: 90,
        Cost: 150000
    },
    {
        TaskID: 6,
        ParentID: 5,
        TaskName: 'Footing Construction',
        StartDate: new Date('01/05/2026'),
        Duration: 7,
        Progress: 45,
        Cost: 50000
    },
    {
        TaskID: 7,
        ParentID: 5,
        TaskName: 'Reinforcement Installation',
        StartDate: new Date('01/23/2026'),
        Duration: 5,
        Progress: 80,
        Cost: 40000,
        Predecessor: '6FS'
    },
    {
        TaskID: 8,
        ParentID: 5,
        TaskName: 'Concrete Pouring',
        StartDate: new Date('01/28/2026'),
        Duration: 8,
        Progress: 70,
        Cost: 60000,
        Predecessor: '7FS'
    },

    // Structural Framework
    {
        TaskID: 9,
        TaskName: 'Structural Framework',
        StartDate: new Date('02/05/2026'),
        Duration: 30,
        Progress: 60,
        Cost: 280000
    },
    {
        TaskID: 10,
        ParentID: 9,
        TaskName: 'Ground Floor Columns',
        StartDate: new Date('01/05/2026'),
        Duration: 10,
        Progress: 100,
        Cost: 70000
    },
    {
        TaskID: 11,
        ParentID: 9,
        TaskName: 'First Floor Slab',
        StartDate: new Date('02/15/2026'),
        Duration: 10,
        Progress: 70,
        Cost: 90000,
        Predecessor: '10FS'
    },
    {
        TaskID: 12,
        ParentID: 9,
        TaskName: 'Second Floor Slab',
        StartDate: new Date('02/25/2026'),
        Duration: 10,
        Progress: 20,
        Cost: 120000,
        Predecessor: '11FS'
    },

    // MEP Installation
    {
        TaskID: 13,
        TaskName: 'MEP Installation',
        StartDate: new Date('03/10/2026'),
        Duration: 25,
        Progress: 40,
        Cost: 180000
    },
    {
        TaskID: 14,
        ParentID: 13,
        TaskName: 'Electrical Works',
        StartDate: new Date('01/16/2026'),
        Duration: 8,
        Progress: 60,
        Cost: 60000
    },
    {
        TaskID: 15,
        ParentID: 13,
        TaskName: 'Plumbing Works',
        StartDate: new Date('03/18/2026'),
        Duration: 8,
        Progress: 40,
        Cost: 50000,
        Predecessor: '14FS'
    },
    {
        TaskID: 16,
        ParentID: 13,
        TaskName: 'HVAC Installation',
        StartDate: new Date('03/26/2026'),
        Duration: 9,
        Progress: 20,
        Cost: 70000,
        Predecessor: '15FS'
    },

    // Interior Finishing
    {
        TaskID: 17,
        TaskName: 'Interior Finishing',
        StartDate: new Date('04/05/2026'),
        Duration: 30,
        Progress: 15,
        Cost: 190000
    },
    {
        TaskID: 18,
        ParentID: 17,
        TaskName: 'Wall Finishing',
        StartDate: new Date('02/09/2026'),
        Duration: 10,
        Progress: 20,
        Cost: 60000
    },
    {
        TaskID: 19,
        ParentID: 17,
        TaskName: 'Flooring',
        StartDate: new Date('04/15/2026'),
        Duration: 10,
        Progress: 10,
        Cost: 70000,
        Predecessor: '18FS'
    },
    {
        TaskID: 20,
        ParentID: 17,
        TaskName: 'Painting Works',
        StartDate: new Date('04/25/2026'),
        Duration: 10,
        Progress: 0,
        Cost: 60000,
        Predecessor: '19FS'
    }
];
