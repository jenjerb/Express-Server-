// import files and packages up here
const express = require('express');
const morgan = require('morgan');
const data = require('./data.json'); // Adjust the path as needed

// create your express server below
 const app = express();

// add your routes and middleware below
app.use(morgan('dev'));  //applying middleware


app.get('/', function(req, res) {
   res.status(200).send("New Express Server") 
});


app.get('/data', (req, res) => {
  res.json(data); // Send the JSON data as a response
});

// finally export the express application
module.exports = app;
