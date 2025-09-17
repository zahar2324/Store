import { Inngest } from "inngest";
import connectDB from "./db";
import User from "@/models/User";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "store-next" });

export const asyncUserCreation = inngest.createFunction(
    {
        id: 'store-user-created-from-clerk'
    },
    {
        event: 'clerk/user.created'
    },
    async ({ event, step }) => {
        const {id, first_name, last_name, email_address, image_url} = event.data;
        const userData = {
            _id:id,
            name: first_name + ' ' + last_name,
            email:email_address[0].email_address,
            imageUrl : image_url
        }
        await connectDB();
        await User.create(userData);
    }
)


export const syncUserUpdation = inngest.createFunction(
    {
        id: 'store-user-updated-from-clerk'
    },
    {
        event: 'clerk/user.updated'
    },
    async ({ event, step }) => {
        const {id, first_name, last_name, email_address, image_url} = event.data;
        const userData = {
            _id:id,
            name: first_name + ' ' + last_name,
            email:email_address[0].email_address,
            imageUrl : image_url
        }
        await connectDB();
        await User.findByIdAndUpdate(id, userData);
    }
)



export const asyncUserDeletion = inngest.createFunction(
    {
        id: 'store-user-deleted-from-clerk'
    },
    {
        event: 'clerk/user.deleted'
    },
    async ({ event, step }) => {
        const {id} = event.data;
        await connectDB();
        await User.findByIdAndDelete(id);
    }
)
