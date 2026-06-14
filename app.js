const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send(`
    
    
    
      
My first deployed app!

      
Running on Node.js behind Nginx on AWS EC2.


    
    
  `);
});

app.listen(3000, () => console.log('App on port 3000'));
