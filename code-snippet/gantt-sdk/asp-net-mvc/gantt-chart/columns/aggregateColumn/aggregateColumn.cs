public IActionResult Index()
{
    ViewBag.DataSource = ganttData();
    return View();
}
    public static List<GanttDataSource> GanttData()
    {
        List<GanttDataSource> ganttData = new List<GanttDataSource>();

        // Site Preparation
        GanttDataSource record1 = new GanttDataSource()
        {
            TaskId = 1,
            TaskName = "Site Preparation",
            StartDate = new DateTime(2026, 01, 01),
            Duration = 15,
            Progress = 100,
            Cost = 50000,
            SubTasks = new List<GanttDataSource>()
        };

        record1.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 2,
            TaskName = "Land Survey",
            StartDate = new DateTime(2026, 01, 01),
            Duration = 3,
            Progress = 25,
            Cost = 10000
        });

        record1.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 3,
            TaskName = "Excavation",
            StartDate = new DateTime(2026, 01, 04),
            Duration = 6,
            Progress = 85,
            Cost = 25000
        });

        record1.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 4,
            TaskName = "Site Clearing",
            StartDate = new DateTime(2026, 01, 10),
            Duration = 4,
            Progress = 30,
            Cost = 15000,
            Predecessor = "3FS"
        });

        // Foundation Works
        GanttDataSource record2 = new GanttDataSource()
        {
            TaskId = 5,
            TaskName = "Foundation Works",
            StartDate = new DateTime(2026, 01, 16),
            Duration = 20,
            Progress = 90,
            Cost = 150000,
            SubTasks = new List<GanttDataSource>()
        };

        record2.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 6,
            TaskName = "Footing Construction",
            StartDate = new DateTime(2026, 01, 05),
            Duration = 7,
            Progress = 45,
            Cost = 50000
        });

        record2.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 7,
            TaskName = "Reinforcement Installation",
            StartDate = new DateTime(2026, 01, 23),
            Duration = 5,
            Progress = 80,
            Cost = 40000,
            Predecessor = "6FS"
        });

        record2.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 8,
            TaskName = "Concrete Pouring",
            StartDate = new DateTime(2026, 01, 28),
            Duration = 8,
            Progress = 70,
            Cost = 60000,
            Predecessor = "7FS"
        });

        // Structural Framework
        GanttDataSource record3 = new GanttDataSource()
        {
            TaskId = 9,
            TaskName = "Structural Framework",
            StartDate = new DateTime(2026, 02, 05),
            Duration = 30,
            Progress = 60,
            Cost = 280000,
            SubTasks = new List<GanttDataSource>()
        };

        record3.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 10,
            TaskName = "Ground Floor Columns",
            StartDate = new DateTime(2026, 01, 05),
            Duration = 10,
            Progress = 100,
            Cost = 70000
        });

        record3.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 11,
            TaskName = "First Floor Slab",
            StartDate = new DateTime(2026, 02, 15),
            Duration = 10,
            Progress = 70,
            Cost = 90000,
            Predecessor = "10FS"
        });

        record3.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 12,
            TaskName = "Second Floor Slab",
            StartDate = new DateTime(2026, 02, 25),
            Duration = 10,
            Progress = 20,
            Cost = 120000,
            Predecessor = "11FS"
        });

        // MEP Installation
        GanttDataSource record4 = new GanttDataSource()
        {
            TaskId = 13,
            TaskName = "MEP Installation",
            StartDate = new DateTime(2026, 03, 10),
            Duration = 25,
            Progress = 40,
            Cost = 180000,
            SubTasks = new List<GanttDataSource>()
        };

        record4.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 14,
            TaskName = "Electrical Works",
            StartDate = new DateTime(2026, 01, 16),
            Duration = 8,
            Progress = 60,
            Cost = 60000
        });

        record4.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 15,
            TaskName = "Plumbing Works",
            StartDate = new DateTime(2026, 03, 18),
            Duration = 8,
            Progress = 40,
            Cost = 50000,
            Predecessor = "14FS"
        });

        record4.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 16,
            TaskName = "HVAC Installation",
            StartDate = new DateTime(2026, 03, 26),
            Duration = 9,
            Progress = 20,
            Cost = 70000,
            Predecessor = "15FS"
        });

        // Interior Finishing
        GanttDataSource record5 = new GanttDataSource()
        {
            TaskId = 17,
            TaskName = "Interior Finishing",
            StartDate = new DateTime(2026, 04, 05),
            Duration = 30,
            Progress = 15,
            Cost = 190000,
            SubTasks = new List<GanttDataSource>()
        };

        record5.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 18,
            TaskName = "Wall Finishing",
            StartDate = new DateTime(2026, 02, 09),
            Duration = 10,
            Progress = 20,
            Cost = 60000
        });

        record5.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 19,
            TaskName = "Flooring",
            StartDate = new DateTime(2026, 04, 15),
            Duration = 10,
            Progress = 10,
            Cost = 70000,
            Predecessor = "18FS"
        });

        record5.SubTasks.Add(new GanttDataSource()
        {
            TaskId = 20,
            TaskName = "Painting Works",
            StartDate = new DateTime(2026, 04, 25),
            Duration = 10,
            Progress = 0,
            Cost = 60000,
            Predecessor = "19FS"
        });

        ganttData.Add(record1);
        ganttData.Add(record2);
        ganttData.Add(record3);
        ganttData.Add(record4);
        ganttData.Add(record5);

        return ganttData;
    }
		
    public class GanttDataSource
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int? Duration { get; set; }
        public int Progress { get; set; }
        public double Cost { get; set; }
        public string Predecessor { get; set; }
        public List<GanttDataSource> SubTasks { get; set; }
        
    }