import { ConfigService } from './config.service';

describe('ConfigService', () => {
    afterEach(() => {
        delete (window as any).__APP_CONFIG__;
    });

    it('calls the API on the same origin under /api by default', () => {
        expect(new ConfigService().apiBaseUrl).toBe('/api');
    });

    it('uses the runtime config base url when provided', () => {
        (window as any).__APP_CONFIG__ = { api: { baseUrl: 'https://x.test' } };
        expect(new ConfigService().apiBaseUrl).toBe('https://x.test');
    });
});
