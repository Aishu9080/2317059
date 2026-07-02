const express = require("express");
const schedulerRoutes = require("./routes/scheduler");

const app = express();

app.use(express.json());
app.use("/scheduler", schedulerRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});