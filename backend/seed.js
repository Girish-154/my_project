const mongoose = require('mongoose');
const Certification = require('./models/Certification');
const Question = require('./models/Question');
const User = require('./models/User');

const seedDatabase = async () => {
    try {
        await Certification.deleteMany({});
        await Question.deleteMany({});
        await User.deleteMany({});

        // Add a demo admin user
        await User.create({
            name: 'Admin User',
            email: 'admin@testing.com',
            password: 'password123',
            role: 'admin'
        });

        // Add Certifications
        const awsCert = await Certification.create({
            title: 'AWS Certified Solutions Architect',
            category: 'Cloud',
            provider: 'AWS',
            description: 'Validate your ability to design and deploy well-architected solutions on AWS.',
            syllabus: [
                { topic: 'Design Resilient Architectures', details: 'Choose reliable/resilient storage.' },
                { topic: 'Design High-Performing Architectures', details: 'Select compute and database solutions.' }
            ],
            materials: [
                { title: 'Official Study Guide', type: 'pdf', link: '#' },
                { title: 'Intro Video', type: 'video', link: '#' }
            ]
        });

        const azureCert = await Certification.create({
            title: 'Microsoft Azure Fundamentals (AZ-900)',
            category: 'Cloud',
            provider: 'Azure',
            description: 'Prove your knowledge of cloud concepts, Azure services, workloads, security, and privacy.',
            syllabus: [
                { topic: 'Cloud Concepts', details: 'Understand IAAS, PAAS, SAAS.' },
                { topic: 'Core Azure Services', details: 'Compute, networking, storage.' }
            ],
            materials: [
                { title: 'Azure Docs', type: 'notes', link: '#' }
            ]
        });

        // Add Questions for AWS
        await Question.insertMany([
            {
                certification: awsCert._id,
                text: 'Which AWS service is used to distribute traffic across multiple EC2 instances?',
                options: ['Amazon RDS', 'Elastic Load Balancing', 'Amazon S3', 'VPC'],
                correctAnswer: 1,
                explanation: 'Elastic Load Balancing automatically distributes incoming application traffic.'
            },
            {
                certification: awsCert._id,
                text: 'Which AWS service provides a highly available and scalable DNS web service?',
                options: ['Amazon Route 53', 'Amazon CloudFront', 'AWS Direct Connect', 'Amazon VPC'],
                correctAnswer: 0,
                explanation: 'Route 53 is a highly available and scalable cloud Domain Name System (DNS) web service.'
            }
        ]);

        console.log('Database seeded successfully!');
    } catch (error) {
        console.error('Error seeding database:', error);
    }
};

module.exports = seedDatabase;
