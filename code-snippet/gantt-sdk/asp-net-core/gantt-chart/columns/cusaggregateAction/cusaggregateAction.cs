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
                // Land Acquisition & Approvals
                new GanttDataSource
                {
                    TaskID = 1,
                    TaskName = "Land Acquisition & Approvals",
                    StartDate = new DateTime(2026, 1, 1),
                    EndDate = new DateTime(2026, 1, 15),
                    Duration = 11,
                    Progress = 100,
                    PlannedBudget = 1500000,
                    ActualCost = 1400000
                },
                new GanttDataSource
                {
                    TaskID = 2,
                    ParentId = 1,
                    TaskName = "Site Survey",
                    StartDate = new DateTime(2026, 1, 1),
                    EndDate = new DateTime(2026, 1, 3),
                    Duration = 3,
                    Progress = 58,
                    PlannedBudget = 250000,
                    ActualCost = 220000
                },
                new GanttDataSource
                {
                    TaskID = 3,
                    ParentId = 1,
                    TaskName = "Environmental Clearance",
                    StartDate = new DateTime(2026, 1, 6),
                    EndDate = new DateTime(2026, 1, 10),
                    Duration = 5,
                    Progress = 26,
                    PlannedBudget = 500000,
                    ActualCost = 480000,
                    Predecessor = "2FS"
                },
                new GanttDataSource
                {
                    TaskID = 4,
                    ParentId = 1,
                    TaskName = "Land Registration",
                    StartDate = new DateTime(2026, 1, 13),
                    EndDate = new DateTime(2026, 1, 15),
                    Duration = 3,
                    Progress = 70,
                    PlannedBudget = 750000,
                    ActualCost = 700000,
                    Predecessor = "3FS"
                },

                // Factory Infrastructure Development
                new GanttDataSource
                {
                    TaskID = 5,
                    TaskName = "Factory Infrastructure Development",
                    StartDate = new DateTime(2026, 1, 16),
                    EndDate = new DateTime(2026, 2, 17),
                    Duration = 23,
                    Progress = 60,
                    PlannedBudget = 4000000,
                    ActualCost = 3500000
                },
                new GanttDataSource
                {
                    TaskID = 6,
                    ParentId = 5,
                    TaskName = "Site Preparation",
                    StartDate = new DateTime(2026, 1, 5),
                    EndDate = new DateTime(2026, 1, 20),
                    Duration = 5,
                    Progress = 30,
                    PlannedBudget = 500000,
                    ActualCost = 450000
                },
                new GanttDataSource
                {
                    TaskID = 7,
                    ParentId = 5,
                    TaskName = "Foundation Construction",
                    StartDate = new DateTime(2026, 1, 21),
                    EndDate = new DateTime(2026, 1, 27),
                    Duration = 5,
                    Progress = 90,
                    PlannedBudget = 950000,
                    ActualCost = 820000,
                    Predecessor = "6FS"
                },
                new GanttDataSource
                {
                    TaskID = 8,
                    ParentId = 5,
                    TaskName = "Structural Framework",
                    StartDate = new DateTime(2026, 1, 28),
                    EndDate = new DateTime(2026, 2, 3),
                    Duration = 5,
                    Progress = 75,
                    PlannedBudget = 1200000,
                    ActualCost = 1100000,
                    Predecessor = "7FS"
                },
                new GanttDataSource
                {
                    TaskID = 9,
                    ParentId = 5,
                    TaskName = "Roofing Installation",
                    StartDate = new DateTime(2026, 2, 4),
                    EndDate = new DateTime(2026, 2, 10),
                    Duration = 5,
                    Progress = 60,
                    PlannedBudget = 650000,
                    ActualCost = 580000,
                    Predecessor = "8FS"
                },
                new GanttDataSource
                {
                    TaskID = 10,
                    ParentId = 5,
                    TaskName = "Interior Utilities Setup",
                    StartDate = new DateTime(2026, 2, 11),
                    EndDate = new DateTime(2026, 2, 17),
                    Duration = 5,
                    Progress = 35,
                    PlannedBudget = 700000,
                    ActualCost = 550000,
                    Predecessor = "9FS"
                },

                // Battery Production Facility
                new GanttDataSource
                {
                    TaskID = 11,
                    TaskName = "Battery Production Facility",
                    StartDate = new DateTime(2026, 2, 18),
                    EndDate = new DateTime(2026, 3, 11),
                    Duration = 16,
                    Progress = 60,
                    PlannedBudget = 2500000,
                    ActualCost = 2100000
                },
                new GanttDataSource
                {
                    TaskID = 12,
                    ParentId = 11,
                    TaskName = "Cell Manufacturing Area",
                    StartDate = new DateTime(2026, 1, 9),
                    EndDate = new DateTime(2026, 1, 11),
                    Duration = 3,
                    Progress = 100,
                    PlannedBudget = 700000,
                    ActualCost = 650000
                },
                new GanttDataSource
                {
                    TaskID = 13,
                    ParentId = 11,
                    TaskName = "Battery Pack Assembly Line",
                    StartDate = new DateTime(2026, 2, 23),
                    EndDate = new DateTime(2026, 2, 27),
                    Duration = 5,
                    Progress = 80,
                    PlannedBudget = 800000,
                    ActualCost = 700000,
                    Predecessor = "12FS"
                },
                new GanttDataSource
                {
                    TaskID = 14,
                    ParentId = 11,
                    TaskName = "Thermal Testing Lab",
                    StartDate = new DateTime(2026, 2, 28),
                    EndDate = new DateTime(2026, 3, 4),
                    Duration = 3,
                    Progress = 40,
                    PlannedBudget = 500000,
                    ActualCost = 380000,
                    Predecessor = "13FS"
                },
                new GanttDataSource
                {
                    TaskID = 15,
                    ParentId = 11,
                    TaskName = "Quality Validation Center",
                    StartDate = new DateTime(2026, 3, 5),
                    EndDate = new DateTime(2026, 3, 11),
                    Duration = 5,
                    Progress = 20,
                    PlannedBudget = 500000,
                    ActualCost = 370000,
                    Predecessor = "14FS"
                },

                // Vehicle Assembly Line Setup
                new GanttDataSource
                {
                    TaskID = 16,
                    TaskName = "Vehicle Assembly Line Setup",
                    StartDate = new DateTime(2026, 3, 12),
                    EndDate = new DateTime(2026, 4, 1),
                    Duration = 15,
                    Progress = 45,
                    PlannedBudget = 2800000,
                    ActualCost = 2300000
                },
                new GanttDataSource
                {
                    TaskID = 17,
                    ParentId = 16,
                    TaskName = "Equipment Procurement",
                    StartDate = new DateTime(2026, 1, 19),
                    EndDate = new DateTime(2026, 1, 21),
                    Duration = 3,
                    Progress = 100,
                    PlannedBudget = 750000,
                    ActualCost = 700000
                },
                new GanttDataSource
                {
                    TaskID = 18,
                    ParentId = 16,
                    TaskName = "Robotic Arm Installation",
                    StartDate = new DateTime(2026, 3, 17),
                    EndDate = new DateTime(2026, 3, 21),
                    Duration = 5,
                    Progress = 70,
                    PlannedBudget = 650000,
                    ActualCost = 550000,
                    Predecessor = "17FS"
                },
                new GanttDataSource
                {
                    TaskID = 19,
                    ParentId = 16,
                    TaskName = "Conveyor System Integration",
                    StartDate = new DateTime(2026, 3, 22),
                    EndDate = new DateTime(2026, 3, 26),
                    Duration = 5,
                    Progress = 50,
                    PlannedBudget = 500000,
                    ActualCost = 420000,
                    Predecessor = "18FS"
                },
                new GanttDataSource
                {
                    TaskID = 20,
                    ParentId = 16,
                    TaskName = "Paint Shop Setup",
                    StartDate = new DateTime(2026, 3, 27),
                    EndDate = new DateTime(2026, 3, 29),
                    Duration = 3,
                    Progress = 20,
                    PlannedBudget = 450000,
                    ActualCost = 300000,
                    Predecessor = "19FS"
                },
                new GanttDataSource
                {
                    TaskID = 21,
                    ParentId = 16,
                    TaskName = "Calibration & Dry Run",
                    StartDate = new DateTime(2026, 3, 30),
                    EndDate = new DateTime(2026, 4, 1),
                    Duration = 3,
                    Progress = 10,
                    PlannedBudget = 450000,
                    ActualCost = 330000,
                    Predecessor = "20FS"
                },

                // Workforce Onboarding
                new GanttDataSource
                {
                    TaskID = 22,
                    TaskName = "Workforce Onboarding",
                    StartDate = new DateTime(2026, 4, 2),
                    EndDate = new DateTime(2026, 4, 22),
                    Duration = 15,
                    Progress = 60,
                    PlannedBudget = 700000,
                    ActualCost = 600000
                },
                new GanttDataSource
                {
                    TaskID = 23,
                    ParentId = 22,
                    TaskName = "Recruitment & Technical Training",
                    StartDate = new DateTime(2026, 1, 28),
                    EndDate = new DateTime(2026, 2, 5),
                    Duration = 7,
                    Progress = 70,
                    PlannedBudget = 400000,
                    ActualCost = 340000
                },
                new GanttDataSource
                {
                    TaskID = 24,
                    ParentId = 22,
                    TaskName = "Production Line Certification",
                    StartDate = new DateTime(2026, 4, 13),
                    EndDate = new DateTime(2026, 4, 22),
                    Duration = 8,
                    Progress = 50,
                    PlannedBudget = 300000,
                    ActualCost = 260000,
                    Predecessor = "23FS"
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
        public double? PlannedBudget { get; set; }
        public double? ActualCost { get; set; }
        public string Predecessor { get; set; }
    }
}