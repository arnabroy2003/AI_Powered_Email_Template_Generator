const emailService = require("../services/emailService");

async function generateEmail(req, res) {
  try {
    const { purpose, recipient_name, tone } = req.body;

    if (!purpose || !recipient_name || !tone) {
      return res.status(400).json({
        success: false,
        message:
          "purpose, recipient_name and tone are required."
      });
    }
    
    if (
      typeof purpose !== "string" ||
      typeof recipient_name !== "string" ||
      typeof tone !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields must be strings."
      });
    }

    if (
      !purpose.trim() ||
      !recipient_name.trim() ||
      !tone.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Fields cannot be empty."
      });
    }

    if (
      purpose.length > 1000 ||
      recipient_name.length > 100 ||
      tone.length > 50
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields are too long."
      });
    }

    const result = await emailService.generateEmail({
      purpose: purpose.trim(),
      recipient_name: recipient_name.trim(),
      tone: tone.trim()
    });

    return res.status(200).json({
      success: true,
      email: result.email,
      response_time_ms: result.response_time_ms
    });
  } catch (error) {
    console.error("Email generation error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to generate email. Please try again."
    });
  }
}

module.exports = { generateEmail };
