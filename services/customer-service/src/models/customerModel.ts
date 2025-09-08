import mongoose, {Schema, Document} from "mongoose";

export interface ICustomer extends Document {
    name: string;
    email: string;
}

const customerSchema = new Schema ({
    name: {type:String, required: true},
    email: {type:String, required: true, unique: true},
  }, 
{timestamps: true}
);

export const Customer = mongoose.model<ICustomer>("Customer", customerSchema);