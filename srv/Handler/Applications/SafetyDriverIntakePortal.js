import cds from "@sap/cds";
const log = cds.log("cds");     // Gets a logging utility, useful for debugging and tracking what the code does.

import * as OBSCommon from '../../utils/OBSCommon.js';

// for post testing purpose code
async function TestSrv(req) {
    try {
        const payload = req.data;
        const oInput = JSON.parse(payload.D4OXYPALUYAIDNSP);
        const oIncident = oInput.Incident;

        const tx = cds.transaction(req);

        await tx.run(
            'CALL "Test"(?, ?)',
            [
                oIncident.SECTN ?? null,
                oIncident.SECFR ?? null
            ]
        );

        return 'Data inserted successfully';

    } catch (error) {

        throw error;
    }
}

// Function for getting specified pattern of string
function padLeadingZeros(num, size) {
    var s = num + "";
    while (s.length < size) {
        s = "0" + s;
    }
    return s;
}

// Get Employee Information to store as a record
async function GetEmployeeInformationData(tx, EMPID, EmpTypeODTID) {

    let EmpData = {};

    let query = `
        SELECT DISTINCT
            P.EMPID,
            H.POSITIONCODE AS EMPPS,
            H.POSITIONCODE_EN AS EPSEN,
            H.POSITIONCODE_FR AS EPSFR,
            H.WLREGION AS REGIN,
            H.ORGUNITCODE AS ORGUN,
            H.ORGUNIT_EN AS ORGEN,
            H.ORGUNIT_FR AS ORGFR,
            H.COSTCENTER AS CSTCN,
            H.COSTCENTER_EN AS CSTEN,
            H.COSTCENTER_FR AS CSTFR,
            H.WLADDRESS || ' ' || H.WLSTREET || ' ' ||
            H.WLCITY || ' ' || H.WLPROVIENCE || ' ' ||
            H.WLPOSTALCODE AS WKLOC,
            H.UNIONAFFCODE AS PRSUB,
            H.SITENO AS STEID,
            H.SUPERVISOREEID AS SUPID,
            H.PAYSCALEGROUP,
            H.HIREDATE,
            H.MGRID,
            H.GMEMPID,
            H.VPEMPID,
            H.SVPEMPID,
            H.MGRPERSONNELID,
            H.SUPERITENDEEID,
            H.DIRECTOREMPID
        FROM "HSBG_M_PERSINFO" AS P
        INNER JOIN "HSBG_M_HIERARCHY" AS H
            ON H.EMPID = P.EMPID
            AND H.ISDEL = '0'
        WHERE P.ISDEL = '0'
    `;

    // // Employee Type condition
    // if (String(EmpTypeODTID) === '1') {

    //     query += `
    //         AND P.USERID IN (
    //             SELECT DISTINCT USERID
    //             FROM "HSBG_INC_M_TEAMLEAD"
    //             WHERE ISDEL = '0'

    //             UNION

    //             SELECT DISTINCT USERID
    //             FROM "HSBG_INC_M_HST"
    //             WHERE ISDEL = '0'

    //             UNION

    //             SELECT DISTINCT USERID
    //             FROM "HSBG_INC_M_HSRT"
    //             WHERE ISDEL = '0'

    //             UNION

    //             SELECT DISTINCT USERID
    //             FROM "HSBG_INC_M_HSTWHV"
    //             WHERE ISDEL = '0'
    //         )
    //     `;
    // }

    query += ` AND P.EMPID = ?`;

    // Execute query
    const result = await tx.run(query, [String(EMPID)]);

    // Map employee information
    if (result && result.length > 0) {

        const row = result[0];

        EmpData.EMPID = row.EMPID;
        EmpData.EMPPS = row.EMPPS;
        EmpData.EPSEN = row.EPSEN;
        EmpData.EPSFR = row.EPSFR;
        EmpData.REGIN = row.REGIN;
        EmpData.ORGUN = row.ORGUN;
        EmpData.ORGEN = row.ORGEN;
        EmpData.ORGFR = row.ORGFR;
        EmpData.CSTCN = row.CSTCN;
        EmpData.CSTEN = row.CSTEN;
        EmpData.CSTFR = row.CSTFR;
        EmpData.WKLOC = row.WKLOC;
        EmpData.PRSUB = row.PRSUB;
        EmpData.STEID = row.STEID;
        EmpData.SUPID = row.SUPID;
        EmpData.PSCAL = row.PAYSCALEGROUP;
        EmpData.PSTDT = row.HIREDATE;

        EmpData.MGRID = row.MGRID;
        EmpData.GMEMPID = row.GMEMPID;
        EmpData.VPEMPID = row.VPEMPID;
        EmpData.SVPEMPID = row.SVPEMPID;
        EmpData.MGRPERSONNELID = row.MGRPERSONNELID;
        EmpData.SUPERITENDEEID = row.SUPERITENDEEID;
        EmpData.HIREDATE = row.HIREDATE;
        EmpData.DIRECTOR = row.DIRECTOREMPID;
    }

    return EmpData;
}


// Post Call Safety Obaservation Intake
async function CreateUpdateObsIntake(req) {
    // variable declaration of procedures
    let cstmt, cstmt1, cstmt2, cstmt3, cstmt4, cstmt5, cstmt6, cstmt7, cstmt8, cstmt9, cstmt10, cstmt11;

    // variable declaration for select Query
    let pstmt01, pstmt, pstmt1, pstmt2, pstmt3, pstmt4, pstmt5,
        query, query1, query2, query3, query4, query5,
        rs, rs1, rs2, rs3, rs4, rs5;

    // variable declaration of Basic Input/Output
    let oInput = {}, returnobj = {};

    //variable declaration for common audits and Sequence
    let iSummary, AuditLog, Action = 0,
        SafetyObsSeqNo, DraftSafetySeqNo, CASafetySeqNo,
        DriverObsSeqNo, DraftDriverSeqNo, CASDriverSeqNo;

    // variable declaration of Payload
    let oObservation = {}, aObserverDetails = [], aTypeOfSafetyObs = [],
        aCloseOutActionRequired = [], aCorporateFleetVehicles = [], aNonCPCVehicle = [],
        aNotes = [], aCorrectiveAction = [];

    //variable declaration for Out Parameter from Procedures/Payload
    let OOBSID = 0, aSOBID = [], ONOTID = 0, aTypeOfSafetyObsID = [];

    //variable declaration for Observer Details/ Employee Information
    let fEmployeeData = {}, fObserverEmployeeData = {};

    //variable declaration for Calculations and Count
    let TotalCACount = 0;

    try {
        const payload = req.data;
        const oInput = JSON.parse(payload.QGRFYTJUOTDVUBYJ);

        oObservation = oInput.Observation ?? {};                      // Payload Input For Observation
        aObserverDetails = oObservation.ObserverDetails ?? [];            // Payload Input For Observer Details
        aTypeOfSafetyObs = oObservation.TypeOfSafetyObs ?? [];            // Payload Input For Type of Safety Observation
        aCloseOutActionRequired = oObservation.CloseOutActionRequired ?? [];     // Payload Input For Close Out Action Required
        aCorrectiveAction = oObservation.CorrectiveAction ?? [];           // Payload Input For Corrective Action Tab
        aNotes = oObservation.Notes ?? [];                      // Payload Input For Notes Tab
        aCorporateFleetVehicles = oObservation.CorporateFleetVehicles ?? [];     // Payload Input For Corporate Fleet Vehicles
        aNonCPCVehicle = oObservation.NonCPCVehicle ?? [];              // Payload Input For Non-CPC Vehicle


        const tx = cds.transaction(req);

        //Function to call Employee Information Data - for Employee Information pass '0' for Observer details array pass -1
        fEmployeeData = await GetEmployeeInformationData(
            tx,
            oObservation.EMPID,
            '0'
        );

        // Generate Safety Observation / Driver Safety Sequence Number
        const result = await tx.run(`
            SELECT "OBS_SAFETY_SEQ".NEXTVAL AS "SEQUENCE_NO"
            FROM DUMMY
        `);

        if (result && result.length > 0) {

            const Sequence = result[0].SEQUENCE_NO;
            const Year = new Date().getFullYear();
            const PaddedSequence = padLeadingZeros(Sequence, 6);

            // Safety Observation Log No (Same for Safety and Driver Safety)
            SafetyObsSeqNo = `SO-${Year}-${PaddedSequence}`;

            // Draft Number
            DraftSafetySeqNo = `D-SO-${Year}-${PaddedSequence}`;
        }

        cstmt1 = await tx.run(
            'CALL "OBS_prCreateUpdateSafetyDriverObservationIntake"(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
            oObservation.OBSID,                       // Observation Safety/Driver Primary key 
            Number(oObservation.ITYPE),              // Intake Type Safety Observation Intake =1 / Driver Safety Intake=2 (Master Id)
            SafetyObsSeqNo, // Safety Driver format no
            oObservation.EVNDT || null,
            oObservation.EVNTM || null,
            oObservation.RCRDT || null,
            oObservation.RCRTM || null,
            fEmployeeData.EMPID || '',                 // 8. Employee ID
            fEmployeeData.EMPPS || '',                 // 9. Employee Position Code
            fEmployeeData.EPSEN || '',                 // 10. Employee Position English
            fEmployeeData.EPSFR || '',                 // 11. Employee Position French
            fEmployeeData.PSCAL || '',                 // 12. Payscale
            fEmployeeData.PSTDT || null,               // 13. Position Start Date
            fEmployeeData.REGIN || '',                 // 14. Region
            fEmployeeData.UNITX || '',                 // 15. Unit
            fEmployeeData.ORGUN || '',                 // 16. Org Unit Code
            fEmployeeData.ORGEN || '',                 // 17. Org Unit English
            fEmployeeData.ORGFR || '',                 // 18. Org Unit French
            fEmployeeData.CSTCN || '',                 // 19. Cost Centre Code
            fEmployeeData.CSTEN || '',                 // 20. Cost Centre English
            fEmployeeData.CSTFR || '',                 // 21. Cost Centre French
            fEmployeeData.WKLOC || '',                 // 22. Work Location
            fEmployeeData.PRSUB || '',                 // 23. Personnel Sub Area
            fEmployeeData.STEID || '',                 // 24. Site ID
            fEmployeeData.SUPID || '',                 // 25. Direct Supervisor ID
            fEmployeeData.MGRID || '',                 // 26. Team Lead ID
            fEmployeeData.GMEMPID || '',               // 27. General Manager
            fEmployeeData.VPEMPID || '',               // 28. Vice President ID
            fEmployeeData.SVPEMPID || '',              // 29. Senior Vice President ID
            fEmployeeData.MGRPERSONNELID || '',        // 30. Manager ID
            fEmployeeData.SUPERITENDEEID || '',        // 31. Superintendent ID
            fEmployeeData.DIRECTOR || '',              // 32. Director ID
            fEmployeeData.HIREDATE || null,             // 33. Hire Date            

            // 34. Is this a follow up to a previous observation?
            (oObservation.PROBS === undefined || oObservation.PROBS === null || oObservation.PROBS === '')
                ? -1 : Number(oObservation.PROBS),

            // 35. Linked Safety Observation Number ID
            oObservation.LNKID ?? null,

            // 36. Has this At Risk been identified previously?
            (oObservation.RISKP === undefined || oObservation.RISKP === null || oObservation.RISKP === '')
                ? -1 : Number(oObservation.RISKP),

            // 37. Provide Details
            oObservation.PRDTL || '',

            // 38. Describe corrective measures
            oObservation.DSCRM || '',

            // 39. Site ID
            oObservation.SITID || '',

            // 40. LJHSC Committee Number ID
            oObservation.LJHID || 0,

            // 41. Site Location Street
            oObservation.STRET || '',

            // 42. Site Location City
            oObservation.WCITY || '',

            // 43. Site Location Province
            oObservation.STPRV || '',

            // 44. Site Location Postal Code
            oObservation.WPSCD || '',

            // 45. External Facilities Site
            oObservation.EXFST || 0,

            // 46. Internal Facilities Site
            oObservation.INFST || 0,

            // 47. Processing Plant / Network Transportation
            oObservation.PRPNT || 0,

            // 48. Retail Office Site
            oObservation.RTOFC || 0,

            // 49. Location or Workplace Area
            oObservation.LCWRA || '',

            // 50. Is this a corporate fleet vehicle?
            (oObservation.FLTVH === undefined || oObservation.FLTVH === null || oObservation.FLTVH === '')
                ? -1 : Number(oObservation.FLTVH),

            // 51. Did this involve a Non-CPC Vehicle?
            (oObservation.NCPCV === undefined || oObservation.NCPCV === null || oObservation.NCPCV === '')
                ? -1 : Number(oObservation.NCPCV),

            // 52. Describe the concern/coaching provided
            oObservation.DESFB || '',

            // 53. How much time did the observation take?
            oObservation.TMOBS || 0,

            // 54. Was this observation part of Road to 100 Focus?
            (oObservation.PRTOB === undefined || oObservation.PRTOB === null || oObservation.PRTOB === '')
                ? -1 : Number(oObservation.PRTOB),

            // 55. Please specify
            oObservation.PRTSP || 0,

            // 56. Were any At-Risk behaviours or conditions observed?
            (oObservation.BEHAV === undefined || oObservation.BEHAV === null || oObservation.BEHAV === '')
                ? -1 : Number(oObservation.BEHAV),

            // 57. Describe the At-Risk behaviours
            oObservation.RSKDS || '',

            // 58. Identify the root cause
            oObservation.RCRSK || 0,

            // 59. Was the issue corrected immediately?
            (oObservation.ISSUE === undefined || oObservation.ISSUE === null || oObservation.ISSUE === '')
                ? -1 : Number(oObservation.ISSUE),

            // 60. Why was the issue not corrected?
            oObservation.ISNCR || '',

            // 61. Is a follow-up observation required?
            (oObservation.FLREQ === undefined || oObservation.FLREQ === null || oObservation.FLREQ === '')
                ? -1 : Number(oObservation.FLREQ),

            // 62. Is the Observation Logged?
            (oObservation.ISLOG === undefined || oObservation.ISLOG === null || oObservation.ISLOG === '')
                ? -1 : Number(oObservation.ISLOG),

            // 63. Target Follow-up Date
            oObservation.TRGDT || null,

            // 64. What safe behaviours should be recognized?
            oObservation.BHREG || '',

            // 65. Geographical Region
            fEmployeeData.REGIN || '',

            // 66. Is Saved as Draft
            String(oObservation.ISDRF === '0' ? '0' : '1'),

            String(oObservation.ISDRF) === '1' && String(oObservation.OBSID) === '0' ? DraftSafetySeqNo : null,
            String(oObservation.ISSBM ?? '0')
        );

        OOBSID = cstmt1.OOBSID;                              // Observation Safety Primary key 
        console.log(OOBSID);

        // Create / Update Observer Details
        for (let i = 0; i < aObserverDetails.length; i++) {
            const observer = aObserverDetails[i];

            // Initialize observer employee data for every iteration
            fObserverEmployeeData = {};

            // Get Observer Employee Information
            if (String(observer.ISDEL) === '0') {

                fObserverEmployeeData = await GetEmployeeInformationData(
                    tx,
                    observer.EMPID,
                    '1'
                );
            }

            cstmt2 = await tx.run(
                'CALL "OBS_prCreateUpdateSafetyDriverIntakeObserverDetails"(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',

                observer.ODTID || 0,                    // 1. Observer Details Primary Key
                OOBSID,                                  // 2. Observation Safety Primary Key

                fObserverEmployeeData.EMPID || '',       // 3. Employee ID
                fObserverEmployeeData.EMPPS || '',       // 4. Employee Position Code
                fObserverEmployeeData.EPSEN || '',       // 5. Employee Position English
                fObserverEmployeeData.EPSFR || '',       // 6. Employee Position French
                fObserverEmployeeData.PSCAL || '',       // 7. Payscale
                fObserverEmployeeData.PSTDT || null,     // 8. Position Start Date
                fObserverEmployeeData.REGIN || '',       // 9. Region
                fObserverEmployeeData.ORGUN || '',       // 10. Unit
                fObserverEmployeeData.ORGUN || '',       // 11. Org Unit Code
                fObserverEmployeeData.ORGEN || '',       // 12. Org Unit English
                fObserverEmployeeData.ORGFR || '',       // 13. Org Unit French
                fObserverEmployeeData.CSTCN || '',       // 14. Cost Centre Code
                fObserverEmployeeData.CSTEN || '',       // 15. Cost Centre English
                fObserverEmployeeData.CSTFR || '',       // 16. Cost Centre French
                fObserverEmployeeData.WKLOC || '',       // 17. Work Location
                fObserverEmployeeData.PRSUB || '',       // 18. Personnel Sub Area
                fObserverEmployeeData.STEID || '',       // 19. Site ID
                fObserverEmployeeData.SUPID || '',       // 20. Direct Supervisor ID
                observer.ISDEL || '0'                    // 21. Is Deleted Flag

            );
        }

        // audit log function call
        await OBSCommon.AuditLog(tx, {
            OBSID: OOBSID,
            ITYPE: oObservation.ITYPE,
            PYLOD: JSON.stringify(oInput),
            APTYP: 'Safety Observation',
            ACTIN: 'Create Update Observation Intake',
            SRVNM: 'CreateUpdateObsIntake'
        });
        return 'Data inserted successfully';

    } catch (error) {
        const tx = cds.transaction(req);
        await OBSCommon.ExceptionHandling(tx, {
            APPNM: 'Safety Observation Intake',
            SRVNM: 'CreateUpdateObsIntake',
            PYLOD: JSON.stringify(oInput),
            ERRTX: error.message
        });
        throw error;
    }
}


// Exports the function so it can be used by the CAP service router.
export { TestSrv, CreateUpdateObsIntake };