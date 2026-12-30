# Lotus Groups & Avaneetha MD Dashboard

Static page. With `CLIENT_ID` empty in `config.js` it runs on sample data.

## Sheet layout (one spreadsheet per company)

| Tab | Columns (header row) |
|---|---|
| Sales | Month, Segment, Target, Actual |
| Cash | Month, Cash, Collections, Receivables, Overdue |
| Stock | Item, Units, Value, Days |

Month is plain text like `2026-12`. Cash has one row per month. Stock is the current position.

## Turn on Google sign-in

1. In [Google Cloud Console](https://console.cloud.google.com/), create a project and enable **Google Sheets API**.
2. Configure the OAuth consent screen and add the MD's account as a test user.
3. Create an **OAuth client ID** of type *Web application*. Add your GitHub Pages origin (`https://<user>.github.io`) to *Authorised JavaScript origins*.
4. Put the client ID and both sheet IDs in `config.js`.
5. Share each sheet with the MD's Google account only (Viewer).

The sheet sharing is what protects the data. The page and its code are public.

## Test

    node test.js
