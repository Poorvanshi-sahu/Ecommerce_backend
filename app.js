require("dotenv").config();

const express = require("express");
const { connectDatabase } = require("./database/mongo/connection");
const app = express();
const routes = require("./apps/api-gateway/src/index");
const errorHandler = require("./middlewares/error.middleware");

app.use(express.json());
//import all routes
app.use("/api/v1", routes);
app.use(errorHandler);

const port = process.env.PORT || 5000

const serverStart = async () => {
    try {
        await connectDatabase(process.env.MONGO_URI);

        app.listen(port, console.log(`Listening on port ${port}...`));
    } catch (error) {
        console.log(error);
    }
}

serverStart();