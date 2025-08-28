// index.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static("public"));

// Simple home page (optional)
app.get("/", (_req, res) => {
  res.type("text").send(
    `Timestamp Microservice\n\nTry:\n- /api\n- /api/2015-12-25\n- /api/1451001600000`
  );
});

// Core route: optional date param
app.get("/api/:date?", (req, res) => {
  const { date: dateParam } = req.params;

  // If no date provided -> current time
  if (!dateParam) {
    const now = new Date();
    return res.json({
      unix: now.getTime(),
      utc: now.toUTCString(),
    });
  }

  let date;

  // If all digits (allow negative), treat as milliseconds
  if (/^-?\d+$/.test(dateParam)) {
    const ms = Number(dateParam);
    date = new Date(ms);
  } else {
    // Otherwise let Date parse the string (as GMT)
    date = new Date(dateParam);
  }

  // Validate
  if (isNaN(date.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  // Success
  res.json({
    unix: date.getTime(),       // milliseconds
    utc: date.toUTCString(),    // "Fri, 25 Dec 2015 00:00:00 GMT"
  });
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
