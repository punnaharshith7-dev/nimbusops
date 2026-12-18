import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import 'dotenv/config';
const app=express();
app.use(cors({origin:'http://localhost:5173'}));
app.use(express.json({limit:'100kb'}));
const Resource=mongoose.model('Resource',new mongoose.Schema({
 name:{type:String,required:true,trim:true,maxlength:100},
 provider:{type:String,enum:['AWS','Azure','GCP'],required:true},
 service:{type:String,required:true,trim:true},
 region:{type:String,required:true,trim:true},
 status:{type:String,enum:['Active','Stopped','Warning'],default:'Active'},
 monthlyCost:{type:Number,min:0,required:true}
},{timestamps:true}));
app.get('/api/health',(_,res)=>res.json({status:'ok'}));
app.get('/api/resources',async(_,res,next)=>{try{res.json(await Resource.find().sort({createdAt:-1}).limit(500))}catch(e){next(e)}});
app.post('/api/resources',async(req,res,next)=>{try{res.status(201).json(await Resource.create(req.body))}catch(e){next(e)}});
app.put('/api/resources/:id',async(req,res,next)=>{try{
if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({error:'Invalid ID'});
const x=await Resource.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});
if(!x)return res.status(404).json({error:'Not found'});res.json(x)
}catch(e){next(e)}});
app.delete('/api/resources/:id',async(req,res,next)=>{try{
if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({error:'Invalid ID'});
const x=await Resource.findByIdAndDelete(req.params.id);
if(!x)return res.status(404).json({error:'Not found'});res.status(204).end()
}catch(e){next(e)}});
app.use((err,req,res,next)=>{if(err.name==='ValidationError')return res.status(400).json({error:err.message});console.error(err);res.status(500).json({error:'Server error'})});
mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/nimbusops').then(()=>app.listen(process.env.PORT||4000)).catch(e=>{console.error(e);process.exit(1)});
