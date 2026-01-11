const {Worker} = require("bullmq");
const connection = require("../config/redis");

const worker = new Worker(
    "workflow-run-queue", 
    async(job)=> {
        console.log("worker received job");
        console.log("JOB ID : ", job.id);
        console.log("JOB DATA : ", job.data);   


        await new Promise((resolve)=> setTimeout(resolve, 2000));
        console.log("Job completed", job.id);

    },
    {
        connection,
    }
);

worker.on("failed", (job,error)=> {
    console.log(`Job failed ${job.id} failed`, error);
});

console.log("Worker is running and waiting for jobs...")
