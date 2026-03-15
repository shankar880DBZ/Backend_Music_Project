require("dotenv").config();
const app = require("./src/app.js");
const ConnectDB = require("./src/config/db.js");
ConnectDB()
const PORT = process.env.PORT || 5000;

app.listen(PORT , ()=>{
    console.log("Server is running... ", PORT);
})


