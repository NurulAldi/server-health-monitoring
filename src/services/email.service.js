const { transporter } = require('../config/mail');
require('dotenv').config();

/**
 * Service untuk mengirim email alert
 */
class EmailService {
  /**
   * Mengirim email alert ketika threshold terlampaui
   * @param {Object} server - Data server
   * @param {String} alertType - Jenis alert (cpu/ram/disk)
   * @param {Number} value - Nilai aktual
   * @param {Number} threshold - Threshold yang dilampaui
   */
  async sendAlert(server, alertType, value, threshold) {
    try {
      const mailOptions = {
        from: process.env.EMAIL_FROM,
        to: process.env.EMAIL_TO,
        subject: `🚨 SHMS Alert: ${alertType.toUpperCase()} Threshold Exceeded - ${server.name}`,
        html: this.generateEmailTemplate(server, alertType, value, threshold),
      };

      const info = await transporter.sendMail(mailOptions);
      console.log(`Alert email sent: ${info.messageId}`);
      return true;
    } catch (error) {
      console.error('Error sending alert email:', error.message);
      return false;
    }
  }

  /**
   * Generate HTML template untuk email alert
   */
  generateEmailTemplate(server, alertType, value, threshold) {
    const comparisonSymbol = alertType === 'disk' ? '<' : '>';
    const status = this.getAlertStatus(alertType, value, threshold);

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #dc3545; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f8f9fa; padding: 20px; margin-top: 20px; }
          .info-row { margin: 10px 0; padding: 10px; background-color: white; border-left: 4px solid #dc3545; }
          .footer { margin-top: 20px; padding: 10px; text-align: center; font-size: 12px; color: #666; }
          .status-${status} { color: #dc3545; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>⚠️ Server Health Alert</h1>
          </div>
          <div class="content">
            <h2>Alert Details</h2>
            <div class="info-row">
              <strong>Server Name:</strong> ${server.name}
            </div>
            <div class="info-row">
              <strong>Server IP:</strong> ${server.ip}
            </div>
            <div class="info-row">
              <strong>Location:</strong> ${server.location}
            </div>
            <div class="info-row">
              <strong>Alert Type:</strong> <span class="status-${status}">${alertType.toUpperCase()}</span>
            </div>
            <div class="info-row">
              <strong>Current Value:</strong> <span class="status-${status}">${value}%</span>
            </div>
            <div class="info-row">
              <strong>Threshold:</strong> ${comparisonSymbol} ${threshold}%
            </div>
            <div class="info-row">
              <strong>Timestamp:</strong> ${new Date().toLocaleString('id-ID')}
            </div>
          </div>
          <div class="footer">
            <p>This is an automated message from Server Health Monitoring System (SHMS)</p>
            <p>Please check your server immediately</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  /**
   * Menentukan status alert berdasarkan severity
   */
  getAlertStatus(alertType, value, threshold) {
    if (alertType === 'disk') {
      return value < threshold / 2 ? 'critical' : 'warning';
    }
    return value > threshold * 1.2 ? 'critical' : 'warning';
  }
}

module.exports = new EmailService();
