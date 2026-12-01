using Microsoft.AspNetCore.Mvc.RazorPages;

namespace CoreSamples.Pages
{
    public class IndexModel : PageModel
    {
        public List<GanttDataSource> GanttDataSourceCollection { get; set; }

        public void OnGet()
        {
            GanttDataSourceCollection = new List<GanttDataSource>
            {
                new GanttDataSource { TaskId = 1, TaskName = "Planning Phase", StartDate = new DateTime(2026, 1, 1), Duration = 7 },
                new GanttDataSource { TaskId = 2, TaskName = "Requirements Analysis", StartDate = new DateTime(2026, 1, 1), Duration = 3, Progress = 100, ParentId = 1 },
                new GanttDataSource { TaskId = 3, TaskName = "Business Review", StartDate = new DateTime(2026, 1, 1), Duration = 4, Progress = 90, ParentId = 1 },
                new GanttDataSource { TaskId = 4, TaskName = "UI Design", StartDate = new DateTime(2026, 1, 1), Duration = 3, Progress = 75, ParentId = 1 },
                new GanttDataSource { TaskId = 5, TaskName = "Feasibility Study", StartDate = new DateTime(2026, 1, 4), Duration = 3, Progress = 60, ParentId = 1 },
                new GanttDataSource { TaskId = 6, TaskName = "Project Approval", StartDate = new DateTime(2026, 1, 1), Duration = 2, Progress = 40, ParentId = 1 },
                new GanttDataSource { TaskId = 7, TaskName = "Execution Phase", StartDate = new DateTime(2026, 1, 5), Duration = 8 },
                new GanttDataSource { TaskId = 8, TaskName = "Backend Development", StartDate = new DateTime(2026, 1, 6), Duration = 5, Progress = 55, ParentId = 7 },
                new GanttDataSource { TaskId = 9, TaskName = "Frontend Development", StartDate = new DateTime(2026, 1, 5), Duration = 3, Progress = 50, ParentId = 7 },
                new GanttDataSource { TaskId = 10, TaskName = "API Integration", StartDate = new DateTime(2026, 1, 7), Duration = 3, Progress = 35, ParentId = 7 },
                new GanttDataSource { TaskId = 11, TaskName = "Unit Testing", StartDate = new DateTime(2026, 1, 8), Duration = 2, Progress = 25, ParentId = 7 },
                new GanttDataSource { TaskId = 12, TaskName = "System Testing", StartDate = new DateTime(2026, 1, 8), Duration = 2, Progress = 10, ParentId = 7 },
                new GanttDataSource { TaskId = 13, TaskName = "Deployment", StartDate = new DateTime(2026, 1, 10), Duration = 1, Progress = 0, ParentId = 7 }
            };
        }
    }

    public class GanttDataSource
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; }
        public DateTime? StartDate { get; set; }
        public int? Duration { get; set; }
        public int? Progress { get; set; }
        public int? ParentId { get; set; }
    }
}
