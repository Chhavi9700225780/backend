const File = require("../models/File");

exports.localFileUpload = async (req, res)=>{
      try{
        const file = req.files.file;
        console.log("file:", file);

        let path = __dirnam + "/files" + Date.now() + `${file.name.split(".")[1]}`;
        console.log("path :", path);
       
        file.mv(path, (err)=>{
           console.log(err);
        });
        res.json({
            success:true,
            message:"successfully Loaded"
        });

      }catch(error){
        console.log("Not able to load");
        console.error(error);
      }
}