var statuses = ['Open', 'InProgress', 'Review', 'Testing', 'Close'];

var taskSummaries = [
    'Design login page',
    'Implement user authentication',
    'Fix dashboard layout issues',
    'Create registration form',
    'Integrate REST API',
    'Add form validation',
    'Optimize application performance',
    'Implement search functionality',
    'Fix navigation menu issues',
    'Develop user profile page',
    'Add pagination support',
    'Implement drag and drop',
    'Update responsive design',
    'Write unit test cases',
    'Fix data binding issues',
    'Implement sorting functionality',
    'Add filtering options',
    'Update component documentation',
    'Resolve accessibility issues',
    'Perform regression testing'
];

export var kanbanData = Array.from({ length: 100 }, function (_, index) {
    return {
        Id: index + 1,
        Status: statuses[index % statuses.length],
        Summary: taskSummaries[index % taskSummaries.length],
        Priority: ['High', 'Normal', 'Low'][index % 3],
        Assignee: ['John', 'David', 'Sarah', 'Emma'][index % 4]
    };
});
