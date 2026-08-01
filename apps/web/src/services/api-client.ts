export class ApiClient {
  constructor(private readonly baseUrl: string) {}

  // TODO: Add typed request helpers when API contracts are finalized.
  getBaseUrl() {
    return this.baseUrl;
  }
}
