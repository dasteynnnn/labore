// Middleware function to validate the request body
module.exports = {
    validate: (endpoint, schema) => {
        return (req, res, next) => {
            const { error, value } = schema.validate(req.body, {
                // Allows unknown fields to be stripped if desired, but validation only applies to defined ones
                allowUnknown: true,
                // Abort early can be set to false to return all errors at once
                abortEarly: false
            });

            if (error) {
                // Return a 400 Bad Request response with validation details
                let errorMesssage = {
                    message: 'Validation failed',
                    details: error.details.map(d => d.message)
                }
                Logger('error', `[REQUEST][RFID:${req.RFID}][${endpoint}] error`, errorMesssage)
                res.status(400).json(errorMesssage);
                return;
            }

            // Optionally, attach the validated data to the request object
            req.validatedBody = value;
            next(); // Pass control to the next handler
        }
    }
}