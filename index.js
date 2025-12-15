const express = require('express');
const app = express();
const port = process.env.PORT || 3000; // Use environment port for deployment

// Serve a basic HTML page
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>My Node.js App</title>
      </head>
      <body>
        <h1>My app is working now</h1>
        <button onclick="document.getElementById('msg').innerText='Button clicked!'">Click Me</button>
        <p id="msg"></p>
      </body>
    </html>
  `);
});

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
