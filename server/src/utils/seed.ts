import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { config } from '../config/env';
import { User } from '../models/User';
import { Company } from '../models/Company';
import { Contact } from '../models/Contact';
import { Lead } from '../models/Lead';
import { Task } from '../models/Task';
import { Note } from '../models/Note';
import logger from '../config/logger';

const seedData = async () => {
  try {
    await mongoose.connect(config.mongoUri);
    logger.info('Connected to MongoDB for seeding');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Company.deleteMany({}),
      Contact.deleteMany({}),
      Lead.deleteMany({}),
      Task.deleteMany({}),
      Note.deleteMany({})
    ]);

    // Create users
    const users = await User.create([
      {
        email: 'admin@synergificsoftware.com',
        password: 'admin123',
        firstName: 'System',
        lastName: 'Administrator',
        role: 'admin'
      },
      {
        email: 'manager@synergificsoftware.com',
        password: 'manager123',
        firstName: 'Sales',
        lastName: 'Manager',
        role: 'manager'
      },
      {
        email: 'staff@synergificsoftware.com',
        password: 'staff123',
        firstName: 'Sales',
        lastName: 'Representative',
        role: 'staff'
      }
    ]);

    logger.info(`Created ${users.length} users`);

    // Create companies
    const companies = await Company.create([
      {
        name: 'TechCorp Solutions',
        industry: 'Technology',
        size: '201-500',
        website: 'https://techcorp.example.com',
        email: 'contact@techcorp.example.com',
        phone: '+1-555-0101',
        address: {
          street: '123 Tech Street',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94105',
          country: 'USA'
        },
        tags: ['enterprise', 'saas'],
        notes: 'Major tech company interested in our CRM solution',
        createdBy: users[0]._id
      },
      {
        name: 'Healthcare Innovations',
        industry: 'Healthcare',
        size: '51-200',
        website: 'https://healthinnov.example.com',
        email: 'info@healthinnov.example.com',
        phone: '+1-555-0102',
        address: {
          street: '456 Medical Ave',
          city: 'Boston',
          state: 'MA',
          zipCode: '02101',
          country: 'USA'
        },
        tags: ['healthcare', 'startup'],
        notes: 'Healthcare startup looking for patient management solutions',
        createdBy: users[1]._id
      },
      {
        name: 'Financial Services Group',
        industry: 'Finance',
        size: '501-1000',
        website: 'https://finservices.example.com',
        email: 'contact@finservices.example.com',
        phone: '+1-555-0103',
        address: {
          street: '789 Wall Street',
          city: 'New York',
          state: 'NY',
          zipCode: '10005',
          country: 'USA'
        },
        tags: ['finance', 'enterprise'],
        notes: 'Large financial institution needing compliance tools',
        createdBy: users[0]._id
      }
    ]);

    logger.info(`Created ${companies.length} companies`);

    // Create contacts
    const contacts = await Contact.create([
      {
        firstName: 'John',
        lastName: 'Smith',
        email: 'john.smith@techcorp.example.com',
        phone: '+1-555-0201',
        position: 'CTO',
        company: companies[0]._id,
        tags: ['decision-maker', 'technical'],
        notes: 'Primary technical contact at TechCorp',
        socialProfiles: {
          linkedin: 'https://linkedin.com/in/johnsmith'
        },
        createdBy: users[0]._id
      },
      {
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah.j@healthinnov.example.com',
        phone: '+1-555-0202',
        position: 'CEO',
        company: companies[1]._id,
        tags: ['ceo', 'founder'],
        notes: 'Founder and CEO of Healthcare Innovations',
        socialProfiles: {
          linkedin: 'https://linkedin.com/in/sarahjohnson',
          twitter: 'https://twitter.com/sarahj'
        },
        createdBy: users[1]._id
      },
      {
        firstName: 'Michael',
        lastName: 'Brown',
        email: 'mbrown@finservices.example.com',
        phone: '+1-555-0203',
        position: 'VP Technology',
        company: companies[2]._id,
        tags: ['vp', 'technical'],
        notes: 'VP of Technology at Financial Services Group',
        socialProfiles: {
          linkedin: 'https://linkedin.com/in/michaelbrown'
        },
        createdBy: users[0]._id
      }
    ]);

    logger.info(`Created ${contacts.length} contacts`);

    // Create leads
    const leads = await Lead.create([
      {
        title: 'CRM Implementation for TechCorp',
        company: companies[0]._id,
        contact: contacts[0]._id,
        value: 75000,
        stage: 'proposal',
        source: 'Website Contact Form',
        tags: ['crm', 'enterprise'],
        notes: 'Large CRM implementation project. Need to present proposal next week.',
        expectedCloseDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        assignedTo: users[1]._id,
        createdBy: users[0]._id
      },
      {
        title: 'Healthcare Management System',
        company: companies[1]._id,
        contact: contacts[1]._id,
        value: 45000,
        stage: 'qualified',
        source: 'Trade Show',
        tags: ['healthcare', 'management'],
        notes: 'Healthcare startup needs patient management system',
        expectedCloseDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
        assignedTo: users[2]._id,
        createdBy: users[1]._id
      },
      {
        title: 'Financial Compliance Tools',
        company: companies[2]._id,
        contact: contacts[2]._id,
        value: 120000,
        stage: 'new',
        source: 'Referral',
        tags: ['finance', 'compliance'],
        notes: 'Large financial institution interested in compliance automation',
        expectedCloseDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
        assignedTo: users[0]._id,
        createdBy: users[0]._id
      }
    ]);

    logger.info(`Created ${leads.length} leads`);

    // Create tasks
    const tasks = await Task.create([
      {
        title: 'Follow up with TechCorp CTO',
        description: 'Schedule demo of CRM features',
        type: 'call',
        status: 'pending',
        priority: 'high',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        assignedTo: users[1]._id,
        relatedTo: {
          type: 'lead',
          id: leads[0]._id
        },
        tags: ['demo', 'follow-up'],
        createdBy: users[0]._id
      },
      {
        title: 'Prepare healthcare proposal',
        description: 'Create detailed proposal for Healthcare Innovations',
        type: 'other',
        status: 'in_progress',
        priority: 'medium',
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        assignedTo: users[2]._id,
        relatedTo: {
          type: 'lead',
          id: leads[1]._id
        },
        tags: ['proposal', 'healthcare'],
        createdBy: users[1]._id
      },
      {
        title: 'Research Financial Services compliance requirements',
        description: 'Understand specific compliance needs for the financial sector',
        type: 'other',
        status: 'pending',
        priority: 'medium',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        assignedTo: users[0]._id,
        relatedTo: {
          type: 'lead',
          id: leads[2]._id
        },
        tags: ['research', 'compliance'],
        createdBy: users[0]._id
      }
    ]);

    logger.info(`Created ${tasks.length} tasks`);

    // Create notes
    const notes = await Note.create([
      {
        title: 'Initial TechCorp Meeting Notes',
        content: 'Great initial meeting with John Smith. They are interested in a comprehensive CRM solution that can integrate with their existing tech stack. Key requirements: API integrations, custom workflows, and advanced reporting. Budget range: $50k-$100k.',
        relatedTo: {
          type: 'lead',
          id: leads[0]._id
        },
        tags: ['meeting', 'requirements'],
        createdBy: users[0]._id
      },
      {
        title: 'Healthcare Industry Research',
        content: 'Healthcare industry has specific compliance requirements (HIPAA). Need to ensure our solution can handle patient data securely. Key features needed: audit trails, access controls, data encryption.',
        relatedTo: {
          type: 'lead',
          id: leads[1]._id
        },
        tags: ['research', 'compliance'],
        createdBy: users[1]._id
      },
      {
        title: 'Financial Services Competition Analysis',
        content: 'Main competitors in financial services space: Salesforce Financial Services Cloud, Microsoft Dynamics. Our advantage: better compliance automation and lower cost. Need to emphasize ROI and compliance benefits.',
        relatedTo: {
          type: 'lead',
          id: leads[2]._id
        },
        tags: ['competition', 'analysis'],
        createdBy: users[0]._id
      }
    ]);

    logger.info(`Created ${notes.length} notes`);

    logger.info('Seed data created successfully!');
    logger.info('Test users:');
    logger.info('- Admin: admin@synergificsoftware.com / admin123');
    logger.info('- Manager: manager@synergificsoftware.com / manager123');
    logger.info('- Staff: staff@synergificsoftware.com / staff123');

    process.exit(0);
  } catch (error) {
    logger.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();