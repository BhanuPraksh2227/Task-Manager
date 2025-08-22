const nodemailer = require('nodemailer');
const Task = require('../models/Task');


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
   user:"bhanuprakas2227@gmail.com",    // Your Gmail address
   pass:"zvvo eonj nssx gfjy",  
  }
});

// Define sendReminder function
function sendReminder(to, subject, text) {
  return transporter.sendMail({
    from: process.env.EMAIL,
    to,
    subject,
    text
  });
}

async function scheduleReminders() {
  const tasks = await Task.find({ completed: false });
  const now = new Date();

  tasks.forEach(task => {
    const dueDate = new Date(task.dueDate);
    // If due in next 24 hours
    if (dueDate - now < 24 * 60 * 60 * 1000 && dueDate - now > 0) {
      sendReminder(
        task.userEmail,
        'Task Reminder',
        `Your task "${task.title}" is due on ${dueDate.toLocaleString()}`
      );
    }
  });
}

// Call this function every hour
setInterval(scheduleReminders, 60 * 60 * 1000);

module.exports = scheduleReminders;
