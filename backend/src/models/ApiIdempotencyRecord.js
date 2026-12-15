const mongoose = require("mongoose");

const IDEMPOTENCY_SCOPES = [
  "supplier-create",
  "customer-create",
  "product-create",
  "purchase-create",
];
const IDEMPOTENCY_STATUSES = ["in_progress", "completed", "failed"];

const apiIdempotencyRecordSchema = new mongoose.Schema(
  {
    businessId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
      required: true,
      index: true,
    },
    scope: {
      type: String,
      required: true,
      enum: IDEMPOTENCY_SCOPES,
      trim: true,
    },
    key: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    requestHash: {
      type: String,
      required: true,
      trim: true,
    },
    resourceId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: IDEMPOTENCY_STATUSES,
      default: "in_progress",
    },
    leaseToken: {
      type: String,
      default: null,
      trim: true,
    },
    leaseExpiresAt: {
      type: Date,
      default: null,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    responseStatus: {
      type: Number,
      default: null,
    },
    responseBody: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    errorMessage: {
      type: String,
      default: "",
      trim: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

apiIdempotencyRecordSchema.index(
  { businessId: 1, scope: 1, key: 1 },
  { unique: true }
);
apiIdempotencyRecordSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
apiIdempotencyRecordSchema.index({ businessId: 1, scope: 1, resourceId: 1 });

module.exports = mongoose.model("ApiIdempotencyRecord", apiIdempotencyRecordSchema);
module.exports.IDEMPOTENCY_SCOPES = IDEMPOTENCY_SCOPES;
module.exports.IDEMPOTENCY_STATUSES = IDEMPOTENCY_STATUSES;
