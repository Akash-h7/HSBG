const cds = require("@sap/cds");
const cov2ap = require("@cap-js-community/odata-v2-adapter");
const express = require("express");
 
cds.on("bootstrap", (app) => {
 // Increase request payload size limit
 app.use(express.json({ limit: "100mb" }));
 app.use(express.urlencoded({ extended: true, limit: "100mb" }));
 
 // Add OData V2 Adapter middleware
 app.use(cov2ap());
});
module.exports = cds.server;