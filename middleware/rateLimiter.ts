import rateLimit from 'express-rate-limit'

export const rateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 5,
    message: "Too many API request from this IP, please try again after 1 min."
})