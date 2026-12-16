/**
 * Portfolio contact form -> Gmail
 *
 * Receives the website's contact form and emails it to the Google account
 * that owns this script, with Reply-To set to the visitor.
 *
 * Setup:
 * 1. Go to https://script.google.com and create a new project.
 * 2. Replace the default code with this file and save.
 * 3. Deploy > New deployment > type "Web app".
 *      Execute as: Me
 *      Who has access: Anyone
 * 4. Authorize when asked, then copy the Web app URL (ends in /exec)
 *    into GMAIL_SCRIPT_URL in src/components/Contact.tsx.
 */

// Where contact form messages are delivered
const TO_EMAIL = 'litsbandiala8@gmail.com';

const MAX_NAME = 100;
const MAX_EMAIL = 200;
const MAX_MESSAGE = 5000;

function doPost(e) {
  const params = (e && e.parameter) || {};

  // Hidden "website" field: real visitors leave it empty, spam bots fill it in
  if (params.website) {
    return json({ ok: true });
  }

  const name = String(params.name || '').trim().slice(0, MAX_NAME);
  const email = String(params.email || '').trim().slice(0, MAX_EMAIL);
  const message = String(params.message || '').trim().slice(0, MAX_MESSAGE);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: 'Please fill in your name, a valid email and a message.' });
  }

  try {
    MailApp.sendEmail({
      to: TO_EMAIL,
      replyTo: email,
      // Gmail only sends from your own address, so show the visitor as the sender name instead
      name: name.replace(/["<>\r\n]/g, '') + ' (' + email + ')',
      subject: 'New portfolio message from ' + name,
      body: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message,
    });
    return json({ ok: true });
  } catch (err) {
    // Shows under Executions in the Apps Script editor
    console.error('Sending failed: ' + err);
    return json({ ok: false, error: 'Could not send the message.' });
  }
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

// Run this once from the Apps Script editor (select "testSend" > Run) to grant
// Gmail permission and check that sending works. The error, if any, shows in the log.
function testSend() {
  MailApp.sendEmail({
    to: TO_EMAIL,
    subject: 'Portfolio contact form test',
    body: 'If you received this, the contact form can send through Gmail.',
  });
  Logger.log('Sent to ' + TO_EMAIL + '. Daily quota left: ' + MailApp.getRemainingDailyQuota());
}
