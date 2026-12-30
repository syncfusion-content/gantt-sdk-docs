using System.Collections.Generic;
using System.Linq;

public class KanbanDataModel
{
    public int Id { get; set; }
    public string Status { get; set; }
    public string Summary { get; set; }
    public string Priority { get; set; }
    public string Assignee { get; set; }

    public static List<KanbanDataModel> Create()
    {
        string[] statuses = { "Open", "InProgress", "Review", "Testing", "Close" };
        string[] taskSummaries =
        {
            "Design login page",
            "Implement user authentication",
            "Fix dashboard layout issues",
            "Create registration form",
            "Integrate REST API",
            "Add form validation",
            "Optimize application performance",
            "Implement search functionality",
            "Fix navigation menu issues",
            "Develop user profile page",
            "Add pagination support",
            "Implement drag and drop",
            "Update responsive design",
            "Write unit test cases",
            "Fix data binding issues",
            "Implement sorting functionality",
            "Add filtering options",
            "Update component documentation",
            "Resolve accessibility issues",
            "Perform regression testing"
        };
        string[] priorities = { "High", "Normal", "Low" };
        string[] assignees = { "John", "David", "Sarah", "Emma" };

        return Enumerable.Range(0, 100)
            .Select(index => new KanbanDataModel
            {
                Id = index + 1,
                Status = statuses[index % statuses.Length],
                Summary = taskSummaries[index % taskSummaries.Length],
                Priority = priorities[index % priorities.Length],
                Assignee = assignees[index % assignees.Length]
            })
            .ToList();
    }
}
