import mongoose from 'mongoose';

const highlightSchema = new mongoose.Schema(
  {
    src: {
      type: String,
      required: true,
    },
    span: {
      type: String,
      default: 'col-span-1',
      trim: true,
    },
    height: {
      type: String,
      default: 'h-64',
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Highlight = mongoose.model('Highlight', highlightSchema);
export default Highlight;
