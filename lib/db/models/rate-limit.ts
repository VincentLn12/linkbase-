import { model, models, Schema } from 'mongoose';
import type { Model } from 'mongoose';

export type RateLimitDocument = {
  key: string;
  count: number;
  expiresAt: Date;
};

const rateLimitSchema = new Schema<RateLimitDocument>(
  {
    key: { type: String, required: true, unique: true },
    count: { type: Number, required: true, default: 0 },
    expiresAt: { type: Date, required: true },
  },
  { strict: true, timestamps: true },
);

// MongoDB deletes each counter once its window has ended.
rateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RateLimit =
  (models.RateLimit as Model<RateLimitDocument> | undefined) ??
  model<RateLimitDocument>('RateLimit', rateLimitSchema);
