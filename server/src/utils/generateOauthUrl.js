const OauthClient=require("../config/OAuth")
const generateOauthUrl=()=>{
 const url = OauthClient.generateAuthUrl({
    access_type: "online",
    scope: ["openid", "email", "profile"]
  });
  return url;
}
module.exports=generateOauthUrl;