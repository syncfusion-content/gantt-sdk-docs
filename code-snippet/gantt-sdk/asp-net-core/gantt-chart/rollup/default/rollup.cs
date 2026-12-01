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
                new GanttDataSource
                {
                    TaskId = 1,
                    TaskName = "Design",
                    StartDate = new DateTime(2024, 4, 1),
                    EndDate = new DateTime(2024, 4, 18)
                },
                new GanttDataSource
                {
                    TaskId = 2,
                    TaskName = "Create wireframes",
                    ParentId = 1,
                    StartDate = new DateTime(2024, 4, 2),
                    Duration = 4,
                    Progress = 50,
                    IsRollup = true
                },
                new GanttDataSource
                {
                    TaskId = 3,
                    TaskName = "Review requirements",
                    ParentId = 1,
                    StartDate = new DateTime(2024, 4, 8),
                    Duration = 3,
                    Progress = 25,
                    IsRollup = false
                },
                new GanttDataSource
                {
                    TaskId = 4,
                    TaskName = "Prepare design assets",
                    ParentId = 1,
                    StartDate = new DateTime(2024, 4, 11),
                    Duration = 5,
                    Progress = 10,
                    IsRollup = true
                }
            };
        }
    }

    public class GanttDataSource
    {
        public int TaskId { get; set; }
        public string TaskName { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public int? Duration { get; set; }
        public int? Progress { get; set; }
        public int? ParentId { get; set; }
        public bool IsRollup { get; set; }
    }
}
