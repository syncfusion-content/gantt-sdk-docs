using Microsoft.AspNetCore.Mvc.RazorPages;

namespace CoreSamples.Pages
{
    public class IndexModel : PageModel
    {
        public List<GanttDataSource> GanttDataSourceCollection { get; set; }

        public void OnGet()
        {
            GanttDataSourceCollection = GetTaskCollection();
        }

        private List<GanttDataSource> GetTaskCollection()
        {
            return new List<GanttDataSource>()
            {
                new GanttDataSource
                {
                    TaskID = 1,
                    TaskName = "Project planning",
                    StartDate = new DateTime(2025, 4, 2),
                    Duration = 10,
                    Progress = 40
                },
                new GanttDataSource
                {
                    TaskID = 2,
                    TaskName = "Requirements gathering",
                    StartDate = new DateTime(2025, 4, 2),
                    Duration = 3,
                    Progress = 50,
                    ParentId = 1,
                    Inactive = false
                },
                new GanttDataSource
                {
                    TaskID = 3,
                    TaskName = "Stakeholder interviews",
                    StartDate = new DateTime(2025, 4, 7),
                    Duration = 2,
                    Progress = 30,
                    ParentId = 1,
                    Inactive = true
                },
                new GanttDataSource
                {
                    TaskID = 4,
                    TaskName = "Plan approval",
                    StartDate = new DateTime(2025, 4, 9),
                    Duration = 0,
                    Progress = 100,
                    ParentId = 1,
                    Inactive = false
                },
                new GanttDataSource
                {
                    TaskID = 5,
                    TaskName = "Design phase",
                    StartDate = new DateTime(2025, 4, 10),
                    Duration = 10,
                    Progress = 20,
                    Inactive = false
                },
                new GanttDataSource
                {
                    TaskID = 6,
                    TaskName = "UI design",
                    StartDate = new DateTime(2025, 4, 10),
                    Duration = 5,
                    Progress = 50,
                    ParentId = 5,
                    Inactive = true
                },
                new GanttDataSource
                {
                    TaskID = 7,
                    TaskName = "Create wireframes",
                    StartDate = new DateTime(2025, 4, 3),
                    Duration = 2,
                    Progress = 80,
                    ParentId = 6,
                    Inactive = false
                },
                new GanttDataSource
                {
                    TaskID = 8,
                    TaskName = "Review wireframes",
                    StartDate = new DateTime(2025, 4, 14),
                    Duration = 2,
                    Progress = 25,
                    ParentId = 6,
                    Inactive = true
                },
                new GanttDataSource
                {
                    TaskID = 9,
                    TaskName = "Build prototype",
                    StartDate = new DateTime(2025, 4, 15),
                    Duration = 4,
                    Progress = 10,
                    ParentId = 5,
                    Inactive = false
                },
                new GanttDataSource
                {
                    TaskID = 10,
                    TaskName = "Development",
                    StartDate = new DateTime(2025, 4, 20),
                    Duration = 10,
                    Progress = 30,
                    Inactive = true
                },
                new GanttDataSource
                {
                    TaskID = 11,
                    TaskName = "Frontend implementation",
                    StartDate = new DateTime(2025, 4, 6),
                    Duration = 5,
                    Progress = 60,
                    ParentId = 10,
                    Inactive = false
                },
                new GanttDataSource
                {
                    TaskID = 12,
                    TaskName = "Backend implementation",
                    StartDate = new DateTime(2025, 4, 20),
                    Duration = 5,
                    Progress = 35,
                    ParentId = 10,
                    Inactive = true
                },
                new GanttDataSource
                {
                    TaskID = 13,
                    TaskName = "Testing",
                    StartDate = new DateTime(2025, 4, 1),
                    Duration = 5,
                    Progress = 0,
                    Inactive = false
                },
                new GanttDataSource
                {
                    TaskID = 14,
                    TaskName = "Functional testing",
                    StartDate = new DateTime(2025, 4, 1),
                    Duration = 3,
                    Progress = 40,
                    ParentId = 13,
                    Inactive = true
                },
                new GanttDataSource
                {
                    TaskID = 15,
                    TaskName = "Regression testing",
                    StartDate = new DateTime(2025, 4, 4),
                    Duration = 2,
                    Progress = 90,
                    ParentId = 13,
                    Inactive = false
                }
            };
        }
    }

    public class GanttDataSource
    {
        public int TaskID { get; set; }
        public string TaskName { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public int? Duration { get; set; }
        public int? Progress { get; set; }
        public int? ParentId { get; set; }
        public double? Cost { get; set; }
        public string Predecessor { get; set; }
        public bool Inactive { get; set; }
    }
}