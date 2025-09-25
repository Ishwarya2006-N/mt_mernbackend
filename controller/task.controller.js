import taskmodel from "../model/task.model.js"

//get method for reading
export const taskget=async(req,res)=>{
    try {
        const task=await taskmodel.find();
        res.json(task);
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

//post method for creating
export const taskcreate=async(req,res)=>{
    console.log(req.body);
    const newtask=new taskmodel({
        task:req.body.task
});
    try {
       const savedtask=await newtask.save();
       return res.status(201).json(savedtask); 
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

//delete method for deleting
export const taskdelete=async(req,res)=>{
    try {
        const deletedtask=await taskmodel.findByIdAndDelete(req.params.id);
        if(deletedtask===null){
            return res.status(404).json({message:"cannot find movie to delete"})
        }
        res.json({ message: "Movie deleted successfully" });
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};