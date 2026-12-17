
import cds from "@sap/cds";
import cov2ap from "@cap-js-community/odata-v2-adapter";
import express from "express";

cds.on("bootstrap", (app) => {
    // Increase request payload size limit
    app.use(express.json({ limit: "100mb" }));
    app.use(express.urlencoded({ extended: true, limit: "100mb" }));

    // Add OData V2 Adapter middleware
    app.use(cov2ap());
});

export default cds.server;
