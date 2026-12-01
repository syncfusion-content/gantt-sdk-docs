/**
 * TreeGrid DataSource
 */
export let GanttData: Object[] = [
    // Land Acquisition & Approvals
    {
        TaskID: 1,
        TaskName: 'Land Acquisition & Approvals',
        StartDate: new Date('01/01/2026'),
        EndDate: new Date('01/15/2026'),
        Duration: 11,
        Progress: 100,
        PlannedBudget: 1500000,
        ActualCost: 1400000
    },
    {
        TaskID: 2,
        ParentID: 1,
        TaskName: 'Site Survey',
        StartDate: new Date('01/01/2026'),
        EndDate: new Date('01/03/2026'),
        Duration: 3,
        Progress: 58,
        PlannedBudget: 250000,
        ActualCost: 220000
    },
    {
        TaskID: 3,
        ParentID: 1,
        TaskName: 'Environmental Clearance',
        StartDate: new Date('01/06/2026'),
        EndDate: new Date('01/10/2026'),
        Duration: 5,
        Progress: 26,
        PlannedBudget: 500000,
        ActualCost: 480000,
        Predecessor: '2FS'
    },
    {
        TaskID: 4,
        ParentID: 1,
        TaskName: 'Land Registration',
        StartDate: new Date('01/13/2026'),
        EndDate: new Date('01/15/2026'),
        Duration: 3,
        Progress: 70,
        PlannedBudget: 750000,
        ActualCost: 700000,
        Predecessor: '3FS'
    },

    // Factory Infrastructure Development
    {
        TaskID: 5,
        TaskName: 'Factory Infrastructure Development',
        StartDate: new Date('01/16/2026'),
        EndDate: new Date('02/17/2026'),
        Duration: 23,
        Progress: 60,
        PlannedBudget: 4000000,
        ActualCost: 3500000
    },
    {
        TaskID: 6,
        ParentID: 5,
        TaskName: 'Site Preparation',
        StartDate: new Date('01/05/2026'),
        EndDate: new Date('01/20/2026'),
        Duration: 5,
        Progress: 30,
        PlannedBudget: 500000,
        ActualCost: 450000
    },
    {
        TaskID: 7,
        ParentID: 5,
        TaskName: 'Foundation Construction',
        StartDate: new Date('01/21/2026'),
        EndDate: new Date('01/27/2026'),
        Duration: 5,
        Progress: 90,
        PlannedBudget: 950000,
        ActualCost: 820000,
        Predecessor: '6FS'
    },
    {
        TaskID: 8,
        ParentID: 5,
        TaskName: 'Structural Framework',
        StartDate: new Date('01/28/2026'),
        EndDate: new Date('02/03/2026'),
        Duration: 5,
        Progress: 75,
        PlannedBudget: 1200000,
        ActualCost: 1100000,
        Predecessor: '7FS'
    },
    {
        TaskID: 9,
        ParentID: 5,
        TaskName: 'Roofing Installation',
        StartDate: new Date('02/04/2026'),
        EndDate: new Date('02/10/2026'),
        Duration: 5,
        Progress: 60,
        PlannedBudget: 650000,
        ActualCost: 580000,
        Predecessor: '8FS'
    },
    {
        TaskID: 10,
        ParentID: 5,
        TaskName: 'Interior Utilities Setup',
        StartDate: new Date('02/11/2026'),
        EndDate: new Date('02/17/2026'),
        Duration: 5,
        Progress: 35,
        PlannedBudget: 700000,
        ActualCost: 550000,
        Predecessor: '9FS'
    },

    // Battery Production Facility
    {
        TaskID: 11,
        TaskName: 'Battery Production Facility',
        StartDate: new Date('02/18/2026'),
        EndDate: new Date('03/11/2026'),
        Duration: 16,
        Progress: 60,
        PlannedBudget: 2500000,
        ActualCost: 2100000
    },
    {
        TaskID: 12,
        ParentID: 11,
        TaskName: 'Cell Manufacturing Area',
        StartDate: new Date('01/09/2026'),
        EndDate: new Date('01/11/2026'),
        Duration: 3,
        Progress: 100,
        PlannedBudget: 700000,
        ActualCost: 650000
    },
    {
        TaskID: 13,
        ParentID: 11,
        TaskName: 'Battery Pack Assembly Line',
        StartDate: new Date('02/23/2026'),
        EndDate: new Date('02/27/2026'),
        Duration: 5,
        Progress: 80,
        PlannedBudget: 800000,
        ActualCost: 700000,
        Predecessor: '12FS'
    },
    {
        TaskID: 14,
        ParentID: 11,
        TaskName: 'Thermal Testing Lab',
        StartDate: new Date('02/28/2026'),
        EndDate: new Date('03/04/2026'),
        Duration: 3,
        Progress: 40,
        PlannedBudget: 500000,
        ActualCost: 380000,
        Predecessor: '13FS'
    },
    {
        TaskID: 15,
        ParentID: 11,
        TaskName: 'Quality Validation Center',
        StartDate: new Date('03/05/2026'),
        EndDate: new Date('03/11/2026'),
        Duration: 5,
        Progress: 20,
        PlannedBudget: 500000,
        ActualCost: 370000,
        Predecessor: '14FS'
    },

    // Vehicle Assembly Line Setup
    {
        TaskID: 16,
        TaskName: 'Vehicle Assembly Line Setup',
        StartDate: new Date('03/12/2026'),
        EndDate: new Date('04/01/2026'),
        Duration: 15,
        Progress: 45,
        PlannedBudget: 2800000,
        ActualCost: 2300000
    },
    {
        TaskID: 17,
        ParentID: 16,
        TaskName: 'Equipment Procurement',
        StartDate: new Date('01/19/2026'),
        EndDate: new Date('01/21/2026'),
        Duration: 3,
        Progress: 100,
        PlannedBudget: 750000,
        ActualCost: 700000
    },
    {
        TaskID: 18,
        ParentID: 16,
        TaskName: 'Robotic Arm Installation',
        StartDate: new Date('03/17/2026'),
        EndDate: new Date('03/21/2026'),
        Duration: 5,
        Progress: 70,
        PlannedBudget: 650000,
        ActualCost: 550000,
        Predecessor: '17FS'
    },
    {
        TaskID: 19,
        ParentID: 16,
        TaskName: 'Conveyor System Integration',
        StartDate: new Date('03/22/2026'),
        EndDate: new Date('03/26/2026'),
        Duration: 5,
        Progress: 50,
        PlannedBudget: 500000,
        ActualCost: 420000,
        Predecessor: '18FS'
    },
    {
        TaskID: 20,
        ParentID: 16,
        TaskName: 'Paint Shop Setup',
        StartDate: new Date('03/27/2026'),
        EndDate: new Date('03/29/2026'),
        Duration: 3,
        Progress: 20,
        PlannedBudget: 450000,
        ActualCost: 300000,
        Predecessor: '19FS'
    },
    {
        TaskID: 21,
        ParentID: 16,
        TaskName: 'Calibration & Dry Run',
        StartDate: new Date('03/30/2026'),
        EndDate: new Date('04/01/2026'),
        Duration: 3,
        Progress: 10,
        PlannedBudget: 450000,
        ActualCost: 330000,
        Predecessor: '20FS'
    },

    // Workforce Onboarding
    {
        TaskID: 22,
        TaskName: 'Workforce Onboarding',
        StartDate: new Date('04/02/2026'),
        EndDate: new Date('04/22/2026'),
        Duration: 15,
        Progress: 60,
        PlannedBudget: 700000,
        ActualCost: 600000
    },
    {
        TaskID: 23,
        ParentID: 22,
        TaskName: 'Recruitment & Technical Training',
        StartDate: new Date('01/28/2026'),
        EndDate: new Date('02/05/2026'),
        Duration: 7,
        Progress: 70,
        PlannedBudget: 400000,
        ActualCost: 340000
    },
    {
        TaskID: 24,
        ParentID: 22,
        TaskName: 'Production Line Certification',
        StartDate: new Date('04/13/2026'),
        EndDate: new Date('04/22/2026'),
        Duration: 8,
        Progress: 50,
        PlannedBudget: 300000,
        ActualCost: 260000,
        Predecessor: '23FS'
    }
];
