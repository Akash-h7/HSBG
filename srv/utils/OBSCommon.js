
// 1. Exception Handling
export async function ExceptionHandling(tx, iInput) {
    const query = `
        CALL "OBS_prCreateExceptionHandling"(?, ?, ?, ?)
    `;

    await tx.run(query, [
        iInput.APPNM ?? '',
        iInput.SRVNM ?? '',
        iInput.PYLOD ?? '',
        'DB Error : ' + (iInput.ERRTX ?? '')
    ]);
}


// 2. Audit Log
export async function AuditLog(tx, iInput) {
    const query = `
        CALL "OBS_prCreateAuditLog"(?, ?, ?, ?, ?, ?)
    `;

    await tx.run(query, [
        iInput.OBSID ?? 0,
        Number(iInput.ITYPE ?? 0),
        iInput.PYLOD ?? '',
        iInput.APTYP ?? '',
        iInput.ACTIN ?? '',
        iInput.SRVNM ?? ''
    ]);
}


// 3. Admin Audit Log
export async function AdminAuditLog(
    tx, SECTN, UPROL, PYLOD, APTYP,
    ACTIN, SRVNM, SECFR, ACTFR, UPTAB, UPTFR, ROLID
) {
    const query = `
        CALL "OBS_CreateAdminAuditLog"(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await tx.run(query, [
        SECTN ?? '',
        UPROL ?? '',
        PYLOD ?? '',
        APTYP ?? '',
        ACTIN ?? '',
        SRVNM ?? '',
        SECFR ?? '',
        ACTFR ?? '',
        UPTAB ?? '',
        UPTFR ?? '',
        Number(ROLID ?? 0)
    ]);
}


// 4. Summary Audit
export async function createSummaryAudit(tx, iSummary) {
    const query = `
        CALL "OBS_CreateSummaryAudit"(?, ?, ?, ?, ?, ?)
    `;

    await tx.run(query, [
        Number(iSummary.ACTON ?? 0),
        iSummary.OBSID ?? 0,
        Number(iSummary.ITYPE ?? 0),
        iSummary.APLCT ?? '',
        iSummary.UPDDT ?? '',
        iSummary.UPDTM ?? ''
    ]);
}


// 5. Validate Length
export function validateLength(field) {
    if (
        field !== undefined &&
        field !== null &&
        String(field).length > 5000
    ) {
        throw new Error('Maximum limit is 5000 characters');
    }

    return field;
}


// 6. Mandatory Field Validation
export function emptyMandatoryField(RecVal) {
    if (
        RecVal !== undefined &&
        RecVal !== null &&
        RecVal !== ''
    ) {
        return RecVal;
    }

    throw new Error('Mandatory Field is empty');
}

