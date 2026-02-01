const employees = [
  {
    id: 1,
    email: "e@e.com",
    password: "123",
    firstname: "Aarav",
    taskCount: {
      total: 3,
      active: 2,
      completed: 1,
      failed: 0,
      newTask: 1
    },
    tasks: [
      {
        title: "Prepare sales report",
        description: "Compile monthly sales data into presentation",
        date: "2025-06-20",
        category: "Reporting",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Team meeting",
        description: "Weekly check-in with the marketing team",
        date: "2025-06-21",
        category: "Meetings",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Client follow-up",
        description: "Email feedback to client regarding their concerns",
        date: "2025-06-22",
        category: "Client Relations",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 2,
    email: "employee2@example.com",
    password: "123",
    firstname: "Isha",
    taskCount: {
      total: 4,
      active: 2,
      completed: 1,
      failed: 1,
      newTask: 2
    },
    tasks: [
      {
        title: "Update product listing",
        description: "Edit product descriptions on the e-commerce site",
        date: "2025-06-20",
        category: "E-commerce",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Internal training",
        description: "Complete cybersecurity training module",
        date: "2025-06-21",
        category: "Training",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Backup database",
        description: "Ensure backup of all critical data",
        date: "2025-06-23",
        category: "IT",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Review bug reports",
        description: "Analyze and prioritize issues reported by QA",
        date: "2025-06-22",
        category: "Development",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    email: "employee3@example.com",
    password: "123",
    firstname: "Vivaan",
    taskCount: {
      total: 5,
      active: 3,
      completed: 2,
      failed: 0,
      newTask: 2
    },
    tasks: [
      {
        title: "Design mockups",
        description: "Create UI/UX wireframes for new project",
        date: "2025-06-20",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Client feedback review",
        description: "Go through all client notes from last week",
        date: "2025-06-19",
        category: "Client Relations",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Schedule interviews",
        description: "Set up interview slots for frontend dev role",
        date: "2025-06-24",
        category: "HR",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix mobile responsiveness",
        description: "Resolve layout issues on mobile devices",
        date: "2025-06-23",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Conduct UX testing",
        description: "Gather feedback from internal UX test",
        date: "2025-06-25",
        category: "Research",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 4,
    email: "employee4@example.com",
    password: "123",
    firstname: "Kavya",
    taskCount: {
      total: 3,
      active: 1,
      completed: 1,
      failed: 1,
      newTask: 1
    },
    tasks: [
      {
        title: "Server maintenance",
        description: "Reboot and test backup servers",
        date: "2025-06-20",
        category: "IT",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Security audit",
        description: "Complete checklist for quarterly audit",
        date: "2025-06-21",
        category: "Security",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Configure firewalls",
        description: "Review and update firewall rules",
        date: "2025-06-22",
        category: "IT",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    email: "employee5@example.com",
    password: "123",
    firstname: "Rohan",
    taskCount: {
      total: 4,
      active: 2,
      completed: 2,
      failed: 0,
      newTask: 1
    },
    tasks: [
      {
        title: "Budget planning",
        description: "Draft Q3 financial forecast",
        date: "2025-06-20",
        category: "Finance",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Invoice processing",
        description: "Verify and approve vendor invoices",
        date: "2025-06-19",
        category: "Finance",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Compliance review",
        description: "Ensure all documentation is audit-ready",
        date: "2025-06-21",
        category: "Legal",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Vendor call",
        description: "Discuss updated contract terms with supplier",
        date: "2025-06-23",
        category: "Procurement",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123",
    firstname: "Ananya"
  }
];





export const setLocalStorage = () => {
  localStorage.setItem('employees', JSON.stringify(employees))
  localStorage.setItem('admin', JSON.stringify(admin))
}


export const getLocalStorage = () => {
  const storedEmployees = JSON.parse(localStorage.getItem('employees'));
  const storedAdmin = JSON.parse(localStorage.getItem('admin'));

  return { employees: storedEmployees, admin: storedAdmin };

}