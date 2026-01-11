require('dotenv').config()
const express = require('express')
const app = express()
const workflowQueue = require('./queues/workflow.queue');
app.use(express.json())



app.get('/', (req, res) => {
  res.send('Hello World!')
})


app.post('/test-job', async (req,res)=> {
  await workflowQueue.add("test-job", {
    message : "Hello from version flow",
    time : new Date().toISOString()
  })
  res.json({status : "Job added to queue"})
    
} )

console.log("PORT from env:", process.env.PORT);

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})