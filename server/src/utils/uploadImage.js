const cloudinary = require("../config/cloudinary");
const uploadImage = async (file) => {
  try {
    const result = await cloudinary.uploader.upload(
      `data:${file.mimetype};base64,${file.buffer.toString("base64")}`,
      { folder: "quiz-images" }
    );
    return {success:true,url:result.secure_url};
  } catch (error) {
    console.log("Error in cloudinary upload image:",error);
    return {success:false,error:error}
  }
};
module.exports=uploadImage;