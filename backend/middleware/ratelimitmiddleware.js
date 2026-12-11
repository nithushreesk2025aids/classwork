const  ratelimit = require("express-rate-limit");
const limiter = ratelimit({
    windowMs: 10 * 1000,
    limit : 50,
    message :{
        success :false,
        message : "to many requests try after sometimes"
    },
    standardHeaders : "draft-8",
    legacyHeaders : false
})

module.exports = limiter;

