/** Galat yang pesannya aman ditampilkan ke pengguna. Ditangkap oleh middleware errorHandler. */
export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export const badRequest = (message) => new HttpError(400, message)
export const unauthorized = (message = 'Silakan masuk terlebih dahulu.') => new HttpError(401, message)
export const notFound = (message) => new HttpError(404, message)
