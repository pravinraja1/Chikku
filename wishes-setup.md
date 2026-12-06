# Wishes Wall setup (5 minutes)

The invite is a static page, so it cannot write to your private Google Sheet directly.
A tiny Apps Script web app sits in between.

1. Open the sheet: https://docs.google.com/spreadsheets/d/1xou18EVKg2D3SWiN-mtYpMHZuueTrqSgeNYE8G0fNLc/edit
   Optional: type `Time`, `Name`, `Wish` in row 1 (the script appends below the last row; if you add headers, the wall still works).
2. Menu: **Extensions > Apps Script**.
3. Delete the sample code, paste the whole of `wishes-apps-script.gs`, click **Save**.
4. Click **Deploy > New deployment > gear icon > Web app**.
   - Description: Wishes
   - **Execute as: Me**
   - **Who has access: Anyone**
5. Click **Deploy**, approve the permission prompts (Advanced > Go to project), and copy the **Web app URL** (ends in `/exec`).
6. In `index.html` find `var WISH_ENDPOINT=''` and paste the URL between the quotes. Re-publish the page.
7. Test: open the invite, send a wish, check a new row appears in the sheet and the wish shows on the wall.

Notes
- After you edit the script, use **Deploy > Manage deployments > Edit > New version**; the URL stays the same.
- Anyone with the page can post. The page limits length, strips HTML, allows 1 wish per 20 seconds and has a honeypot; a determined person can still post directly to the URL. Delete rows in the sheet to remove wishes.
- Wishes are public to everyone who opens the invite (the latest 30).

## Shared heart counter (added later)

The heart button's count is shared across all guests through the same web app (stored in script properties, not in the sheet).

**Redeploy after changing the script:** Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy. The `/exec` URL stays the same.

If Google asks you to re-authorise (the script now uses PropertiesService and LockService), click Review permissions and allow it, then redeploy as above.

Test: open `YOUR_URL/exec?action=hearts` in a browser; you should see `{"hearts":0}`. A plain `YOUR_URL/exec` still returns the wishes list. To reset the count, Project Settings > Script properties > edit `hearts`.
