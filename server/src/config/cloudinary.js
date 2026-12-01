const cloudinary = require('cloudinary').v2;
const cloudinaryConfig=cloudinary.config({ 
  cloud_name: process.env.CLOUD_NAME, 
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET
});

module.exports=cloudinary;
//at this point only we congig our credindtials .it doesnt communicate with cloudinary server yet.
//when we upload image only at that time this credintial goes to cloudinary server