const {Queue} = require("bullmq");
const connection = require("../config/redis");

const workflowQueue  = new Queue("workflow-run-queue", {
    connection,
});


module.exports = workflowQueue;