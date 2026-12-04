public IActionResult Index()
{
    ViewBag.DataSource = ganttData();
    return View();
}
    public static List<GanttDataSource> GanttData()
    {
        List<GanttDataSource> data = new List<GanttDataSource>();

        // Land Acquisition & Approvals
        GanttDataSource record1 = new GanttDataSource()
        {
            TaskId = 1,
            TaskName = "Land Acquisition & Approvals",
            StartDate = new DateTime(2026, 1, 1),
            EndDate = new DateTime(2026, 1, 15),
            Duration = 11,
            Progress = 100,
            PlannedBudget = 1500000,
            ActualCost = 1400000,
            SubTasks = new List<GanttDataSource>()
        };

        record1.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 2,
            TaskName = "Site Survey",
            StartDate = new DateTime(2026, 1, 1),
            EndDate = new DateTime(2026, 1, 3),
            Duration = 3,
            Progress = 58,
            PlannedBudget = 250000,
            ActualCost = 220000
        });

        record1.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 3,
            TaskName = "Environmental Clearance",
            StartDate = new DateTime(2026, 1, 6),
            EndDate = new DateTime(2026, 1, 10),
            Duration = 5,
            Progress = 26,
            PlannedBudget = 500000,
            ActualCost = 480000,
            Predecessor = "2FS"
        });

        record1.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 4,
            TaskName = "Land Registration",
            StartDate = new DateTime(2026, 1, 13),
            EndDate = new DateTime(2026, 1, 15),
            Duration = 3,
            Progress = 70,
            PlannedBudget = 750000,
            ActualCost = 700000,
            Predecessor = "3FS"
        });

        // Factory Infrastructure Development
        GanttDataSource record2 = new GanttDataSource()
        {
            TaskId = 5,
            TaskName = "Factory Infrastructure Development",
            StartDate = new DateTime(2026, 1, 16),
            EndDate = new DateTime(2026, 2, 17),
            Duration = 23,
            Progress = 60,
            PlannedBudget = 4000000,
            ActualCost = 3500000,
            SubTasks = new List<GanttDataSource>()
        };

        record2.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 6,
            TaskName = "Site Preparation",
            StartDate = new DateTime(2026, 1, 5),
            EndDate = new DateTime(2026, 1, 20),
            Duration = 5,
            Progress = 30,
            PlannedBudget = 500000,
            ActualCost = 450000
        });

        record2.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 7,
            TaskName = "Foundation Construction",
            StartDate = new DateTime(2026, 1, 21),
            EndDate = new DateTime(2026, 1, 27),
            Duration = 5,
            Progress = 90,
            PlannedBudget = 950000,
            ActualCost = 820000,
            Predecessor = "6FS"
        });

        record2.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 8,
            TaskName = "Structural Framework",
            StartDate = new DateTime(2026, 1, 28),
            EndDate = new DateTime(2026, 2, 3),
            Duration = 5,
            Progress = 75,
            PlannedBudget = 1200000,
            ActualCost = 1100000,
            Predecessor = "7FS"
        });

        record2.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 9,
            TaskName = "Roofing Installation",
            StartDate = new DateTime(2026, 2, 4),
            EndDate = new DateTime(2026, 2, 10),
            Duration = 5,
            Progress = 60,
            PlannedBudget = 650000,
            ActualCost = 580000,
            Predecessor = "8FS"
        });

        record2.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 10,
            TaskName = "Interior Utilities Setup",
            StartDate = new DateTime(2026, 2, 11),
            EndDate = new DateTime(2026, 2, 17),
            Duration = 5,
            Progress = 35,
            PlannedBudget = 700000,
            ActualCost = 550000,
            Predecessor = "9FS"
        });

        // Battery Production Facility
        GanttDataSource record3 = new GanttDataSource()
        {
            TaskId = 11,
            TaskName = "Battery Production Facility",
            StartDate = new DateTime(2026, 2, 18),
            EndDate = new DateTime(2026, 3, 11),
            Duration = 16,
            Progress = 60,
            PlannedBudget = 2500000,
            ActualCost = 2100000,
            SubTasks = new List<GanttDataSource>()
        };

        record3.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 12,
            TaskName = "Cell Manufacturing Area",
            StartDate = new DateTime(2026, 1, 9),
            EndDate = new DateTime(2026, 1, 11),
            Duration = 3,
            Progress = 100,
            PlannedBudget = 700000,
            ActualCost = 650000
        });

        record3.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 13,
            TaskName = "Battery Pack Assembly Line",
            StartDate = new DateTime(2026, 2, 23),
            EndDate = new DateTime(2026, 2, 27),
            Duration = 5,
            Progress = 80,
            PlannedBudget = 800000,
            ActualCost = 700000,
            Predecessor = "12FS"
        });

        record3.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 14,
            TaskName = "Thermal Testing Lab",
            StartDate = new DateTime(2026, 2, 28),
            EndDate = new DateTime(2026, 3, 4),
            Duration = 3,
            Progress = 40,
            PlannedBudget = 500000,
            ActualCost = 380000,
            Predecessor = "13FS"
        });

        record3.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 15,
            TaskName = "Quality Validation Center",
            StartDate = new DateTime(2026, 3, 5),
            EndDate = new DateTime(2026, 3, 11),
            Duration = 5,
            Progress = 20,
            PlannedBudget = 500000,
            ActualCost = 370000,
            Predecessor = "14FS"
        });

        // Vehicle Assembly Line Setup
        GanttDataSource record4 = new GanttDataSource()
        {
            TaskId = 16,
            TaskName = "Vehicle Assembly Line Setup",
            StartDate = new DateTime(2026, 3, 12),
            EndDate = new DateTime(2026, 4, 1),
            Duration = 15,
            Progress = 45,
            PlannedBudget = 2800000,
            ActualCost = 2300000,
            SubTasks = new List<GanttDataSource>()
        };

        record4.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 17,
            TaskName = "Equipment Procurement",
            StartDate = new DateTime(2026, 1, 19),
            EndDate = new DateTime(2026, 1, 21),
            Duration = 3,
            Progress = 100,
            PlannedBudget = 750000,
            ActualCost = 700000
        });

        record4.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 18,
            TaskName = "Robotic Arm Installation",
            StartDate = new DateTime(2026, 3, 17),
            EndDate = new DateTime(2026, 3, 21),
            Duration = 5,
            Progress = 70,
            PlannedBudget = 650000,
            ActualCost = 550000,
            Predecessor = "17FS"
        });

        record4.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 19,
            TaskName = "Conveyor System Integration",
            StartDate = new DateTime(2026, 3, 22),
            EndDate = new DateTime(2026, 3, 26),
            Duration = 5,
            Progress = 50,
            PlannedBudget = 500000,
            ActualCost = 420000,
            Predecessor = "18FS"
        });

        record4.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 20,
            TaskName = "Paint Shop Setup",
            StartDate = new DateTime(2026, 3, 27),
            EndDate = new DateTime(2026, 3, 29),
            Duration = 3,
            Progress = 20,
            PlannedBudget = 450000,
            ActualCost = 300000,
            Predecessor = "19FS"
        });

        record4.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 21,
            TaskName = "Calibration & Dry Run",
            StartDate = new DateTime(2026, 3, 30),
            EndDate = new DateTime(2026, 4, 1),
            Duration = 3,
            Progress = 10,
            PlannedBudget = 450000,
            ActualCost = 330000,
            Predecessor = "20FS"
        });

        // Workforce Onboarding
        GanttDataSource record5 = new GanttDataSource()
        {
            TaskId = 22,
            TaskName = "Workforce Onboarding",
            StartDate = new DateTime(2026, 4, 2),
            EndDate = new DateTime(2026, 4, 22),
            Duration = 15,
            Progress = 60,
            PlannedBudget = 700000,
            ActualCost = 600000,
            SubTasks = new List<GanttDataSource>()
        };

        record5.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 23,
            TaskName = "Recruitment & Technical Training",
            StartDate = new DateTime(2026, 1, 28),
            EndDate = new DateTime(2026, 2, 5),
            Duration = 7,
            Progress = 70,
            PlannedBudget = 400000,
            ActualCost = 340000
        });

        record5.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 24,
            TaskName = "Production Line Certification",
            StartDate = new DateTime(2026, 4, 13),
            EndDate = new DateTime(2026, 4, 22),
            Duration = 8,
            Progress = 50,
            PlannedBudget = 300000,
            ActualCost = 260000,
            Predecessor = "23FS"
        });

        data.Add(record1);
        data.Add(record2);
        data.Add(record3);
        data.Add(record4);
        data.Add(record5);

        return data;
    }
		
    public class GanttDataSource
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int? Duration { get; set; }
        public int Progress { get; set; }
        public double PlannedBudget { get; set; }
        public double ActualCost { get; set; }
        public string Predecessor { get; set; }
        public List<GanttDataSource> SubTasks { get; set; }
        
    }