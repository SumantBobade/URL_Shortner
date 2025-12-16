const shortid = require('shortid');
const URL = require("../models/url");

async function handleGenerateNewShortURL(req, res) {
    const body = req.body;
    // console.log(body);
    if (!body || !body.url) return res.status(400).json({ error: "URL is required" });
    const shortId = shortid();
    await URL.create({
        shortId: shortId,
        redirectURL: body.url,
      visitHistory: [],
        createdBy: req.user._id,
    })

    // return res.json({ id: shortId });
    return res.render("home", {
        id:shortId,
    })
}

async function getURLfromShortId(req, res) {
    if (req.params.shortId === "favicon.ico") {
      return res.status(204).end();
    }
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    }
    );
    console.log("ENTRY:", entry);


  if (!entry) {
    return res.status(404).send("Short URL not found");
  }
  res.redirect(entry.redirectURL);
}

async function testToRenderALLURL(req, res){
  const allURL = await URL.find({});
  res.end(`
    <html>
    <head></head>
    <body>
        <ol>
          ${allURL
            .map(
              (url) =>
                `<li>${url.shortId}-${url.redirectURL}- No of Times Visisted ${url.visitHistory.length}</li>`
            )
            .join("")}
        </ol>
    </body>
    </html>`);
}

module.exports = {
    handleGenerateNewShortURL,
    getURLfromShortId,
    testToRenderALLURL
}