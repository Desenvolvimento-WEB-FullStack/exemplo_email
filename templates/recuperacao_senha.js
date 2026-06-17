const htmlTemplate = `
  <html>
    <body style="font-family: Arial, sans-serif; background-color: #f4f4f7; margin: 0; padding: 0;">
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
        <tr>
          <td align="center" style="padding: 20px 0;">
            <table width="600" cellpadding="0" cellspacing="0" role="presentation" style="background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 0 30px rgba(0, 0, 0, 0.1);">
              <tr>
                <td style="padding: 20px; text-align: center; background: #33475b; color: #ffffff;">
                  <h1 style="margin: 0; font-size: 24px;">Redefinição de senha</h1>
                </td>
              </tr>
              <tr>
                <td style="padding: 24px; color: #51545e;">
                  <p>Olá,</p>
                  <p>Sua senha foi redefinida com sucesso. Use a nova senha abaixo para acessar sua conta:</p>
                  <p style="font-size: 18px; font-weight: 600; color: #0a84ff;">123456</p>
                  <p>Se você não solicitou essa alteração, entre em contato com o suporte imediatamente.</p>
                  <p style="margin: 24px 0; text-align: center;">
                    <a href="https://mailtrap.io/sending/email_logs" style="display: inline-block; padding: 12px 24px; background: #0a84ff; color: #ffffff; border-radius: 6px; text-decoration: none;">Verificar logs no Mailtrap</a>
                  </p>
                  <p style="color: #6b7280; font-size: 14px;">Obrigado por usar nosso serviço.</p>
                </td>
              </tr>
              <tr>
                <td style="padding: 20px; text-align: center; font-size: 12px; color: #9ca3af; background: #f0f4f8;">
                  <p style="margin: 0;">Escola SENAI</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
`;

export default htmlTemplate;
