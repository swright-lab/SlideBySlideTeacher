/**
 * Slide by Slide: makes a Google Form and a results Sheet for the before and after surveys.
 * 1. Go to script.google.com, signed in to your school account. Click New project.
 * 2. Delete what is there, paste this whole file and click Save.
 * 3. Click Run. Approve the permissions it asks for.
 * 4. Open the Execution log. Copy the SITE LINK into js/survey.js.
 * Run it only once. Each run makes a new form.
 */
function makeSurveyForm() {
  var title = 'Slide by Slide survey results';
  var form = FormApp.create(title, true);
  try { form.setPublished(true); } catch (e) {}
  form.setDescription('Your answers from the website are already filled in. Look them over, then click Submit.');
  var fields = [
    ['Path', 'ZZPATHZZ'], ['Tool', 'ZZTOOLZZ'],
    ['Average confidence before (1 to 4)', 'ZZCBZZ'], ['Average confidence after (1 to 4)', 'ZZCAZZ'],
    ['Questions right before (out of 3)', 'ZZKBZZ'], ['Questions right after (out of 3)', 'ZZKAZZ'],
    ['Each skill, before and after', 'ZZSKILLSZZ', true],
    ['Which lesson helped most?', 'ZZHELPEDZZ'], ['What was unclear or needed more?', 'ZZUNCLEARZZ', true],
    ['What will you try next week?', 'ZZNEXTZZ', true], ['What follow-up would help?', 'ZZFOLLOWZZ'],
    ['Name (optional)', 'ZZNAMEZZ']
  ];
  var sample = form.createResponse();
  fields.forEach(function (f) {
    var item = f[2] ? form.addParagraphTextItem() : form.addTextItem();
    item.setTitle(f[0]);
    sample.withItemResponse(item.createResponse(f[1]));
  });
  var link = sample.toPrefilledUrl();

  var book = SpreadsheetApp.create(title);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, book.getId());
  SpreadsheetApp.flush();
  Utilities.sleep(4000);
  book = SpreadsheetApp.openById(book.getId());
  var data = book.getSheets().filter(function (s) { return s.getFormUrl(); })[0];
  if (data) {
    var name = "'" + data.getName().replace(/'/g, "''") + "'!";
    var sum = book.insertSheet('Summary', 0);
    sum.appendRow(['Path', 'Teachers with both surveys', 'Confidence before (1-4)', 'Confidence after (1-4)', 'Change', 'Questions right before (of 3)', 'Questions right after (of 3)', 'Change']);
    ['Build your first deck', 'Make slides students respond to', 'Try the new tools'].forEach(function (p, i) {
      var r = i + 2;
      // Only teachers who took both surveys count, so before and after compare the same people.
      var both = name + 'B2:B=$A' + r + ',' + name + 'D2:D<>"",' + name + 'E2:E<>""';
      var avg = function (c) { return '=IFERROR(AVERAGE(FILTER(VALUE(' + name + c + '2:' + c + '),' + both + ')),"")'; };
      sum.getRange(r, 1, 1, 8).setValues([[p,
        '=IFERROR(ROWS(FILTER(' + name + 'B2:B,' + both + ')),0)',
        avg('D'), avg('E'), '=IF(C' + r + '="","",D' + r + '-C' + r + ')',
        avg('F'), avg('G'), '=IF(F' + r + '="","",G' + r + '-F' + r + ')']]);
    });
    sum.getRange('A1:H1').setFontWeight('bold').setWrap(true);
    sum.getRange('C2:H4').setNumberFormat('0.0');
    sum.setColumnWidth(1, 240);
  }
  Logger.log('SITE LINK (paste into js/survey.js):\n' + link);
  Logger.log('RESULTS SHEET:\n' + book.getUrl());
  Logger.log('EDIT THE FORM:\n' + form.getEditUrl());
}
