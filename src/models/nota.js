import mongoose from 'mongoose';

const notaSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true },
    contenido: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Nota', notaSchema);
