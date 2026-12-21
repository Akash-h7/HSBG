
import cds from "@sap/cds";
import {
    TestSrv,
    CreateUpdateObsIntake
} from '../../Handler/Applications/SafetyDriverIntakePortal.js';

// Register service handlers
export default cds.service.impl(async function () {

    // Test function
    this.on("TestSrv", TestSrv);

    // Create Safety Driver Intake form
    this.on("CreateUpdateObsIntake", CreateUpdateObsIntake);

});
