import mongoose from 'mongoose';


const ProjectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },

    description: {
        type: String,
        trim: true,
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    members: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        }
    ],

    dueDate: {
        type: Date,
        default: null,
    },

    statut: {
        type: String,
        enum: ['Actived', 'Completed', 'Archived', 'Canceled'],
        default: 'Actived'
    }
}, {
    timestamps: true,
});

export const Project = mongoose.model('Project', ProjectSchema);