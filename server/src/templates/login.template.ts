import type { LoginTemplates } from "../types/templates/login.types.js";

const loginTemplate = ({
  name,
  deviceInfo,
  location,
  loginTime,
}: LoginTemplates) => {
  const locationText =
    typeof location === "string"
      ? location
      : [location.city, location.region, location.country]
          .filter((part) => part && part !== "Unknown")
          .join(", ");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>New Sign-In Alert</title>
  <style type="text/css">
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body { margin: 0 !important; padding: 0 !important; width: 100% !important; background-color: #060606; }

    @media only screen and (max-width: 600px) {
      .outer-padding {
        padding: 16px 10px !important;
      }
      .email-container {
        width: 100% !important;
        max-width: 100% !important;
        border-radius: 8px !important;
      }
      .header-padding {
        padding: 20px 20px !important;
      }
      .body-padding {
        padding: 24px 20px !important;
      }
      .footer-padding {
        padding: 18px 20px !important;
      }
      .heading-title {
        font-size: 17px !important;
      }
      .details-cell {
        padding: 14px 16px !important;
      }
      .detail-label,
      .detail-value {
        display: block !important;
        width: 100% !important;
        text-align: left !important;
        padding: 2px 0 !important;
      }
      .detail-value {
        padding-bottom: 10px !important;
      }
      .detail-value-last {
        padding-bottom: 0 !important;
      }
      .cta-table {
        width: 100% !important;
      }
      .cta-button {
        display: block !important;
        width: 100% !important;
        box-sizing: border-box !important;
        text-align: center !important;
        padding: 14px 20px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #060606; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #FFFFFF;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #060606;">
    <tr>
      <td align="center" class="outer-padding" style="padding: 40px 20px;">
        <!--[if (gte mso 9)|(IE)]>
        <table role="presentation" align="center" border="0" cellspacing="0" cellpadding="0" width="560">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" class="email-container" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 560px; background-color: #161913; border: 1px solid #262b21; border-radius: 10px; overflow: hidden;">
          
          <!-- Header -->
          <tr>
            <td class="header-padding" style="background-color: #C0F848; padding: 24px 32px; text-align: center;">
              <h1 style="margin: 0; color: #060606; font-size: 20px; font-weight: 700; letter-spacing: 0.3px;">
                Kredo
              </h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td class="body-padding" style="padding: 32px;">
              <h2 class="heading-title" style="margin: 0 0 16px; font-size: 18px; line-height: 1.3; color: #FFFFFF;">
                New sign-in detected
              </h2>
              <p style="margin: 0 0 20px; font-size: 15px; line-height: 1.6; color: #c7cdc2;">
                Hi <strong style="color: #FFFFFF;">${name}</strong>, we noticed a new login to your account. Here are the details:
              </p>

              <!-- Details Card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #060606; border: 1px solid #262b21; border-radius: 8px; margin-bottom: 24px;">
                <tr>
                  <td class="details-cell" style="padding: 16px 20px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="font-size: 14px; line-height: 1.6;">
                      <tr>
                        <td class="detail-label" valign="top" style="width: 84px; padding: 4px 8px 4px 0; color: #C0F848; font-weight: 700;">Time:</td>
                        <td class="detail-value" valign="top" style="padding: 4px 0; color: #FFFFFF; word-break: break-word;">${loginTime}</td>
                      </tr>
                      <tr>
                        <td class="detail-label" valign="top" style="width: 84px; padding: 4px 8px 4px 0; color: #C0F848; font-weight: 700;">Device:</td>
                        <td class="detail-value" valign="top" style="padding: 4px 0; color: #FFFFFF; word-break: break-word;">${deviceInfo}</td>
                      </tr>
                      <tr>
                        <td class="detail-label" valign="top" style="width: 84px; padding: 4px 8px 4px 0; color: #C0F848; font-weight: 700;">Location:</td>
                        <td class="detail-value detail-value-last" valign="top" style="padding: 4px 0; color: #FFFFFF; word-break: break-word;">${locationText || "Unknown Location"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin: 0 0 24px; font-size: 14px; line-height: 1.6; color: #c7cdc2;">
                If this was you, no further action is needed. If you didn't sign in, please reset your password immediately to keep your account safe.
              </p>

              <!-- CTA Button -->
              <table role="presentation" class="cta-table" cellpadding="0" cellspacing="0" border="0" style="margin: 0 auto;">
                <tr>
                  <td align="center" style="background-color: #C0F848; border-radius: 6px;">
                    <a href="{{resetPasswordUrl}}" class="cta-button" style="display: inline-block; padding: 12px 28px; font-size: 14px; font-weight: 700; color: #060606; text-decoration: none; border-radius: 6px;">
                      Secure My Account
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer-padding" style="background-color: #060606; padding: 20px 32px; text-align: center; border-top: 1px solid #262b21;">
              <p style="margin: 0; font-size: 12px; line-height: 1.6; color: #8c9486;">
                This is an automated security notification from Kredo.<br />
                Please do not reply directly to this email.
              </p>
            </td>
          </tr>

        </table>
        <!--[if (gte mso 9)|(IE)]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
};

export default loginTemplate;
