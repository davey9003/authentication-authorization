import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import router from './routes/authRoutes.js';

const app = express();
app.use(cors())
app.use(express.json())
app.use('/auth', router)

app.get('/',(req,res)=>{
  res.send('this is lit')
})

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`)
})
