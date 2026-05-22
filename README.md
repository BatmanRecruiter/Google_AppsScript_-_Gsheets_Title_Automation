Internal Dash Title Sync
A lightweight Google Apps Script for Google Sheets that auto-writes the spreadsheet's name into a header cell on the Internal Dash tab whenever the file is opened or edited.

Features
Auto-sync title — copies the spreadsheet's filename into cell A3 of the Internal Dash sheet so the dashboard header always matches the file name.

Runs on open — onOpen(e) simple trigger fires every time the spreadsheet is loaded.

Runs on edit — onEdit(e) simple trigger keeps the title fresh after any cell change.

Resilient — wraps each step in try/catch so a failure in one routine doesn't block the rest of onOpen from running.

Custom menu hook — calls createCustomMenu_() first inside onOpen so the menu still appears even if the title write fails (function expected to be defined in a companion file).

Graceful fallback — if no sheet named Internal Dash exists, the script writes to the first sheet in the workbook instead.

Installation
Open the target Google Sheet → Extensions → Apps Script.

Paste the contents of this repo's .js file into Code.gs (or a new script file in the same project).

Make sure a createCustomMenu_() function exists somewhere in the project — otherwise the onOpen try/catch will log an error and skip menu creation.

Click Save (💾) and name the project.

From the function dropdown, select onOpen and click Run once to authorize the script.

Reload the spreadsheet — A3 of Internal Dash will populate with the file name.

Note: This must be a container-bound script (created via Extensions → Apps Script from inside the sheet). Standalone scripts cannot use simple triggers like onOpen/onEdit against the host file.

Usage
On open — opening the file refreshes Internal Dash!A3 with the current spreadsheet name.

On edit — any cell edit anywhere in the workbook re-runs the title write, so renaming the file and making any small edit will update the cell immediately.

Manual run — you can also run writeTitle_ directly from the Apps Script editor for a one-off refresh.

Configuration
Target sheet name: edit the string 'Internal Dash' in writeTitle_() to point at a different tab.

Target cell: change 'A3' in sh.getRange('A3') to any cell address.

Fallback behavior: removing || ss.getSheets()[0] will make the script no-op when Internal Dash is missing instead of writing to the first sheet.

How It Works
SpreadsheetApp.getActive() grabs the active spreadsheet.

ss.getSheetByName('Internal Dash') looks up the dashboard tab; falls back to ss.getSheets()[0] if not found.

sh.getRange('A3').setValue(ss.getName()) writes the spreadsheet's filename into the target cell.

Requirements
Google account with edit access to the target spreadsheet.

Script must be bound to the spreadsheet.

Authorization scope: SpreadsheetApp (read sheet name, write cell value).

A createCustomMenu_() function defined elsewhere in the project (optional but referenced in onOpen).

Troubleshooting
A3 not updating on open: run onOpen manually from the Apps Script editor once and reload the sheet to grant authorization.

onEdit not firing: simple onEdit triggers don't run for changes made by other scripts or external API calls — only direct user edits in the UI.

Console errors about createCustomMenu_: define the function in a companion file or remove the createCustomMenu_() call from onOpen.

Wrong sheet getting the title: confirm your dashboard tab is named exactly Internal Dash (case-sensitive, no trailing spaces).
