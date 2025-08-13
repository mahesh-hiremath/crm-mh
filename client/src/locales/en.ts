export const en = {
  // Common
  common: {
    loading: 'Loading...',
    error: 'Something went wrong',
    success: 'Success!',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    create: 'Create',
    update: 'Update',
    search: 'Search...',
    filter: 'Filter',
    sort: 'Sort',
    export: 'Export',
    import: 'Import',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    close: 'Close',
    confirm: 'Confirm',
    yes: 'Yes',
    no: 'No',
    actions: 'Actions',
    settings: 'Settings',
    profile: 'Profile',
    logout: 'Logout',
    login: 'Login',
    register: 'Register'
  },

  // Navigation
  nav: {
    dashboard: 'Dashboard',
    companies: 'Companies',
    contacts: 'Contacts',
    leads: 'Leads',
    deals: 'Deals',
    tasks: 'Tasks',
    notes: 'Notes',
    files: 'Files',
    users: 'Users',
    reports: 'Reports'
  },

  // Auth
  auth: {
    welcomeBack: 'Welcome Back',
    signInToAccount: 'Sign in to your account',
    createAccount: 'Create your account',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    firstName: 'First Name',
    lastName: 'Last Name',
    forgotPassword: 'Forgot your password?',
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: 'Already have an account?',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    signingIn: 'Signing in...',
    signingUp: 'Creating account...',
    invalidCredentials: 'Invalid credentials',
    accountCreated: 'Account created successfully!'
  },

  // Dashboard
  dashboard: {
    welcomeMessage: 'Welcome back',
    overview: 'Overview',
    recentActivity: 'Recent Activity',
    quickStats: 'Quick Stats',
    totalRevenue: 'Total Revenue',
    totalCompanies: 'Total Companies',
    totalContacts: 'Total Contacts',
    activeLeads: 'Active Leads',
    tasksToday: 'Tasks Today',
    conversionRate: 'Conversion Rate',
    monthlyGrowth: 'Monthly Growth',
    revenueChart: 'Revenue Chart',
    leadsChart: 'Leads by Stage',
    topPerformers: 'Top Performers'
  },

  // Companies
  companies: {
    title: 'Companies',
    addCompany: 'Add Company',
    editCompany: 'Edit Company',
    companyName: 'Company Name',
    industry: 'Industry',
    size: 'Company Size',
    website: 'Website',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    street: 'Street',
    city: 'City',
    state: 'State',
    zipCode: 'Zip Code',
    country: 'Country',
    tags: 'Tags',
    notes: 'Notes',
    createdAt: 'Created At',
    updatedAt: 'Updated At',
    noCompanies: 'No companies found',
    companyCreated: 'Company created successfully',
    companyUpdated: 'Company updated successfully',
    companyDeleted: 'Company deleted successfully'
  },

  // Contacts
  contacts: {
    title: 'Contacts',
    addContact: 'Add Contact',
    editContact: 'Edit Contact',
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email',
    phone: 'Phone',
    position: 'Position',
    company: 'Company',
    tags: 'Tags',
    notes: 'Notes',
    socialProfiles: 'Social Profiles',
    linkedin: 'LinkedIn',
    twitter: 'Twitter',
    noContacts: 'No contacts found',
    contactCreated: 'Contact created successfully',
    contactUpdated: 'Contact updated successfully',
    contactDeleted: 'Contact deleted successfully'
  },

  // Leads
  leads: {
    title: 'Leads',
    addLead: 'Add Lead',
    editLead: 'Edit Lead',
    leadTitle: 'Lead Title',
    company: 'Company',
    contact: 'Contact',
    value: 'Value',
    stage: 'Stage',
    source: 'Source',
    assignedTo: 'Assigned To',
    expectedCloseDate: 'Expected Close Date',
    tags: 'Tags',
    notes: 'Notes',
    kanbanView: 'Kanban View',
    listView: 'List View',
    stages: {
      new: 'New',
      qualified: 'Qualified',
      proposal: 'Proposal',
      won: 'Won',
      lost: 'Lost'
    },
    noLeads: 'No leads found',
    leadCreated: 'Lead created successfully',
    leadUpdated: 'Lead updated successfully',
    leadDeleted: 'Lead deleted successfully',
    stageUpdated: 'Lead stage updated successfully'
  },

  // Tasks
  tasks: {
    title: 'Tasks',
    addTask: 'Add Task',
    editTask: 'Edit Task',
    taskTitle: 'Task Title',
    description: 'Description',
    type: 'Type',
    status: 'Status',
    priority: 'Priority',
    dueDate: 'Due Date',
    assignedTo: 'Assigned To',
    relatedTo: 'Related To',
    tags: 'Tags',
    types: {
      call: 'Call',
      email: 'Email',
      meeting: 'Meeting',
      follow_up: 'Follow Up',
      other: 'Other'
    },
    statuses: {
      pending: 'Pending',
      in_progress: 'In Progress',
      completed: 'Completed',
      cancelled: 'Cancelled'
    },
    priorities: {
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      urgent: 'Urgent'
    },
    noTasks: 'No tasks found',
    taskCreated: 'Task created successfully',
    taskUpdated: 'Task updated successfully',
    taskDeleted: 'Task deleted successfully'
  },

  // Theme
  theme: {
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    switchTheme: 'Switch theme'
  },

  // Errors
  errors: {
    required: 'This field is required',
    invalidEmail: 'Please enter a valid email address',
    minLength: 'Must be at least {min} characters',
    maxLength: 'Must be no more than {max} characters',
    passwordsDoNotMatch: 'Passwords do not match',
    invalidUrl: 'Please enter a valid URL',
    invalidPhone: 'Please enter a valid phone number',
    networkError: 'Network error. Please check your connection.',
    unauthorized: 'You are not authorized to perform this action',
    forbidden: 'Access forbidden',
    notFound: 'Resource not found',
    serverError: 'Internal server error. Please try again later.'
  }
};

export type Locale = typeof en;