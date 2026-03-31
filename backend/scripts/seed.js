const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const Announcement = require('../models/Announcement');
const Learning = require('../models/Learning');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB...');

    // Clear existing data
    await User.deleteMany({});
    await Announcement.deleteMany({});
    await Learning.deleteMany({});

    // Create Admin (Principal)
    const admin = await User.create({
      name: 'Rangaswamy J',
      email: 'principal@slnpucollege.edu.in',
      phone: '9341112393',
      password: 'Admin@1234',
      role: 'admin',
      designation: 'Principal',
      address: 'Horakeredevarapura, Holalkere, Chitradurga, Karnataka - 577557'
    });
    console.log('✅ Admin created:', admin.email);

    // Create Staff
    const staff1 = await User.create({
      name: 'Nagaraj K',
      email: 'nagaraj@slnpucollege.edu.in',
      phone: '9876543210',
      password: 'Staff@1234',
      role: 'staff',
      designation: 'Lecturer',
      subjectsTeaching: ['History', 'Political Science'],
      qualification: 'M.A. History',
      experience: 8,
      joiningDate: new Date('2016-06-01')
    });

    const staff2 = await User.create({
      name: 'Savitha R',
      email: 'savitha@slnpucollege.edu.in',
      phone: '9876543211',
      password: 'Staff@1234',
      role: 'staff',
      designation: 'Lecturer',
      subjectsTeaching: ['Economics', 'Sociology'],
      qualification: 'M.A. Economics',
      experience: 5,
      joiningDate: new Date('2019-06-01')
    });

    const staff3 = await User.create({
      name: 'Ravi Kumar M',
      email: 'ravi@slnpucollege.edu.in',
      phone: '9876543212',
      password: 'Staff@1234',
      role: 'staff',
      designation: 'Lecturer',
      subjectsTeaching: ['Geography', 'Kannada'],
      qualification: 'M.A. Geography',
      experience: 6,
      joiningDate: new Date('2018-06-01')
    });
    console.log('✅ Staff created');

    // Create Other Staff
    await User.create({
      name: 'Manjunath S',
      email: 'clerk@slnpucollege.edu.in',
      phone: '9876543213',
      password: 'Staff@1234',
      role: 'other_staff',
      designation: 'Office Clerk'
    });

    // Create Students - 1st PUC
    const students1PUC = [
      { name: 'Priya Kumari', email: 'priya@student.in', phone: '8765432100', parentPhone: '8765432101', class: '1st PUC', gender: 'Female', subjects: ['History', 'Political Science', 'Economics', 'Sociology', 'Kannada', 'English'] },
      { name: 'Raju T', email: 'raju@student.in', phone: '8765432102', parentPhone: '8765432103', class: '1st PUC', gender: 'Male', subjects: ['History', 'Political Science', 'Geography', 'Sociology', 'Kannada', 'English'] },
      { name: 'Anitha B', email: 'anitha@student.in', phone: '8765432104', parentPhone: '8765432105', class: '1st PUC', gender: 'Female', subjects: ['History', 'Economics', 'Sociology', 'Geography', 'Kannada', 'English'] },
      { name: 'Suresh N', email: 'suresh@student.in', phone: '8765432106', parentPhone: '8765432107', class: '1st PUC', gender: 'Male', subjects: ['History', 'Political Science', 'Economics', 'Sociology', 'Kannada', 'English'] },
      { name: 'Kavya M', email: 'kavya@student.in', phone: '8765432108', parentPhone: '8765432109', class: '1st PUC', gender: 'Female', subjects: ['History', 'Political Science', 'Economics', 'Geography', 'Kannada', 'English'] },
    ];

    // Create Students - 2nd PUC
    const students2PUC = [
      { name: 'Arun Kumar', email: 'arun@student.in', phone: '8765432110', parentPhone: '8765432111', class: '2nd PUC', gender: 'Male', subjects: ['History', 'Political Science', 'Economics', 'Sociology', 'Kannada', 'English'] },
      { name: 'Deepa S', email: 'deepa@student.in', phone: '8765432112', parentPhone: '8765432113', class: '2nd PUC', gender: 'Female', subjects: ['History', 'Political Science', 'Geography', 'Sociology', 'Kannada', 'English'] },
      { name: 'Mohan R', email: 'mohan@student.in', phone: '8765432114', parentPhone: '8765432115', class: '2nd PUC', gender: 'Male', subjects: ['History', 'Economics', 'Sociology', 'Geography', 'Kannada', 'English'] },
    ];

    for (const s of [...students1PUC, ...students2PUC]) {
      await User.create({
        ...s,
        password: 'Student@1234',
        role: 'student',
        admissionYear: 2024,
        address: 'Holalkere, Chitradurga, Karnataka'
      });
    }
    console.log('✅ Students created');

    // Create Parent
    const firstStudent = await User.findOne({ role: 'student' });
    await User.create({
      name: 'Ramaiah (Parent)',
      email: 'parent@slnpucollege.edu.in',
      phone: '8765432101',
      password: 'Parent@1234',
      role: 'parent',
      linkedStudentId: firstStudent._id
    });
    console.log('✅ Parent created');

    // Create Announcements
    await Announcement.insertMany([
      {
        title: '🎓 Annual Sports Day – April 10, 2025',
        content: 'Dear Students and Parents, Annual Sports Day will be held on April 10, 2025. All students must report by 8:30 AM in sports uniform. Parents are cordially invited to attend. For registration contact class teacher.',
        type: 'Event',
        targetAudience: ['all'],
        priority: 'High',
        postedBy: admin._id
      },
      {
        title: '📝 First Unit Test Schedule Released',
        content: 'First Unit Test (FA1) schedule has been announced. Tests will be conducted from April 15 to April 20, 2025. Timetable is posted on notice board. Students must prepare all chapters covered till date.',
        type: 'Exam',
        targetAudience: ['students', 'parents'],
        priority: 'High',
        postedBy: admin._id
      },
      {
        title: '🏖️ Summer Vacation Notice',
        content: 'College will remain closed for Summer Vacation from May 20 to June 15, 2025. New academic year begins June 16, 2025. Best wishes for the vacation.',
        type: 'Holiday',
        targetAudience: ['all'],
        priority: 'Medium',
        postedBy: admin._id
      }
    ]);
    console.log('✅ Announcements created');

    // Create Learning Materials
    await Learning.insertMany([
      {
        title: 'Ancient India - Harappan Civilization',
        subject: 'History',
        class: '1st PUC',
        type: 'Video',
        youtubeUrl: 'https://www.youtube.com/watch?v=example1',
        description: 'Complete lecture on Harappan Civilization covering cities, trade, and culture',
        chapter: 'Chapter 1 - Ancient Civilizations',
        uploadedBy: staff1._id
      },
      {
        title: 'Indian Constitution - Preamble',
        subject: 'Political Science',
        class: 'Both',
        type: 'Video',
        youtubeUrl: 'https://www.youtube.com/watch?v=example2',
        description: 'Understanding the Preamble of Indian Constitution',
        chapter: 'Chapter 2 - Indian Constitution',
        uploadedBy: staff1._id
      },
      {
        title: 'Demand and Supply - Economics Notes',
        subject: 'Economics',
        class: '1st PUC',
        type: 'Notes',
        description: 'Detailed notes on Demand, Supply and Market Equilibrium with diagrams',
        chapter: 'Chapter 3 - Market',
        uploadedBy: staff2._id
      },
      {
        title: 'Social Stratification - Caste System',
        subject: 'Sociology',
        class: 'Both',
        type: 'PDF',
        description: 'PDF notes on Caste System in India - causes, effects and reforms',
        chapter: 'Chapter 5 - Social Stratification',
        uploadedBy: staff2._id
      },
      {
        title: 'Physical Features of India',
        subject: 'Geography',
        class: '1st PUC',
        type: 'Video',
        youtubeUrl: 'https://www.youtube.com/watch?v=example3',
        description: 'Mountain ranges, plains, plateaus and coastal areas of India',
        chapter: 'Chapter 1 - Physical Features',
        uploadedBy: staff3._id
      }
    ]);
    console.log('✅ Learning materials created');

    console.log('\n🎉 Seed completed successfully!');
    console.log('\n📋 LOGIN CREDENTIALS:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('👑 ADMIN (Principal):');
    console.log('   Email: principal@slnpucollege.edu.in');
    console.log('   Password: Admin@1234');
    console.log('');
    console.log('👨‍🏫 STAFF:');
    console.log('   Email: nagaraj@slnpucollege.edu.in');
    console.log('   Password: Staff@1234');
    console.log('');
    console.log('👨‍🎓 STUDENT:');
    console.log('   Email: priya@student.in');
    console.log('   Password: Student@1234');
    console.log('');
    console.log('👨‍👩‍👧 PARENT:');
    console.log('   Email: parent@slnpucollege.edu.in');
    console.log('   Password: Parent@1234');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seed();
