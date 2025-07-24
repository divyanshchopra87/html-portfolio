const { InternalAudit } = require('./models');
const { AUDIT_STATUS } = require('./constants');
const asyncHandler = require('./utils/asyncHandler');
const { zonedTimeToUtc, utcToZonedTime } = require('date-fns-tz');
const { startOfDay, subDays } = require('date-fns');
const { Op } = require('sequelize');

// Calculates midnight (00:00:00) of the current day in Asia/Kolkata and returns it in UTC so it can
// be safely compared with UTC timestamps coming from the database.
function getTodayMidnightInKolkataAsUTC() {
  const zone = 'Asia/Kolkata';
  const zoned = utcToZonedTime(new Date(), zone);           // convert "now" to Kolkata clock time
  const startOfTodayZoned = startOfDay(zoned);              // 00:00 today – still Kolkata clock time
  return zonedTimeToUtc(startOfTodayZoned, zone);           // store/compare in UTC
}

// Sends reminder e-mails to auditors whose audit starts in ≤ 7 days.
// ‑ Fix #1  Syntax: removed the duplicate declaration of todayMidnightKolkata that broke the file.
// ‑ Fix #2  Performance: push the “audit starts within next 7 days” filter down to the DB instead of
//           reading every AUDIT_PENDING record into memory.
// ‑ Fix #3  Security: avoid logging full audit records to keep PII out of log files.
const handleAutoAuditorEmail = asyncHandler(async () => {
  const todayMidnightUTC = getTodayMidnightInKolkataAsUTC();
  const sevenDaysAheadUTC = subDays(todayMidnightUTC, -7); // i.e. today + 7 days

  // Pull only the records we might actually e-mail about
  const preReminder = await InternalAudit.findAll({
    where: {
      status: AUDIT_STATUS.AUDIT_PENDING,
      auditDateFrom: { [Op.lte]: sevenDaysAheadUTC },
    },
  });

  if (!preReminder.length) {
    console.info('handleAutoAuditorEmail → no records requiring reminders');
    return;
  }

  const paredData = preReminder.filter((audit) => {
    if (!audit.auditDateFrom) return false;

    const auditStartUTC = new Date(audit.auditDateFrom);
    const reminderThresholdUTC = subDays(auditStartUTC, 7);
    return todayMidnightUTC >= reminderThresholdUTC;
  });

  console.info('handleAutoAuditorEmail → %d reminders to send', paredData.length);
  // DO NOT log the entire records – just log IDs so we don’t leak details
  console.debug('Reminder IDs:', paredData.map((a) => a.auditId));

  // … trigger e-mail send here …
});

module.exports = handleAutoAuditorEmail;