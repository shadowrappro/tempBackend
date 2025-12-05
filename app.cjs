const { log } = require("console");
const express = require("express");
const cors = require("cors");
const puppeteer = require("puppeteer");
const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

app.post("/url", (req, res) => {
  console.log(req.body.url);

  init(req.body.url).then((result) => {
    console.log(result, "yhhsa");

    res.send(result);
  });
});

async function init(url) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: "networkidle0" });

  const buffer = await page.screenshot({ fullPage: true });

  const base64Image = buffer.toString("base64");
  const dataUrl = `data:image/png;base64,${base64Image}`;

  await browser.close();

  return dataUrl;
}

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
