import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import path from "path";

const app=express();
app.use(express.static(path.join(path.resolve(),"static")))
import {v2 as cloudinary} from "cloudinary";

cloudinary.config({ 
        cloud_name: 'do9qjkqig', 
        api_key: '547964225314251', 
        api_secret: 'CJjdmBuyoV_jxduRq3KroeuXe2M', // Click 'View API Keys' above to copy your API secret
    });
mongoose.connect("mongodb+srv://imrankathia503:APeHcSvJ2MVWsCP8@cluster0.d5z2s33.mongodb.net/",
    {
        dbName:"Uploading"
    }
).then(()=>console.log("Mongodb Connected Successfully...!")).catch((err)=>console.log(err));

app.get("/",(req,res)=>{
    res.render("index.ejs",{url:null})
})

const storage = multer.diskStorage({
  destination: './public/uploads',
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname)
    cb(null, file.fieldname + '-' + uniqueSuffix)
  },
})

const upload=multer({storage:storage});

const imageSchema=new mongoose.Schema({
  filname:String,
  public_id:String,
  imgUrl:String
})

const File=mongoose.model("upload",imageSchema);

app.post("/upload",upload.single("file"),async (req,res)=>{
  const file=req.file.path;

  const cloudinaryRes=await cloudinary.uploader.upload(file,{
   folder:"Uploads_Files"
  })

  const db=await File.create({
    filename:file.originalname,
    public_id:cloudinaryRes.public_id,
    imgUrl:cloudinaryRes.secure_url
  })

  res.render("index.ejs",{url:cloudinaryRes.secure_url})
 // res.json({message:"file uploaded successfully",cloudinaryRes})
})
const port=80;
app.listen(port,()=>console.log(`server running at port ${port}`))