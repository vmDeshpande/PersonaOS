import { Schema, model } from "mongoose";

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    identity: {
      type: Schema.Types.Mixed,
      default: {},
    },

    roadmap: {
      type: Schema.Types.Mixed,
      default: null,
    },

    curatedResources: {
      type: Schema.Types.Mixed,
      default: null,
    },
    reflections: {
      type: [
        {
          date: Date,

          reflection: String,

          analysis: Schema.Types.Mixed,
        },
      ],

      default: [],
    },
    experience: {
      type: Schema.Types.Mixed,
      default: null,
    },
    recommendations: {
      type: Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

export const UserModel = model("User", UserSchema);
