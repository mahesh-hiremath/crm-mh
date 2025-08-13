// MongoDB initialization script
print('Starting MongoDB initialization...');

// Switch to the CRM database
db = db.getSiblingDB('synergific-crm');

// Create a regular user for the application
db.createUser({
  user: 'crmuser',
  pwd: 'crmpass123',
  roles: [
    {
      role: 'readWrite',
      db: 'synergific-crm'
    }
  ]
});

// Create indexes for better performance
print('Creating indexes...');

// Users collection indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ role: 1 });

// Companies collection indexes
db.companies.createIndex({ name: "text", industry: "text" });
db.companies.createIndex({ industry: 1 });
db.companies.createIndex({ size: 1 });
db.companies.createIndex({ createdBy: 1 });

// Contacts collection indexes
db.contacts.createIndex({ firstName: "text", lastName: "text", email: "text" });
db.contacts.createIndex({ email: 1 });
db.contacts.createIndex({ company: 1 });
db.contacts.createIndex({ createdBy: 1 });

// Leads collection indexes
db.leads.createIndex({ title: "text", source: "text" });
db.leads.createIndex({ stage: 1 });
db.leads.createIndex({ value: -1 });
db.leads.createIndex({ company: 1 });
db.leads.createIndex({ assignedTo: 1 });
db.leads.createIndex({ createdBy: 1 });
db.leads.createIndex({ expectedCloseDate: 1 });

// Deals collection indexes
db.deals.createIndex({ title: "text", stage: "text" });
db.deals.createIndex({ stage: 1 });
db.deals.createIndex({ value: -1 });
db.deals.createIndex({ probability: -1 });
db.deals.createIndex({ company: 1 });
db.deals.createIndex({ assignedTo: 1 });
db.deals.createIndex({ createdBy: 1 });
db.deals.createIndex({ expectedCloseDate: 1 });

// Tasks collection indexes
db.tasks.createIndex({ title: "text", description: "text" });
db.tasks.createIndex({ status: 1 });
db.tasks.createIndex({ priority: 1 });
db.tasks.createIndex({ type: 1 });
db.tasks.createIndex({ dueDate: 1 });
db.tasks.createIndex({ assignedTo: 1 });
db.tasks.createIndex({ createdBy: 1 });
db.tasks.createIndex({ "relatedTo.type": 1, "relatedTo.id": 1 });

// Notes collection indexes
db.notes.createIndex({ title: "text", content: "text" });
db.notes.createIndex({ createdBy: 1 });
db.notes.createIndex({ "relatedTo.type": 1, "relatedTo.id": 1 });

// Files collection indexes
db.files.createIndex({ originalName: "text", description: "text" });
db.files.createIndex({ mimetype: 1 });
db.files.createIndex({ uploadedBy: 1 });
db.files.createIndex({ "relatedTo.type": 1, "relatedTo.id": 1 });

print('MongoDB initialization completed successfully!');