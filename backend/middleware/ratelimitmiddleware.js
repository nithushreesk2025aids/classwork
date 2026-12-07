const  ratelimit = require("express-rate-limit");
const limiter = ratelimit({
    windowMs : 2*60*1000,
    limit : 5,
    message :{
        success :false,
        message : "to many requests try after sometimes"
    },
    standardHeaders : "draft-8",
    legacyHeaders : false
})

module.exports = limiter;

