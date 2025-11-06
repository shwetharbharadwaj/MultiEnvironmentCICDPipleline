const express = require('express'); //imports express framework
const app = express(); //creats an express app instance (calls the express function)
const PORT = process.env.PORT || 3000; // Sets the server port
//Defines a GET route for the root path - Tells Express to listen for HTTP GET requests to the root URL (/). Takes two parameters: req (request object) and res (response object).
app.get('/', (req, res) => {
  res.json({ 
    message: 'Hello from CI/CD Pipeline!',
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0'
  });
});
//Sends JSON response - Uses res.json() to send a JSON object back to the client containing:
//welcome message current env and app version

//Defines a health check endpoint - Creates another GET route at /health, commonly used by load balancers and monitoring tools to verify the server is running.
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});
//Returns health status - Sends HTTP status code 200 (OK) with a JSON response indicating the server is healthy.
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = server;

