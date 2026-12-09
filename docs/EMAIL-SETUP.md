# Email setup: before real families sign up

LearnAble sends three kinds of email: **confirm your email** (sign-up), **reset your password** and, if you ever turn it on, **sign-in links**. Right now Supabase sends them with its built-in test sender, which:

- allows only a few emails per hour for the whole project. When that runs out, new sign-ups fail ("We're sending a lot of emails right now");
- may only deliver to your own team's addresses;
- sends from a generic Supabase address that often lands in spam.

Connecting your own sender fixes all three. It takes about 30 minutes, most of it waiting for DNS.

---

## What you need

1. **A domain you own**, for example `learnable.ng` or `getlearnable.com`. Email providers check that you own the domain you send from; a `vercel.app` address can't be used.
2. **An email provider.** These steps use **Resend**: free for 3,000 emails a month (100 a day), simple, and built for this.

> No domain yet? You can test with **Brevo** (free, 300 a day), which lets you verify a single sender address. Mail from a Gmail address sent through another service is often marked as spam, so use this only for testing and switch to a domain before launch.

---

## Step 1: Set up Resend

1. Create an account at resend.com.
2. Go to **Domains → Add domain**. Use a sending subdomain such as `mail.yourdomain.com`.
3. Resend shows 3 or 4 DNS records (SPF, DKIM and MX). Add each one exactly as shown at the company where you bought the domain, then click **Verify**. This can take a few minutes, sometimes longer.
4. Go to **API Keys → Create API key**. Give it **Sending access** only, for that domain. Copy the key: it is shown once.

Keep the key private. Paste it only into Supabase in the next step, never into the code, a chat or a commit.

## Step 2: Connect it to Supabase

In Supabase, open the project and go to **Authentication → Emails → SMTP Settings**. Turn on **Enable custom SMTP** and fill in:

| Field | Value |
|---|---|
| Sender email | `hello@mail.yourdomain.com` (any name at your verified domain) |
| Sender name | `LearnAble` |
| Host | `smtp.resend.com` |
| Port | `465` |
| Username | `resend` |
| Password | your Resend API key |

Click **Save**.

Then go to **Authentication → Rate Limits** and set **Rate limit for sending emails** to something sensible for launch, for example **60 per hour**. Supabase lowers this to a small number when you first add custom SMTP.

## Step 3: Use the LearnAble email templates

The branded templates are in `supabase/email-templates/`. Their links work even when the email is opened on a different phone or computer from the one used to sign up.

In Supabase go to **Authentication → Emails → Templates**. For each template, set the subject, then replace the whole message body with the contents of the file:

| Supabase template | Subject | File |
|---|---|---|
| Confirm signup | `Confirm your email for LearnAble` | `confirm-signup.html` |
| Reset password | `Reset your LearnAble password` | `reset-password.html` |
| Magic link | `Your LearnAble sign-in link` | `magic-link.html` |
| Change email address | `Confirm your new LearnAble email` | `change-email.html` |

Click **Save** after each one. The logo and Sunny images load from the live site (`/email/learnable-logo.png` and `/email/sunny.png`), so they appear once the site is deployed.

## Step 4: Check the URL settings

In **Authentication → URL Configuration** (already done once, so just confirm):

- **Site URL:** `https://kelvinsonybare-learnable.vercel.app`, or your own domain if you move the app to one
- **Redirect URLs** include `https://kelvinsonybare-learnable.vercel.app/**`

## Step 5: Test it

1. Sign up at `/auth?mode=signup` with an email address you can open. The confirmation email should arrive from **LearnAble** within a minute. Tap the button: you land on "Add a child".
2. Sign out, choose **Forgot password?**, and enter the same email. Tap the button in the reset email, choose a new password, and you land on your dashboard with "Your password has been changed."
3. Try both links on a different device from the one you started on. They should still work.

If an email doesn't arrive, check spam, then **Resend → Emails** to see whether it was sent and why it may have bounced.

---

## Until this is done

With **Confirm email** on and only the built-in sender, sign-ups fail once the hourly email limit is reached. If families are trying the app before you finish this setup, turn **Confirm email** off for now (**Authentication → Sign In / Providers**), and turn it back on as soon as Step 5 works.
