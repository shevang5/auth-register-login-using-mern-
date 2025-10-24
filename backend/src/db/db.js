const mongoose = require("mongoose");

function connectDB() {
        mongoose
            .connect("mongodb://localhost:27017/mern-auth-form")
            .then(() => console.log("DB Connected"))
            .catch((err) => console.log(err));
}


module.exports = connectDB