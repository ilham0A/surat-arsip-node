import { Router } from 'express';
import { HttpError, kirim } from './http.js';
import { hapusSurat, semuaSurat, tambahSurat, ubahSurat } from './surat-masuk.repository.js';
import { bacaId, bacaSurat } from './surat-masuk.validation.js';

export const suratMasukRouter = Router();

function metodeDitolak(izin) {
  return (req, res) => {
    res.set('Allow', izin);
    throw new HttpError(405, 'Metode permintaan tidak didukung.');
  };
}

suratMasukRouter
  .route('/')
  .get(async (req, res) => {
    kirim(res, 'Data surat masuk berhasil diambil.', await semuaSurat());
  })
  .post(async (req, res) => {
    const hasil = await tambahSurat(bacaSurat(req.body ?? null));
    kirim(res, `Surat masuk berhasil ditambahkan. Nomor agenda: ${hasil.noagenda}`, hasil, 201);
  })
  .all(metodeDitolak('GET, POST'));

suratMasukRouter
  .route('/:id')
  .put(async (req, res) => {
    const id = bacaId(req.params.id);
    if (!(await ubahSurat(id, bacaSurat(req.body ?? null)))) {
      throw new HttpError(404, 'Data surat tidak ditemukan.');
    }
    kirim(res, 'Data surat berhasil diperbarui. Nomor agenda tetap dipertahankan.');
  })
  .delete(async (req, res) => {
    if (!(await hapusSurat(bacaId(req.params.id)))) {
      throw new HttpError(404, 'Data surat tidak ditemukan.');
    }
    kirim(res, 'Data surat berhasil dihapus.');
  })
  .all(metodeDitolak('PUT, DELETE'));
