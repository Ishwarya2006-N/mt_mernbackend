import { model, Schema } from "mongoose";

//structure for the database
const taskschema=new Schema({
    task:{
        type:String,
        required:true,
        unique:true
    }
});

//model for the database
const taskmodel=model("Tasks",taskschema);

export default taskmodel;