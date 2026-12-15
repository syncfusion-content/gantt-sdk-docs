public IActionResult Index()
{
    ViewBag.DataSource = ganttData();
    return View();
}
public static List<GanttDataSource> GanttData()
{
    List<GanttDataSource> data = new List<GanttDataSource>();

    // Project Planning
    GanttDataSource record1 = new GanttDataSource()
    {
        TaskId = 1,
        TaskName = "Project planning",
        StartDate = new DateTime(2025, 4, 2),
        Duration = 10,
        Progress = 40,
        SubTasks = new List<GanttDataSource>()
    };

    record1.SubTasks.Add(new GanttDataSource()
    {
        TaskId = 2,
        TaskName = "Requirements gathering",
        StartDate = new DateTime(2025, 4, 2),
        Duration = 3,
        Progress = 50,
        Inactive = false
    });

    record1.SubTasks.Add(new GanttDataSource()
    {
        TaskId = 3,
        TaskName = "Stakeholder interviews",
        StartDate = new DateTime(2025, 4, 7),
        Duration = 2,
        Progress = 30,
        Inactive = true
    });

    record1.SubTasks.Add(new GanttDataSource()
    {
        TaskId = 4,
        TaskName = "Plan approval",
        StartDate = new DateTime(2025, 4, 9),
        Duration = 0,
        Progress = 100,
        Inactive = false
    });

    // Design Phase
    GanttDataSource record2 = new GanttDataSource()
    {
        TaskId = 5,
        TaskName = "Design phase",
        StartDate = new DateTime(2025, 4, 10),
        Duration = 10,
        Progress = 20,
        Inactive = false,
        SubTasks = new List<GanttDataSource>()
    };

    GanttDataSource uiDesign = new GanttDataSource()
    {
        TaskId = 6,
        TaskName = "UI design",
        StartDate = new DateTime(2025, 4, 10),
        Duration = 5,
        Progress = 50,
        Inactive = true,
        SubTasks = new List<GanttDataSource>()
    };

    uiDesign.SubTasks.Add(new GanttDataSource()
    {
        TaskId = 7,
        TaskName = "Create wireframes",
        StartDate = new DateTime(2025, 4, 3),
        Duration = 2,
        Progress = 80,
        Inactive = false
    });

    uiDesign.SubTasks.Add(new GanttDataSource()
    {
        TaskId = 8,
        TaskName = "Review wireframes",
        StartDate = new DateTime(2025, 4, 14),
        Duration = 2,
        Progress = 25,
        Inactive = true
    });

    record2.SubTasks.Add(uiDesign);

    record2.SubTasks.Add(new GanttDataSource()
    {
        TaskId = 9,
        TaskName = "Build prototype",
        StartDate = new DateTime(2025, 4, 15),
        Duration = 4,
        Progress = 10,
        Inactive = false
    });

    // Development
    GanttDataSource record3 = new GanttDataSource()
    {
        TaskId = 10,
        TaskName = "Development",
        StartDate = new DateTime(2025, 4, 20),
        Duration = 10,
        Progress = 30,
        Inactive = true,
        SubTasks = new List<GanttDataSource>()
    };

    record3.SubTasks.Add(new GanttDataSource()
    {
        TaskId = 11,
        TaskName = "Frontend implementation",
        StartDate = new DateTime(2025, 4, 6),
        Duration = 5,
        Progress = 60,
        Inactive = false
    });

    record3.SubTasks.Add(new GanttDataSource()
    {
        TaskId = 12,
        TaskName = "Backend implementation",
        StartDate = new DateTime(2025, 4, 20),
        Duration = 5,
        Progress = 35,
        Inactive = true
    });

    // Testing
    GanttDataSource record4 = new GanttDataSource()
    {
        TaskId = 13,
        TaskName = "Testing",
        StartDate = new DateTime(2025, 4, 1),
        Duration = 5,
        Progress = 0,
        Inactive = false,
        SubTasks = new List<GanttDataSource>()
    };

    record4.SubTasks.Add(new GanttDataSource()
    {
        TaskId = 14,
        TaskName = "Functional testing",
        StartDate = new DateTime(2025, 4, 1),
        Duration = 3,
        Progress = 40,
        Inactive = true
    });

    record4.SubTasks.Add(new GanttDataSource()
    {
        TaskId = 15,
        TaskName = "Regression testing",
        StartDate = new DateTime(2025, 4, 4),
        Duration = 2,
        Progress = 90,
        Inactive = false
    });

    data.Add(record1);
    data.Add(record2);
    data.Add(record3);
    data.Add(record4);

    return data;
}

public class GanttDataSource
{
    public int TaskId { get; set; }
    public string TaskName { get; set; }
    public DateTime StartDate { get; set; }
    public int? Duration { get; set; }
    public int Progress { get; set; }
    public bool Inactive { get; set; }
    public List<GanttDataSource> SubTasks { get; set; }
}