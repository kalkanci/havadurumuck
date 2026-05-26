export class ApiError extends Error {
  public status: number;
  public url: string;

  constructor(status: number, message: string, url: string = '') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.url = url;
  }
}

export class NetworkError extends Error {
  constructor(message: string = 'Network Error') {
    super(message);
    this.name = 'NetworkError';
  }
}
