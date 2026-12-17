// import cds from "@sap/cds";
// const log = cds.log("cds");     // Gets a logging utility, useful for debugging and tracking what the code does.

// Helper function to safely set values for database calls
function setValue(value) {
    // Checks if the input 'value' is defined, not null, and not an empty string.
    if (value !== undefined && value !== null && value !== '') {
        return value; // If it's a valid value, return it.
    } else {
        return null;  // If it's invalid (missing), return 'null'. This prevents database errors for missing optional fields.
    }
}

// The main function that handles the request to create or update a user.
// async function TestSrv(req) {
//     // 'req' is the incoming request object from the CAP framework.
//     // const { sessionUser, currentDate, currentTime } = addMetadata(req); // Commented out: Used for audit fields.

//     try {
//         let result, result1, result2, result3, result4, result5,
//             oINCID, aINVID = [], aPATID = [], aLNKID = [];        // Declares variables to hold the result of the database call and an output ID.
//         let tx = cds.tx(req);          // Starts a new database transaction (tx). This groups all database operations so they can be committed or rolled back together.
//         let payload = req.data;        // Gets the data sent in the request (the payload).

//         let oIncident = JSON.parse(payload.D4OXYPALUYAIDNSP);

//         // Database call to execute a Stored Procedure
//         result = await tx.run('CALL "Test"(?,?)',
//             setValue(oIncident.SECTN),   // 'Incident Type (Master ID)'
//             setValue(oIncident.SECFR),   // 'Report Incident on behalf of someone else (Yes = 0 / No = 1)'
            

//         );

//         // Prepare the successful response object.
//         let returnObj = {
//             "Success": "Incident Created Successfully."
            
//         };

//         // await tx.commit(); 

//         return JSON.stringify(returnObj); // Sends the success message back as a JSON string.

//     } catch (error) {

//         throw error;
//     }
// }

// // Exports the function so it can be used by the CAP service router.
// export { TestSrv };






const cds = require('@sap/cds');
module.exports = (srv) => {
    srv.on('TestSrv', async (req) => {
        //const param = req.data.D4OXYPALUYAIDNSO;
        
        // Assuming you're using CDS built-in database operations
        try {
            const payload = req.data;
            oInput = JSON.parse(payload.D4OXYPALUYAIDNSP);
            // Extracting Payload
            let oIncident = oInput.Incident;
            const tx = cds.transaction(req);
            console.log('Transaction started');
            


            // Database call to execute a Stored Procedure
        await tx.run('CALL "Test"(?,?)',
            setValue(oIncident.SECTN),   // 'Incident Type (Master ID)'
            setValue(oIncident.SECFR),   // 'Report Incident on behalf of someone else (Yes = 0 / No = 1)'
            
        );
      
            console.log('Transaction completed');
            //return 'success';
            return `Data inserted: ${payload}`;
        } catch (err) {
            console.error('Error inserting data:', err);
            throw new Error('Insertion failed');
        }
    })};