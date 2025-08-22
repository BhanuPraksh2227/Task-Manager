const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user:"bhanuprakas2227@gmail.com",    // Your Gmail address
    pass:"zvvo eonj nssx gfjy",      // Your Gmail app password
  }
});

exports.sendTaskCreationEmail = async (task) => {
  await transporter.sendMail({
    from: process.env.EMAIL,
    to: task.userEmail,
    subject: 'Task Created',
    text: `Your task "${task.title}" has been created and is due on ${task.dueDate}.`
  });
};