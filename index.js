const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();
const connectDB = require('./config/db');
require('dotenv').config()


const PORT = process.env.PORT || 8000;

const uploadRoutes = require('./routes/uploads');
const signupRoute = require('./routes/signupRoute');
const loginRoute = require('./routes/loginRoute')

app.use(bodyParser.json());
app.use(cors())

app.use('/api/register', signupRoute);
app.use('/api/auth', loginRoute);
app.use('/api/upload', uploadRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'Working!!!' });
});

const start = async()=>{
  try {
    await connectDB()
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (error) {
    console.log(error);  
  }
}

start()