Developer notes — setting up email (Resend) and owner steps

1) Setting the Resend API key (developer)
- In Supabase, open the project and go to "Functions" → select the function `send-booking-email`.
- Set a secret named `RESEND_API_KEY` with your Resend API key value.
  - In local development you can set `RESEND_API_KEY` in your Deno environment or use a `.env` and a secrets loader.
- Verify the domain at https://resend.com/domains if you want to send confirmation emails to customers (not just the account owner).
- After adding the secret, redeploy or restart the function so it picks up the new environment variable.

2) Quick troubleshooting when booking fails
- If the function returns an error saying "Missing RESEND_API_KEY", the secret above is not configured.
- Check function logs in Supabase (Functions → Logs) for detailed errors from the function.
- If the function logs show a network or 4xx/5xx response from Resend, copy the message and share it with the developer or support.

3) Owner guide: how to upload and update spare parts (non-technical)
- Sign in to the website using the same account the owner uses. If you don't have an account, ask the site administrator to create one and assign the "owner" role.
- After signing in, open the main menu and click "Dashboard".
- In the Dashboard choose the "Spares" tab.

To add a spare part:
- Click the "Add New Spare" form.
- Enter the Name and Price (required). You can add a short description and select a category (optional).
- Click "Add Spare". You will see the new spare listed below.

To add or update the product image:
- Find the spare in the list and use the "Update Image" file input to choose a photo from your phone or computer.
- The site will upload the image automatically and show it in the listing.

To update availability or delete a spare:
- Toggle the "In Stock" switch to mark as available/unavailable.
- Use the delete (trash) button to remove a spare permanently.

Tips for the owner (simple best practices):
- Use clear photos and short descriptions (1–2 sentences).
- Use simple category names like "Spark Plugs", "Cameras", "Alarms" so customers can find items easily.
- If you need help or want bulk uploads, contact the developer to add CSV import or a simpler mobile flow.

4) If you want help
- If any step is unclear or you need the developer to configure email sending or create your owner account, share the Supabase project access or ask the developer to perform the setup.
