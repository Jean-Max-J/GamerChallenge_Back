export interface HttpClientErrorOptions {
  statusCode: number;
}

export class HttpClientError extends Error {
  public statusCode: number;

  constructor(message: string, { statusCode }: HttpClientErrorOptions) {
    super(message);
    
    this.name = new.target.name; // nom dynamique de la classe enfant
    this.statusCode = statusCode;

    // Capture la trace (utile pour debug)
    Error.captureStackTrace?.(this, this.constructor);
  }
}

export class BadRequestError extends HttpClientError {
  constructor(message: string) {
    super(message, { statusCode: 400 });
  }
}

export class UnauthorizedError extends HttpClientError {
  constructor(message: string) {
    super(message, { statusCode: 401 });
  }
}

export class NotFoundError extends HttpClientError {
  constructor(message: string) {
    super(message, { statusCode: 404 });
  }
}

export class ConflictError extends HttpClientError {
  constructor(message: string) {
    super(message, { statusCode: 409 });
  }
}
