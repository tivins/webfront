export class WebRequest {
    #bearerToken = null;
    #customHeaders = new Map();

    /**
     * @param {string|null} bearer - Bearer token or null to remove
     * @returns {WebRequest}
     */
    setBearerToken(bearer) {
        this.#bearerToken = bearer;
        return this;
    }

    /**
     * @param {string} name
     * @param {string} value
     * @returns {WebRequest}
     */
    setHeader(name, value) {
        this.#customHeaders.set(name, value);
        return this;
    }

    /**
     * @param {string} url
     * @param {Record<string, any>} [params] - Query parameters
     * @returns {Promise<Response>}
     */
    async get(url, params = null) {
        const fullUrl = params ? this.buildUrl(url, params) : url;
        return this.request(fullUrl, { method: 'GET' });
    }

    /**
     * GET request that returns parsed JSON directly
     * @param {string} url
     * @param {Record<string, any>} [params] - Query parameters
     * @returns {Promise<any>}
     */
    async getJson(url, params = null) {
        const response = await this.get(url, params);
        return await response.json();
    }

    /**
     * @param {string} url
     * @param {any} data - Data to send (will be JSON stringified if object)
     * @returns {Promise<Response>}
     */
    async post(url, data) {
        const headers = this.getHeaders();
        const body = this.prepareBody(data, headers);
        return this.request(url, { method: 'POST', headers, body });
    }

    /**
     * POST request that returns parsed JSON directly
     * @param {string} url
     * @param {any} data - Data to send (will be JSON stringified if object)
     * @returns {Promise<any>}
     */
    async postJson(url, data) {
        const response = await this.post(url, data);
        return await response.json();
    }

    /**
     * Generic request method
     * @param {string} url
     * @param {RequestInit} options
     * @returns {Promise<Response>}
     */
    async request(url, options = {}) {
        const headers = options.headers || this.getHeaders();
        const response = await fetch(url, {
            ...options,
            headers: this.mergeHeaders(headers)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        return response;
    }

    /**
     * @returns {Headers}
     */
    getHeaders() {
        const headers = new Headers();

        if (this.#bearerToken) {
            headers.append('Authorization', `Bearer ${this.#bearerToken}`);
        }

        this.#customHeaders.forEach((value, name) => {
            headers.append(name, value);
        });

        return headers;
    }

    /**
     * @param {Headers|HeadersInit} existing
     * @returns {Headers}
     */
    mergeHeaders(existing) {
        const merged = new Headers(existing);
        const defaultHeaders = this.getHeaders();
        defaultHeaders.forEach((value, name) => {
            if (!merged.has(name)) {
                merged.append(name, value);
            }
        });
        return merged;
    }

    /**
     * @param {any} data
     * @param {Headers} headers
     * @returns {string|FormData|Blob}
     */
    prepareBody(data, headers) {
        if (data instanceof FormData || data instanceof Blob) {
            return data;
        }

        if (typeof data === 'object' && data !== null) {
            headers.set('Content-Type', 'application/json');
            return JSON.stringify(data);
        }

        return data;
    }

    /**
     * @param {string} url
     * @param {Record<string, any>} params
     * @returns {string}
     */
    buildUrl(url, params) {
        const urlObj = new URL(url, window.location.origin);
        Object.entries(params).forEach(([key, value]) => {
            if (value != null) {
                urlObj.searchParams.append(key, String(value));
            }
        });
        return urlObj.toString();
    }

    /**
     * Parse JSON response
     * @param {Response} response
     * @returns {Promise<any>}
     */
    async json(response) {
        return response.json();
    }
}