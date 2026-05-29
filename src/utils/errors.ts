export class NetworkError extends Error {
  constructor(message: string = 'Network error occurred') {
    super(message);
    this.name = 'NetworkError';
  }
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string = `API Error: ${status}`) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}
