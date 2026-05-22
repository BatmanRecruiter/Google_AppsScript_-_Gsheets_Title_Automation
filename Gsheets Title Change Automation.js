function onOpen(e) {
  // Build the custom menu first so it appears even if other code fails
  try {
    createCustomMenu_();
  } catch (err) {
    console.error('createCustomMenu_ failed:', err);
  }

  // Your existing title write
  try {
    writeTitle_();
  } catch (err) {
    console.error('writeTitle_ (onOpen) failed:', err);
  }
}

function onEdit(e) {
  try {
    writeTitle_();
  } catch (err) {
    console.error('writeTitle_ (onEdit) failed:', err);
  }
}

function writeTitle_() {
  const ss = SpreadsheetApp.getActive();
  const sh = ss.getSheetByName('Internal Dash') || ss.getSheets()[0];
  sh.getRange('A3').setValue(ss.getName()); // adjust cell if needed
}