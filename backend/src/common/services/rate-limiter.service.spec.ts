import { Test, TestingModule } from '@nestjs/testing';
import { RateLimiterService } from './rate-limiter.service';

describe('RateLimiterService', () => {
  let service: RateLimiterService;

  beforeEach(() => {
    service = new RateLimiterService();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should allow attempts within the limit', () => {
    const key = 'test-key';
    const result = service.checkLimit(key, 3, 60000);
    expect(result.allowed).toBe(true);
    expect(result.remaining).toBe(2);
  });

  it('should block attempts after reaching the limit', () => {
    const key = 'test-key-block';
    service.checkLimit(key, 2, 60000);
    service.checkLimit(key, 2, 60000);
    const result = service.checkLimit(key, 2, 60000);
    expect(result.allowed).toBe(false);
    expect(result.remaining).toBe(0);
  });

  it('should reset after the window expires', () => {
    const key = 'test-key-reset';
    service.checkLimit(key, 1, 1);
    // Manually expire the record
    (service as any).attempts.get(key)!.firstAttempt = 0;
    const result = service.checkLimit(key, 1, 60000);
    expect(result.allowed).toBe(true);
  });

  it('should reset a key', () => {
    const key = 'test-key-reset2';
    service.checkLimit(key, 1, 60000);
    service.reset(key);
    const result = service.checkLimit(key, 1, 60000);
    expect(result.allowed).toBe(true);
    expect(result.remaining).toBe(0);
  });
});
