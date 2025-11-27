const express = require("express");
const app = express();
const port = 3000;

// to read data from normal HTML forms (urlencoded)
app.use(express.urlencoded({ extended: true }));

// Home route
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Home</title>
        <style>
          body {
            margin: 0;
            font-family: Arial, sans-serif;
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: linear-gradient(135deg, #00c6ff, #0072ff);
            color: #fff;
          }
          .hero {
            text-align: center;
            background: rgba(0,0,0,0.35);
            padding: 40px;
            border-radius: 14px;
            backdrop-filter: blur(6px);
            width: 450px;
          }
          h1 {
            font-size: 32px;
            margin-bottom: 10px;
          }
          p {
            font-size: 18px;
            margin-bottom: 25px;
          }
          a {
            display: inline-block;
            padding: 12px 22px;
            background: #ffca28;
            color: #000;
            border-radius: 6px;
            font-weight: bold;
            text-decoration: none;
            transition: 0.2s;
          }
          a:hover {
            background: #ffb300;
            transform: scale(1.05);
          }
        </style>
      </head>
      <body>
        <div class="hero">
          <h1>Welcome to the Survey App</h1>
          <p>Share your feedback and don’t be a silent potato.</p>
          <a href="/survey">Start Survey</a>
        </div>
      </body>
    </html>
  `);
});

// Survey page (GET)
app.get("/survey", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Survey</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #6a11cb, #2575fc);
            color: #fff;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
          }
          .container {
            background: rgba(0,0,0,0.35);
            padding: 30px;
            border-radius: 12px;
            width: 420px;
            backdrop-filter: blur(6px);
          }
          h1 {
            text-align: center;
            margin-bottom: 20px;
          }
          label {
            display: block;
            margin-top: 12px;
            font-size: 15px;
          }
          input, textarea, select {
            width: 100%;
            padding: 10px;
            border-radius: 6px;
            border: none;
            margin-top: 5px;
          }
          button {
            width: 100%;
            padding: 12px;
            margin-top: 20px;
            background: #ffca28;
            border: none;
            border-radius: 6px;
            font-size: 16px;
            cursor: pointer;
          }
          button:hover {
            background: #ffb300;
          }
          a.back-home {
            display: inline-block;
            margin-top: 10px;
            text-align: center;
            width: 100%;
            color: #ffeb3b;
            text-decoration: none;
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>Feedback Survey</h1>
          <form method="POST" action="/survey">
            <label>Name:
              <input type="text" name="name" required />
            </label>

            <label>Email:
              <input type="email" name="email" />
            </label>

            <label>Rating:
              <select name="rating" required>
                <option value="">Select</option>
                <option value="1">1 - Trash</option>
                <option value="2">2 - Bad</option>
                <option value="3">3 - Okay</option>
                <option value="4">4 - Good</option>
                <option value="5">5 - Awesome</option>
              </select>
            </label>

            <label>Comments:
              <textarea name="comments" rows="4"></textarea>
            </label>

            <button type="submit">Submit</button>
          </form>
          <a class="back-home" href="/">← Back to Home</a>
        </div>
      </body>
    </html>
  `);
});

// Handle survey submit (POST)
app.post("/survey", (req, res) => {
  const { name, email, rating, comments } = req.body;

  console.log("New survey response:", { name, email, rating, comments });

  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Thank You</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: linear-gradient(135deg, #ff512f, #dd2476);
            color: #fff;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
          }
          .box {
            background: rgba(0,0,0,0.35);
            padding: 30px;
            border-radius: 12px;
            width: 420px;
            text-align: center;
            backdrop-filter: blur(6px);
          }
          a {
            color: #ffeb3b;
            text-decoration: none;
            font-weight: bold;
          }
          a:hover {
            text-decoration: underline;
          }
        </style>
      </head>
      <body>
        <div class="box">
          <h1>Thanks, ${name || "Friend"}!</h1>
          <p>Your response has been saved.</p>
          <p><strong>Rating:</strong> ${rating}</p>
          <p><strong>Comments:</strong> ${comments || "No comments."}</p>
          <p><a href="/survey">Fill Again</a> | <a href="/">Home</a></p>
        </div>
      </body>
    </html>
  `);
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
