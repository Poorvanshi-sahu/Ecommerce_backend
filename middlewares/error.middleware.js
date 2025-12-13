const errorHandler = (err, req, res, next) => {

    let statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
        success: false,
        error: {
            code: err.name,
            message: err.message || "INTERNAL_SERVER_ERROR",
            data: {}
        }
    })
}

module.exports = errorHandler;