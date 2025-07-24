// Import required dependencies (assuming these are available)
// const { asyncHandler } = require('express-async-handler');
// const { InternalAudit, AUDIT_STATUS } = require('../models');

const handleAutoAuditorEmail = asyncHandler(async () => {
    try {
        // Pre reminder
        const preReminder = await InternalAudit.findAll({
            where: {
                status: AUDIT_STATUS.AUDIT_PENDING,
            },
        });

        if (!preReminder || preReminder.length === 0) {
            console.log('No AUDIT-PENDING records found.');
            return;
        }

        // FIX 1: Simplified and reliable timezone handling using Intl.DateTimeFormat
        const now = new Date();
        
        // Get current date in Kolkata timezone
        const kolkataFormatter = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Kolkata',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
        
        const kolkataDateString = kolkataFormatter.format(now);
        const todayMidnightKolkata = new Date(`${kolkataDateString}T00:00:00+05:30`);

        console.log(`DEBUG: Current Time (System Local): ${now.toString()}`);
        console.log(`DEBUG: Today's Midnight (Kolkata TZ): ${todayMidnightKolkata.toISOString()}`);

        // FIX 2: Enhanced error handling and validation
        const validAuditRecords = [];
        const invalidRecords = [];

        for (const auditRecord of preReminder) {
            const auditId = auditRecord.auditId || 'unknown';

            // Validate required fields
            if (!auditRecord.auditDateFrom) {
                console.warn(`Audit record ${auditId} is missing auditDateFrom.`);
                invalidRecords.push({ auditId, reason: 'Missing auditDateFrom' });
                continue;
            }

            const auditDate = new Date(auditRecord.auditDateFrom);

            if (isNaN(auditDate.getTime())) {
                console.warn(`Audit record ${auditId} has an invalid auditDateFrom: ${auditRecord.auditDateFrom}`);
                invalidRecords.push({ auditId, reason: 'Invalid auditDateFrom format' });
                continue;
            }

            // FIX 3: Correct date calculation using proper timezone handling
            // Calculate 7 days before audit date in Kolkata timezone
            const auditDateKolkata = new Date(auditDate.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
            const reminderDate = new Date(auditDateKolkata);
            reminderDate.setDate(auditDateKolkata.getDate() - 7);
            
            // Convert reminder date to midnight in Kolkata timezone for comparison
            const reminderDateString = reminderDate.toISOString().split('T')[0];
            const reminderMidnightKolkata = new Date(`${reminderDateString}T00:00:00+05:30`);

            console.log(`--- Record ID: ${auditId} ---`);
            console.log(`  auditDateFrom (original): ${auditRecord.auditDateFrom}`);
            console.log(`  auditDate (parsed): ${auditDate.toISOString()}`);
            console.log(`  reminderMidnight (Kolkata TZ): ${reminderMidnightKolkata.toISOString()}`);
            console.log(`  todayMidnight (Kolkata TZ): ${todayMidnightKolkata.toISOString()}`);
            console.log(`  Should send reminder: ${todayMidnightKolkata >= reminderMidnightKolkata}`);

            // Check if today is >= reminder date (7 days before audit)
            if (todayMidnightKolkata >= reminderMidnightKolkata) {
                validAuditRecords.push(auditRecord);
            }
        }

        // Log summary
        if (invalidRecords.length > 0) {
            console.warn(`Found ${invalidRecords.length} invalid audit records:`, invalidRecords);
        }

        console.log(`Found ${validAuditRecords.length} audit records needing reminders.`);
        console.log('Valid Records for Reminders:', validAuditRecords.map(item => ({
            auditId: item.auditId,
            auditDateFrom: item.auditDateFrom,
            status: item.status
        })));

        // Return the filtered data for further processing
        return validAuditRecords;

    } catch (error) {
        console.error('Error in handleAutoAuditorEmail:', error);
        throw error; // Re-throw to be handled by asyncHandler
    }
});