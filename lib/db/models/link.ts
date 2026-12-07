import { model, models, Schema, Types } from 'mongoose';
import type { Model } from 'mongoose';

import { LINK_TITLE_MAX, LINK_URL_MAX } from '@/lib/validation/link';

export type LinkDocument = {
  userId: Types.ObjectId;
  title: string;
  url: string;
  createdAt: Date;
  updatedAt: Date;
};

const linkSchema = new Schema<LinkDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true, minlength: 1, maxlength: LINK_TITLE_MAX },
    url: {
      type: String,
      required: true,
      trim: true,
      maxlength: LINK_URL_MAX,
      // Last line of defence; lib/validation/link.ts is the real check.
      match: /^https?:\/\//i,
    },
  },
  { strict: true, timestamps: true },
);

// One index serves the dashboard list (newest first) and every { _id, userId } write.
// No handle here: the public profile looks up the user by handle, then links by userId.
linkSchema.index({ userId: 1, createdAt: -1 });

export const Link = (models.Link as Model<LinkDocument> | undefined) ?? model<LinkDocument>('Link', linkSchema);
