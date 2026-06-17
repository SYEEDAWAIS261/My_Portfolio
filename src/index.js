const functions = require('firebase-functions');
const nodemailer = require('nodemailer');

// Create a transporter object using SMTP transport
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-email-password'
  }
});

exports.sendEmailNotification = functions.https.onCall((data, context) => {
  const { name, email, subject, message } = data;

  const mailOptions = {
    from: 'your-email@gmail.com',
    to: 'awaissyeed1@gmail.com',
    subject: `Message from ${name}: ${subject}`,
    text: `Message: ${message}\n\nFrom: ${name}\nEmail: ${email}`
  };

  return transporter.sendMail(mailOptions)
    .then(() => {
      console.log('Email sent successfully');
      return { success: true };
    })
    .catch(error => {
      console.error('Error sending email:', error);
      throw new functions.https.HttpsError('internal', 'Unable to send email');
    });
});
