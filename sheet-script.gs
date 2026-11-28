function doPost(e) {
  var ss = SpreadsheetApp.openById('1MRGwWLmeCM4Rt04EH1zPSdmKTvaZx1S-JD6FHrMxDAo');
  var sh = ss.getSheets()[0];
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Received','Name','Phone','Wedding date','Venue / city','Service','Guests','Functions','Notes']);
  }
  var p = e.parameter;
  sh.appendRow([new Date(), p.name, p.phone, p.date, p.city, p.service, p.guests, p.events, p.msg]);
  return ContentService.createTextOutput('ok');
}
