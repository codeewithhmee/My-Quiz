const User=require("../../model/user.model")
const changeName=async ({name,userId,image}) => {
    try {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error("User not found");
        }
        user.name = name;
        if(image)user.image=image;
        await user.save();
        return { message: "Name changed successfully" };
        
    }
    catch(error){
        console.error("Error changing name:", error);
        return { message: "Failed to change name" };
    }
}
module.exports=changeName;
