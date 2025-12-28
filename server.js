const express = require("express");
const cors = require("cors");
const appRoute = require("./src/routes");

const app = express();
const port = 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.use(express.static("public"));
app.use("/api", appRoute);

app.listen(port, () => {
  console.log("Running in localhost:" + port);
});
