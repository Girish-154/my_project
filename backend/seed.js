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

        // ------------------
        // Certifications
        // ------------------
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

        const gcpCert = await Certification.create({
            title: 'Google Cloud Professional Cloud Architect',
            category: 'Cloud',
            provider: 'Google Cloud',
            description: 'Enable organizations to leverage Google Cloud technologies.',
            syllabus: [
                { topic: 'Design and plan a cloud solution architecture', details: 'Network, storage, compute resources.' },
                { topic: 'Manage and provision the cloud solution infrastructure', details: 'Configure network topologies and individual storage systems.' }
            ],
            materials: [
                { title: 'GCP Best Practices', type: 'pdf', link: '#' }
            ]
        });

        const securityCert = await Certification.create({
            title: 'CompTIA Security+ (SY0-601)',
            category: 'Security',
            provider: 'CompTIA',
            description: 'The foundational security certification verifying core cybersecurity skills.',
            syllabus: [
                { topic: 'Threats, Attacks, and Vulnerabilities', details: 'Analyze indicators of compromise and determine the type of malware.' },
                { topic: 'Architecture and Design', details: 'Implement security concepts in an enterprise environment.' }
            ],
            materials: [
                { title: 'CompTIA Official Study Notes', type: 'notes', link: '#' }
            ]
        });

        // ------------------
        // Questions
        // ------------------

        // AWS Questions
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
            },
            {
                certification: awsCert._id,
                text: 'Which storage class is best suited for data that is almost never accessed, but needs to be retained for compliance?',
                options: ['S3 Standard', 'S3 Intelligent-Tiering', 'S3 Glacier Deep Archive', 'EBS General Purpose'],
                correctAnswer: 2,
                explanation: 'S3 Glacier Deep Archive is the lowest-cost storage class geared for long-term data retention.'
            },
            {
                certification: awsCert._id,
                text: 'How can you securely grant temporary access to AWS resources without providing permanent credentials?',
                options: ['AWS IAM Roles', 'AWS IAM Users', 'Access Keys', 'Resource Policies'],
                correctAnswer: 0,
                explanation: 'IAM Roles provide temporary security credentials rather than long-term keys.'
            }
        ]);

        // Azure Questions
        await Question.insertMany([
            {
                certification: azureCert._id,
                text: 'Which of the following is an example of Platform as a Service (PaaS)?',
                options: ['Azure Virtual Machines', 'Azure SQL Database', 'Office 365', 'Azure Storage Accounts'],
                correctAnswer: 1,
                explanation: 'Azure SQL Database is a managed relational database service (PaaS) that handles operating system updates, backups, etc.'
            },
            {
                certification: azureCert._id,
                text: 'Which Azure service can be used to monitor the health of your Azure resources globally?',
                options: ['Azure Monitor', 'Azure Service Health', 'Azure Advisor', 'Azure Log Analytics'],
                correctAnswer: 1,
                explanation: 'Azure Service Health provides a personalized dashboard that tracks the health of your Azure services.'
            },
            {
                certification: azureCert._id,
                text: 'A company uses a hybrid cloud model. Which of the following statements is true?',
                options: ['They only use public cloud resources.', 'They only use on-premises servers.', 'They use a combination of on-premises and public cloud resources.', 'They do not use the internet.'],
                correctAnswer: 2,
                explanation: 'A hybrid cloud integrates on-premises infrastructure with public cloud services.'
            }
        ]);

        // Google Cloud Questions
        await Question.insertMany([
            {
                certification: gcpCert._id,
                text: 'If you need to store unstructured binary data such as images and videos, which GCP service should you use?',
                options: ['Cloud SQL', 'Cloud Storage', 'Cloud Bigtable', 'Cloud Datastore'],
                correctAnswer: 1,
                explanation: 'Cloud Storage is designed to store large amounts of unstructured data like images and videos.'
            },
            {
                certification: gcpCert._id,
                text: 'Which GCP load balancer operates at Layer 7 and supports HTTP/HTTPS traffic?',
                options: ['External TCP/UDP Network Load Balancer', 'Internal TCP/UDP Load Balancer', 'External HTTP(S) Load Balancer', 'Cloud DNS'],
                correctAnswer: 2,
                explanation: 'External HTTP(S) Load Balancer operates at Layer 7 and is specifically designed for HTTP/HTTPS.'
            }
        ]);

        // CompTIA Security+
        await Question.insertMany([
            {
                certification: securityCert._id,
                text: 'Which type of hacker attacks a system to exploit vulnerabilities for malicious purposes?',
                options: ['White Hat', 'Black Hat', 'Gray Hat', 'Blue Hat'],
                correctAnswer: 1,
                explanation: 'Black hat hackers operate maliciously and often illegally.'
            },
            {
                certification: securityCert._id,
                text: 'What attack intercepts communications between two parties who believe they are directly communicating with each other?',
                options: ['Denial of Service (DoS)', 'Man-in-the-Middle (MitM)', 'Phishing', 'SQL Injection'],
                correctAnswer: 1,
                explanation: 'A MitM attack intercepts communication, potentially altering it, before passing it on to the intended recipient.'
            },
            {
                certification: securityCert._id,
                text: 'Which principle states that a user should only be given the minimum privileges necessary to perform their job function?',
                options: ['Separation of Duties', 'Defense in Depth', 'Least Privilege', 'Implicit Deny'],
                correctAnswer: 2,
                explanation: 'Least Privilege minimizes the potential damage of a compromised account.'
            }
        ]);


        console.log('Database seeded successfully with sample exams!');
    } catch (error) {
        console.error('Error seeding database:', error);
    }
};

module.exports = seedDatabase;
