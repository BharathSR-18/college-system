const User = require('../models/User');
const Marks = require('../models/Marks');

// Simple rule-based AI chatbot responses (no external API needed)
const getAIResponse = (message, userContext) => {
  const msg = message.toLowerCase().trim();
  const { name, class: cls, subjects } = userContext;

  // Greetings
  if (/^(hi|hello|hey|namaste|good morning|good evening)/.test(msg)) {
    return `ನಮಸ್ಕಾರ ${name}! 👋 I'm your college AI assistant. How can I help you today?\n\n📚 I can help you with:\n• Study tips & schedules\n• Subject information\n• Exam preparation\n• College information\n\nWhat do you need?`;
  }

  // Attendance
  if (msg.includes('attendance')) {
    return `📊 **Attendance Tips:**\n\n✅ Minimum 75% attendance is required to appear for exams.\n\n🎯 Tips to maintain good attendance:\n• Set daily alarm 30 mins before class\n• Inform staff if you're sick\n• Never skip Monday/Friday classes\n\nCheck your attendance in the **Attendance** section of your dashboard.`;
  }

  // Study planner
  if (msg.includes('study plan') || msg.includes('schedule') || msg.includes('timetable')) {
    const subjectList = subjects?.length > 0 ? subjects.join(', ') : 'History, Political Science, Economics, Sociology, Geography, Kannada, English';
    return `📅 **Daily Study Planner for ${cls || '1st PUC'}:**\n\n⏰ **Morning (6:00 AM - 8:00 AM)**\n• Revise previous day's notes\n• Read newspaper (for Political Science/Current Affairs)\n\n🏫 **College Hours** → Attend all classes\n\n📖 **Evening (4:00 PM - 7:00 PM)**\n• ${subjectList.split(', ')[0]} - 1 hour\n• ${subjectList.split(', ')[1] || 'Economics'} - 1 hour\n• Break - 15 mins\n• Other subjects - 45 mins\n\n🌙 **Night (8:00 PM - 9:30 PM)**\n• Write notes & practice questions\n\n💡 **Tip:** Study ${subjectList.split(', ')[0]} with maps and timelines!`;
  }

  // Exam tips
  if (msg.includes('exam') || msg.includes('marks') || msg.includes('test')) {
    return `📝 **Exam Preparation Tips:**\n\n1️⃣ **Start early** - Don't wait for last minute\n2️⃣ **Previous papers** - Solve last 5 years question papers\n3️⃣ **Diagrams** - Draw neat diagrams for Geography & Sociology\n4️⃣ **Key points** - Write 5 key points for each chapter\n5️⃣ **Group study** - Study with friends for difficult topics\n\n📌 **Important:** Check the Online Exams section for practice tests!`;
  }

  // History subject help
  if (msg.includes('history')) {
    return `📜 **History Study Tips:**\n\n✅ **For 1st PUC:**\n• Focus on Ancient & Medieval India\n• Remember dates with mnemonics\n• Draw timelines\n\n✅ **For 2nd PUC:**\n• Modern India & World History\n• Connect events cause → effect\n• Practice map work\n\n🎥 Watch video lectures in the **Learning** section!\n\n📚 Key chapters to focus: Delhi Sultanate, Mughal Empire, British Colonial Rule, Independence Movement`;
  }

  // Political Science
  if (msg.includes('political') || msg.includes('civics')) {
    return `🏛️ **Political Science Tips:**\n\n📖 **Key Topics:**\n• Indian Constitution - Articles & Amendments\n• Fundamental Rights & Duties\n• Parliament Structure\n• Election Commission\n• State Government\n\n💡 **Study Method:**\n• Make flowcharts for government structure\n• Read newspaper for current political events\n• Practice essay-type answers\n\n🎥 Check **Learning** section for video lectures!`;
  }

  // Economics
  if (msg.includes('economics') || msg.includes('eco')) {
    return `📈 **Economics Study Tips:**\n\n📊 **Important Topics:**\n• Demand & Supply curves\n• National Income concepts (GDP, GNP, NNP)\n• Money & Banking\n• Government Budget\n• Indian Economy\n\n💡 **Tips:**\n• Draw all graphs neatly\n• Learn definitions precisely\n• Practice numerical problems daily\n• Connect theory to real-life examples`;
  }

  // Geography
  if (msg.includes('geography') || msg.includes('geo')) {
    return `🗺️ **Geography Tips:**\n\n🌍 **Important Topics:**\n• Physical features of India\n• Rivers, Mountains, Plains\n• Climate & Rainfall\n• Natural Resources\n• Population & Settlement\n\n✏️ **Practice:**\n• Draw India map daily\n• Mark rivers & states\n• Learn capital cities\n• Practice diagrams of landforms`;
  }

  // Sociology
  if (msg.includes('sociology') || msg.includes('social')) {
    return `👥 **Sociology Tips:**\n\n📚 **Key Topics:**\n• Social Institutions (Family, Education, Religion)\n• Social Stratification (Caste, Class)\n• Social Change & Modernization\n• Indian Social Problems\n\n✍️ **Answer Writing Tips:**\n• Define the concept first\n• Give examples from Indian society\n• Use sociologist names (Durkheim, Weber)\n• Minimum 6 points for 8-mark questions`;
  }

  // College info
  if (msg.includes('principal') || msg.includes('college') || msg.includes('contact')) {
    return `🏫 **Sri Lakshminarasimhaswamy Arts & Commerce PU College**\n\n👨‍💼 **Principal:** Rangaswamy J\n📞 **Contact:** 9341112393\n📍 **Location:** Horakeredevarapura, Holalkere Taluk, Chitradurga District, Karnataka - 577557\n\n🕐 **College Hours:** 9:00 AM - 4:00 PM\n📅 **Working Days:** Monday to Saturday`;
  }

  // Default
  return `🤖 I understand you're asking about: **"${message}"**\n\nI can help you with:\n• 📚 **Study tips** - Ask "study plan" or subject name\n• 📊 **Attendance** - Ask "attendance tips"\n• 📝 **Exam prep** - Ask "exam tips"\n• 🏫 **College info** - Ask "college contact"\n• 📖 **Subjects:** History, Political Science, Economics, Sociology, Geography\n\nPlease ask more specifically and I'll help you better! 😊`;
};

// @POST /api/ai/chat
const aiChat = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ success: false, message: 'Message required' });
    const userContext = { name: req.user.name, class: req.user.class, subjects: req.user.subjects };
    const response = getAIResponse(message, userContext);
    res.json({ success: true, response, timestamp: new Date() });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @POST /api/ai/study-planner
const generateStudyPlan = async (req, res) => {
  try {
    const { subjects, hoursPerDay, examDate } = req.body;
    const subjectList = subjects || req.user.subjects || ['History', 'Political Science', 'Economics', 'Sociology', 'Geography'];
    const hours = hoursPerDay || 4;
    const hoursPerSubject = Math.floor(hours / subjectList.length);

    const plan = {
      dailySchedule: [
        { time: '6:00 AM - 7:00 AM', activity: 'Morning revision - Yesterday\'s notes' },
        { time: '9:00 AM - 4:00 PM', activity: 'College Classes' },
        ...subjectList.map((sub, i) => ({
          time: `${4 + i}:00 PM - ${5 + i}:00 PM`,
          activity: `${sub} - Chapter reading & notes`
        })),
        { time: '8:30 PM - 9:30 PM', activity: 'Practice questions & writing' },
        { time: '9:30 PM - 10:00 PM', activity: 'Review & next day planning' }
      ],
      weeklyFocus: subjectList.reduce((acc, sub, i) => {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        acc[days[i % 6]] = sub;
        return acc;
      }, {}),
      tips: [
        'Maintain a dedicated study notebook for each subject',
        'Revise within 24 hours of learning for better retention',
        'Take 10-minute breaks every 45 minutes',
        'Solve previous year question papers on weekends'
      ]
    };
    res.json({ success: true, plan });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { aiChat, generateStudyPlan };
