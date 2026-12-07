import { model, models, Schema } from 'mongoose';
import type { Model } from 'mongoose';

export type UserDocument = {
  name: string;
  email: string;
  passwordHash: string;
  /** Set by the handle-selection step after signup. Unset until then. */
  handle?: string;
  createdAt: Date;
  updatedAt: Date;
};

const userSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
      unique: true,
    },
    // Never returned by default. Select it explicitly with `.select('+passwordHash')`.
    passwordHash: { type: String, required: true, select: false },
    handle: { type: String, lowercase: true, trim: true },
  },
  { strict: true, timestamps: true },
);

// Sparse so users without a handle yet don't collide on a missing value. It also serves
// the public profile lookup by handle; query with a lowercased value to use it.
userSchema.index({ handle: 1 }, { unique: true, sparse: true });

export const User = (models.User as Model<UserDocument> | undefined) ?? model<UserDocument>('User', userSchema);
