const transporter = require("../config/email");
const logger = require("../middlewares/logger");

const sendEmail = async ({ to, subject, html, text }) => {
    const emailUser = (process.env.EMAIL_USER || "").trim();
    const emailPass = (process.env.EMAIL_PASS || "").replace(/\s+/g, "").trim();

    if (!emailUser || !emailPass) {
        const err = new Error("Email credentials (EMAIL_USER / EMAIL_PASS) are not configured");
        logger.error(err.message);
        throw err;
    }

    const fromAddress = (process.env.EMAIL_FROM || "").trim() || `SY Digital <${emailUser}>`;

    try {
        return await transporter.sendMail({
            from: fromAddress,
            to,
            subject,
            html,
            ...(text ? { text } : {}),
        });
    } catch (error) {
        if (error.code === "EAUTH" || /535-5\.7\.8|BadCredentials/i.test(error.message)) {
            logger.error(
                `SMTP authentication failed for ${emailUser}: update EMAIL_PASS with a valid Gmail App Password (${error.message})`
            );
        } else {
            logger.error(`Email delivery failed to ${to}: ${error.message}`);
        }
        throw error;
    }
};

module.exports = {
    sendEmail,
};
