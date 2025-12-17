Boni Care — Owner Quick Guide (One Page)

Purpose
- This short guide helps the shop owner add and maintain spare parts on the Boni Care website. It's written for non-technical users — follow each step on the website.

Before you start
- Make sure you have an owner account. If you don't, ask the site administrator to create one and assign the "owner" role.
- Use a phone or laptop with photos of your spares ready to upload.

Quick Steps (Add a spare)
1. Sign in
   - Go to the Boni Care website and sign in using your account.
   - Open the main menu and click "Dashboard".
2. Open the Spares tab
   - In the Dashboard, click the "Spares" tab to manage spare parts.
3. Add a new spare
   - Under "Add New Spare" enter:
     - Name: Clear product name (e.g., "Spark Plug - NGK BKR5E").
     - Price: Enter the price in KES (numbers only).
     - Category: Choose a category (optional) — helps customers find items.
     - Description: Short summary (1–2 lines).
     - Image: (optional) Click the file input and select a clear photo from your phone or computer.
   - Click the "Add Spare" button.
   - After adding, the spare will appear in the list below.

Update image or details
- Update image: Find the spare in the list, and use the "Update Image" file input to choose a new photo. The system uploads and replaces the image automatically.
- Edit details: Currently, name/price/description are changed by removing and re-adding the spare in this UI. If you need inline edit support, ask the developer to enable editing.

Mark available / unavailable
- Use the "In Stock" switch on each spare card to mark the item available (green) or unavailable (grey).

Delete a spare
- Use the trash (delete) button on the spare card to remove it permanently.

Photo tips
- Use a plain background and good lighting.
- Take one close-up and one showing the whole part.
- Keep file sizes reasonably small (under 5MB) to upload quickly.

Troubleshooting (non-technical)
- Upload failed: Try again and use a smaller photo. If still failing, contact the developer and share the spare name and time of upload.
- Can't sign in or not seeing Dashboard: Ask the administrator to confirm your account has the "owner" role.

Need bulk uploads?
- If you have many parts, ask the developer to enable CSV import. A bulk import can add many items at once and is faster than manual entry.

Want a printable PDF?
- Open this file in VS Code or GitHub and choose "Print" → "Save as PDF".
- Or, if you have Pandoc installed, run this in PowerShell (optional):

```powershell
pandoc OWNER_GUIDE.md -o OWNER_GUIDE.pdf
```

Who to contact
- For account issues or feature requests (CSV import, editing inline, pricing rules), contact the site developer and provide:
  - Your Supabase project name or site URL
  - Your owner account email
  - A short description of what you need

Short checklist for new items
- Clear name
- Price in KES
- One short description
- One clear photo
- Category (if known)

Thank you — this guide is designed to get you up and running quickly. If you want, I can prepare a one-page PDF with screenshots and numbered callouts next (add `screenshots`), or create a short screencast showing the exact clicks.
