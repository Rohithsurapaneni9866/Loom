const twilio = require('twilio');

const sendSMS = async (to, body) => {
    try {
        const accountSid = process.env.TWILIO_ACCOUNT_SID;
        const authToken = process.env.TWILIO_AUTH_TOKEN;
        const fromPhone = process.env.TWILIO_PHONE_NUMBER;

        if (!accountSid || !authToken || !fromPhone) {
            console.warn("Twilio credentials missing. SMS not sent to:", to);
            return;
        }

        const client = twilio(accountSid, authToken);
        const message = await client.messages.create({
            body: body,
            from: fromPhone,
            to: to
        });

        console.log("SMS sent: %s", message.sid);
    } catch (error) {
        console.error("SMS not sent", error);
        throw new Error('SMS sending failed');
    }
};

module.exports = sendSMS;
