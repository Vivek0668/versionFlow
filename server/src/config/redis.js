const IORedis  = require('ioredis');

const connection  = new IORedis({
    host : process.env.REDIS_HOST,
    port : process.env.REDIS_PORT,
    maxRetriesPerRequest : null
})


connection.on("connect", ()=> {
    console.log("Redis connected")
})


connection.on("error", (err)=> {
    console.log("Redis connection error",err)

})
module.exports = connection;