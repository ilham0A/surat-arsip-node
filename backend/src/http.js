/** Kesalahan yang pesannya aman ditampilkan ke pengguna. */
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/** Format jawaban sama dengan api.php versi lama: { status, message, data }. */
export function kirim(res, message, data = null, code = 200) {
  res.status(code).json({ status: 'success', message, data });
}
