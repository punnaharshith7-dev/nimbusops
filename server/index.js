import mongoose from 'mongoose';
import 'dotenv/config';
import {app} from './src/app.js';
const port=Number(process.env.PORT||4000);
mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/nimbusops')
 .then(()=>app.listen(port,()=>console.log('NimbusOps API listening on '+port)))
 .catch(err=>{console.error('MongoDB connection failed:',err.message);process.exitCode=1});
