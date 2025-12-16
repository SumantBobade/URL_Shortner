const express = require("express");
const path = require("path");
const cookieParser = require('cookie-parser')

const urlRoute = require("./routes/url");
const staticRouter = require("./routes/staticRouter");
const { connectToMongoDB } = require("./connect");
const URL = require("./models/url");
const { restrictToLoggedinUserOnly, checkAuth } = require("./middlewares/auth");
const userRoute = require("./routes/user");

const app = express();
const PORT = 8001;

connectToMongoDB("mongodb://localhost:27017/url-shortner").then(() =>
  console.log("MongoDB Connected")
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/url", restrictToLoggedinUserOnly, urlRoute);
app.use("/user", userRoute);
app.use("/", checkAuth, staticRouter);

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// app.get("/test", async (req, res)=>{
//   const allURLs = await URL.find({});
//   res.render("home", {
//     urls: allURLs
//   });
// });

app.listen(PORT, () => {
  console.log("Server running on PORT 8001");
});
