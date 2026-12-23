const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse form data submitted via POST
app.use(express.urlencoded({ extended: true }));

// GET route: Display the form
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Hello & Age Calculator</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 400px; margin: 60px auto; text-align: center; }
        input, button { padding: 10px; margin: 8px 0; font-size: 16px; width: 100%; box-sizing: border-box; }
        button { background-color: #007bff; color: white; border: none; cursor: pointer; }
        button:hover { background-color: #0056b3; }
      </style>
    </head>
    <body>
      <h1>Hello! 👋</h1>
      <p>Enter your birth year to calculate your age:</p>
      <form action="/calculate" method="POST">
        <input type="number" name="birthYear" placeholder="e.g., 1995" min="1900" max="${new Date().getFullYear()}" required>
        <button type="submit">Calculate Age</button>
      </form>
    </body>
    </html>
  `);
});

// POST route: Calculate and display the age
app.post('/calculate', (req, res) => {
  const birthYear = parseInt(req.body.birthYear, 10);
  const currentYear = new Date().getFullYear();

  if (isNaN(birthYear) || birthYear < 1900 || birthYear > currentYear) {
    return res.send(`
      <div style="font-family: Arial, sans-serif; text-align: center; margin-top: 60px;">
        <h2>Invalid Year</h2>
        <p>Please enter a valid birth year between 1900 and ${currentYear}.</p>
        <a href="/">Go Back</a>
      </div>
    `);
  }

  const age = currentYear - birthYear;

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Your Age</title>
      <style>
        body { font-family: Arial, sans-serif; max-width: 400px; margin: 60px auto; text-align: center; }
        a { display: inline-block; margin-top: 20px; text-decoration: none; color: #007bff; }
      </style>
    </head>
    <body>
      <h1>Hello!</h1>
      <p>You were born in <strong>${birthYear}</strong>.</p>
      <p>In ${currentYear}, you are <strong>${age}</strong> years old.</p>
      <a href="/">← Calculate another year</a>
    </body>
    </html>
  `);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});