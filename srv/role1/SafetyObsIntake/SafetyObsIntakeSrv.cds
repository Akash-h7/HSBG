using OBS as OBS from '../../../db/OBS';

service SafetyObsIntakeServices {

    // Get Master All Master Data
    view EmpCC1yz5n3nz1xu as select from OBS.M.GETALLMASTERDATA;

    // Get Master Data of Response Field
    view lbykuktthzcdiuyv as select from OBS.M.GETALLRESPONSEFIELDMASTERDATA;

    // Get Master Data of Type of safety master data
    view cwzubfkgcchzqiwk as select from OBS.M.GETALLTYPEOFSAFETYMASTERDATA;

    // Get Encryption key
    view vojcvevzwqjgngzn as select from OBS.M.GETENCRYPTIONKEY where MSTID = 3;
    
    // Post Service test
    action TestSrv(D4OXYPALUYAIDNSP: String)               returns String;

    // Post Create Update Safety Driver Observation Service
    action CreateUpdateObsIntake(QGRFYTJUOTDVUBYJ: String) returns String;
}
