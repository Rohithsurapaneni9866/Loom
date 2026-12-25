const nodemailer = require('nodemailer');

const sendEmail = async (email, subject, text) => {
    try {
        let transporter;

        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            // Use real email (e.g., Gmail)
            console.log(`📧 Sending email via Gmail (${process.env.EMAIL_USER}) to: ${email}`);
            transporter = nodemailer.createTransport({
                host: 'smtp.gmail.com',
                port: 587,
                secure: false,
                auth: {
                    user: process.env.EMAIL_USER.trim(),
                    pass: process.env.EMAIL_PASS.trim(),
                },
            });
        } else {
            // Generate test SMTP service account from ethereal.email
            console.log('📧 No EMAIL_USER/EMAIL_PASS set. Using Ethereal test account...');
            let testAccount = await nodemailer.createTestAccount();
            transporter = nodemailer.createTransport({
                host: "smtp.ethereal.email",
                port: 587,
                secure: false,
                auth: {
                    user: testAccount.user,
                    pass: testAccount.pass,
                },
            });
        }

        // Verify the transporter connection first
        await transporter.verify();
        console.log('✅ SMTP connection verified successfully');

        const info = await transporter.sendMail({
            from: `"Loom Platform" <${process.env.EMAIL_USER || 'noreply@loom.com'}>`,
            to: email,
            subject: subject,
            text: text,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 20px;">
                    <div style="text-align: center; padding: 20px 0; border-bottom: 2px solid #3b82f6;">
                        <h2 style="color: #3b82f6; margin: 0;">📚 LOOM</h2>
                    </div>
                    <div style="padding: 30px 0;">
                        <p style="font-size: 16px; color: #333;">${text}</p>
                    </div>
                    <div style="padding-top: 20px; border-top: 1px solid #eee; text-align: center;">
                        <p style="font-size: 12px; color: #999;">This is an automated message from Loom Platform. Do not reply.</p>
                    </div>
                </div>
            `
        });

        console.log("✅ Email sent successfully! Message ID:", info.messageId);
        if (!process.env.EMAIL_USER) {
            console.log("📬 Preview URL:", nodemailer.getTestMessageUrl(info)); // Show this in the console for user testing
        }

        return info;
    } catch (error) {
        console.error("❌ Email not sent. Error:", error.message);
        console.error("   Full error:", error);
        throw new Error(`Email sending failed: ${error.message}`);
    }
};

module.exports = sendEmail;
