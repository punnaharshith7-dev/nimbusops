import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import {validateResource} from './validation.js';
export const app=express();
app.disable('x-powered-by');
app.use(cors({origin:process.env.CLIENT_ORIGIN||'http://localhost:5173'}));
app.use(express.json({limit:'100kb'}));
const resourceSchema=new mongoose.Schema({
 name:{type:String,required:true,trim:true,maxlength:100},
 provider:{type:String,enum:['AWS','Azure','GCP'],required:true},
 service:{type:String,required:true,trim:true,maxlength:100},
 region:{type:String,required:true,trim:true,maxlength:100},
 status:{type:String,enum:['Active','Stopped','Warning'],default:'Active'},
 monthlyCost:{type:Number,min:0,required:true}
},{timestamps:true,strict:'throw'});
export const Resource=mongoose.models.Resource||mongoose.model('Resource',resourceSchema);
const handler=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
app.get('/api/health',(_req,res)=>res.json({status:'ok',database:mongoose.connection.readyState===1?'connected':'disconnected'}));
app.get('/api/resources',handler(async(req,res)=>{
 const limit=Math.min(100,Math.max(1,Number.parseInt(req.query.limit,10)||50));
 const page=Math.max(1,Number.parseInt(req.query.page,10)||1);
 const filter={};
 if(req.query.provider){if(!['AWS','Azure','GCP'].includes(req.query.provider))return res.status(400).json({error:'Invalid provider'});filter.provider=req.query.provider}
 res.json(await Resource.find(filter).sort({createdAt:-1}).skip((page-1)*limit).limit(limit).lean());
}));
app.post('/api/resources',handler(async(req,res)=>{
 const checked=validateResource(req.body);
 if(checked.error)return res.status(400).json({error:checked.error});
 res.status(201).json(await Resource.create(checked.value));
}));
app.put('/api/resources/:id',handler(async(req,res)=>{
 if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({error:'Invalid resource ID'});
 const checked=validateResource(req.body,{partial:true});
 if(checked.error)return res.status(400).json({error:checked.error});
 const doc=await Resource.findByIdAndUpdate(req.params.id,{$set:checked.value},{new:true,runValidators:true});
 if(!doc)return res.status(404).json({error:'Resource not found'});
 res.json(doc);
}));
app.delete('/api/resources/:id',handler(async(req,res)=>{
 if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({error:'Invalid resource ID'});
 const doc=await Resource.findByIdAndDelete(req.params.id);
 if(!doc)return res.status(404).json({error:'Resource not found'});
 res.status(204).end();
}));
app.use((req,res)=>res.status(404).json({error:'Route not found'}));
app.use((err,req,res,next)=>{
 if(err instanceof SyntaxError&&err.status===400)return res.status(400).json({error:'Malformed JSON'});
 if(err.name==='ValidationError'||err.name==='StrictModeError'||err.name==='CastError')return res.status(400).json({error:err.message});
 console.error(err);
 res.status(500).json({error:'Internal server error'});
});
