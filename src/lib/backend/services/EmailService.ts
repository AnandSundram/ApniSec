export class EmailService {
  async sendWelcomeEmail(email: string, name: string): Promise<void> {
    // Placeholder for real email delivery. For now, log to server.
    console.info(`[EmailService] Sent welcome email to ${email} for ${name}`);
  }
}






