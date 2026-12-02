const Lobby = require("../../model/lobby.model");
const Quiz = require("../../model/quiz.model");

const startLobby=async (req,res)=>{
    const {quizId,maxPlayers}=req.body;
    const host_id=req.user._id;

    try {
        //lets validte if quiz id is authorized or can be oublic
        const quiz=await Quiz.findById(quizId);
        if(!quiz){
            return res.status(404).json({success:false,message:"Quiz not found"});
        }
        if(quiz.visibility==="private" && quiz.author.toString()!==host_id.toString()){
            return res.status(403).json({success:false,message:"You are not authorized to start this quiz"});
        }
        //lets make a random  token
        const token=Math.random().toString(36).substring(2,8);
        const lobby=await Lobby.create({
            quizId,
            token,
            host:host_id,
            maxPlayers
        });
        res.status(201).json({success:true,message:"Lobby created successfully",lobby});
    } catch (error) {
        console.error(error);
        res.status(500).json({success:false,message:"Internal server error"});
    }
}
module.exports={startLobby}