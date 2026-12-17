import cds from '@sap/cds';

export default (srv) => {
    srv.on('TestSrv', async (req) => {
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

        } catch (err) {
            console.error('Error inserting data:', err);
            req.error(500, 'Insertion failed: ' + err.message);
        }
    });
};