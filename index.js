import express from "express";
import dotenv from 'dotenv';
dotenv.config();

const app = express();
// const port = 3000;

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/twitter", (req, res) => {
    res.send("twitter.com")
})

app.get("/login", (req, res) => {
    res.send(`<h1>please login to chai aur code</h1>`)
})


app.listen(process.env.PORT, () => {
  console.log("studying chai aur backend", process.env.PORT);
});
