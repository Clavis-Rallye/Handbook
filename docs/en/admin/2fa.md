---
title: Two-factor sign-in
---

# Two-factor sign-in (2FA)

With 2FA, the sign-in asks for the password and also for a code from an authenticator app. The code changes every 30 seconds. A person who only knows the password cannot get into the account.

**2FA is mandatory for admins.** Until an admin account has set up 2FA, every sign-in leads to the setup. The rest of the app stays locked until then. For all other roles 2FA is optional.

## Set up

1. Open **Account** in the navigation. The **Profile** page opens.
2. In the **Two-factor authentication** section, tap **Enable 2FA**.
3. Scan the QR code with an authenticator app. Without a camera, type the secret below the QR code by hand. Any app for time-based codes (TOTP) works, for example Aegis, FreeOTP, Google Authenticator, Microsoft Authenticator or a password manager.
4. Enter the six-digit code from the app and tap **Verify and enable**.
5. Save the recovery codes, tick **I have saved my recovery codes** and tap **Finish**.

From now on, the sign-in asks for the password and the code.

## Recovery codes

The setup shows eight recovery codes with eight characters each. Each code works exactly once. With a code you sign in when the phone is missing or the app was installed again.

:::danger Save the codes at once
The app shows the codes only this one time. Save them at once in a safe place, for example in a password manager or printed in a locked cabinet.
:::

## Sign in with 2FA

1. Enter the email address and the password.
2. Enter the current six-digit code from the app and tap **Verify**.

Without the phone, tap **Use a recovery code instead** and enter one of the codes.

A wrong code does not lock the account. You can try again at once. The lock after several failed attempts applies only to the password.

## Turn 2FA off

On the **Profile** page, **Disable 2FA** turns the second factor off. The app asks for the password first. The secret and all recovery codes become invalid. For an admin account, the next sign-in asks for a new setup at once.

## If the second factor is lost

| Situation | What helps |
|-----------|------------|
| Phone lost, **recovery codes available** | Sign in with a recovery code. Then turn 2FA off in the profile and set it up again with the new phone. |
| Phone lost, **no codes left** | The person cannot get into the account. Nobody resets the second factor of another person. The way out is a new account, see below. |

If you renew your own second factor, your own session stays.

A new account for the same address comes about like this:

1. A person with the admin role opens the **Users** page and taps **Delete** at the person.
2. In the dialog, they tick **Anonymize for good right away (GDPR Art. 17, cannot be undone)** and confirm.
3. Then they invite the person again with the same email address.

The tick is needed. An account deleted with the 30 days of grace keeps its address. A new invitation to that address is then refused. The final anonymization cannot be undone.

If the person who lost access is the last admin of the organization, the operator replaces the administration in the operator console, see [Operator console](../operator/console#take-over-the-administration).

:::tip Two admin accounts
Set up two accounts with the admin role from the start, each with its own authenticator app. If one account fails, the other one keeps working.
:::
