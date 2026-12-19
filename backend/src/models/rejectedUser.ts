import mongoose from "mongoose";

const Schema = mongoose.Schema;

let RejectedUser = new Schema({
    kor_ime: {
        type: String
    },    
    imejl: {
      type: String
    }
})

export default mongoose.model('RejectedUser',RejectedUser,'odbijenikorisnici')