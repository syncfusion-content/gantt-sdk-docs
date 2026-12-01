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
                // Site Preparation
                new GanttDataSource
                {
                    TaskID = 1,
                    TaskName = "Site Preparation",
                    StartDate = new DateTime(2026, 1, 1),
                    Duration = 15,
                    Progress = 100,
                    Cost = 50000
                },
                new GanttDataSource
                {
                    TaskID = 2,
                    ParentId = 1,
                    TaskName = "Land Survey",
                    StartDate = new DateTime(2026, 1, 1),
                    Duration = 3,
                    Progress = 25,
                    Cost = 10000
                },
                new GanttDataSource
                {
                    TaskID = 3,
                    ParentId = 1,
                    TaskName = "Excavation",
                    StartDate = new DateTime(2026, 1, 4),
                    Duration = 6,
                    Progress = 85,
                    Cost = 25000
                },
                new GanttDataSource
                {
                    TaskID = 4,
                    ParentId = 1,
                    TaskName = "Site Clearing",
                    StartDate = new DateTime(2026, 1, 10),
                    Duration = 4,
                    Progress = 30,
                    Cost = 15000,
                    Predecessor = "3FS"
                },

                // Foundation Works
                new GanttDataSource
                {
                    TaskID = 5,
                    TaskName = "Foundation Works",
                    StartDate = new DateTime(2026, 1, 16),
                    Duration = 20,
                    Progress = 90,
                    Cost = 150000
                },
                new GanttDataSource
                {
                    TaskID = 6,
                    ParentId = 5,
                    TaskName = "Footing Construction",
                    StartDate = new DateTime(2026, 1, 5),
                    Duration = 7,
                    Progress = 45,
                    Cost = 50000
                },
                new GanttDataSource
                {
                    TaskID = 7,
                    ParentId = 5,
                    TaskName = "Reinforcement Installation",
                    StartDate = new DateTime(2026, 1, 23),
                    Duration = 5,
                    Progress = 80,
                    Cost = 40000,
                    Predecessor = "6FS"
                },
                new GanttDataSource
                {
                    TaskID = 8,
                    ParentId = 5,
                    TaskName = "Concrete Pouring",
                    StartDate = new DateTime(2026, 1, 28),
                    Duration = 8,
                    Progress = 70,
                    Cost = 60000,
                    Predecessor = "7FS"
                },

                // Structural Framework
                new GanttDataSource
                {
                    TaskID = 9,
                    TaskName = "Structural Framework",
                    StartDate = new DateTime(2026, 2, 5),
                    Duration = 30,
                    Progress = 60,
                    Cost = 280000
                },
                new GanttDataSource
                {
                    TaskID = 10,
                    ParentId = 9,
                    TaskName = "Ground Floor Columns",
                    StartDate = new DateTime(2026, 1, 5),
                    Duration = 10,
                    Progress = 100,
                    Cost = 70000
                },
                new GanttDataSource
                {
                    TaskID = 11,
                    ParentId = 9,
                    TaskName = "First Floor Slab",
                    StartDate = new DateTime(2026, 2, 15),
                    Duration = 10,
                    Progress = 70,
                    Cost = 90000,
                    Predecessor = "10FS"
                },
                new GanttDataSource
                {
                    TaskID = 12,
                    ParentId = 9,
                    TaskName = "Second Floor Slab",
                    StartDate = new DateTime(2026, 2, 25),
                    Duration = 10,
                    Progress = 20,
                    Cost = 120000,
                    Predecessor = "11FS"
                },

                // MEP Installation
                new GanttDataSource
                {
                    TaskID = 13,
                    TaskName = "MEP Installation",
                    StartDate = new DateTime(2026, 3, 10),
                    Duration = 25,
                    Progress = 40,
                    Cost = 180000
                },
                new GanttDataSource
                {
                    TaskID = 14,
                    ParentId = 13,
                    TaskName = "Electrical Works",
                    StartDate = new DateTime(2026, 1, 16),
                    Duration = 8,
                    Progress = 60,
                    Cost = 60000
                },
                new GanttDataSource
                {
                    TaskID = 15,
                    ParentId = 13,
                    TaskName = "Plumbing Works",
                    StartDate = new DateTime(2026, 3, 18),
                    Duration = 8,
                    Progress = 40,
                    Cost = 50000,
                    Predecessor = "14FS"
                },
                new GanttDataSource
                {
                    TaskID = 16,
                    ParentId = 13,
                    TaskName = "HVAC Installation",
                    StartDate = new DateTime(2026, 3, 26),
                    Duration = 9,
                    Progress = 20,
                    Cost = 70000,
                    Predecessor = "15FS"
                },

                // Interior Finishing
                new GanttDataSource
                {
                    TaskID = 17,
                    TaskName = "Interior Finishing",
                    StartDate = new DateTime(2026, 4, 5),
                    Duration = 30,
                    Progress = 15,
                    Cost = 190000
                },
                new GanttDataSource
                {
                    TaskID = 18,
                    ParentId = 17,
                    TaskName = "Wall Finishing",
                    StartDate = new DateTime(2026, 2, 9),
                    Duration = 10,
                    Progress = 20,
                    Cost = 60000
                },
                new GanttDataSource
                {
                    TaskID = 19,
                    ParentId = 17,
                    TaskName = "Flooring",
                    StartDate = new DateTime(2026, 4, 15),
                    Duration = 10,
                    Progress = 10,
                    Cost = 70000,
                    Predecessor = "18FS"
                },
                new GanttDataSource
                {
                    TaskID = 20,
                    ParentId = 17,
                    TaskName = "Painting Works",
                    StartDate = new DateTime(2026, 4, 25),
                    Duration = 10,
                    Progress = 0,
                    Cost = 60000,
                    Predecessor = "19FS"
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
    }
}