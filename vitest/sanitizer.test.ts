// sanitizer.test.ts
import { describe, it, expect, vi } from 'vitest';
import type { Request, Response } from 'express';
import { sanitizer } from '../src/utils/sanitizer';

describe('sanitizer middleware', () => {
  it('should sanitize string fields in req.body', () => {
    const req = {
      body: {
        name: ' <script>bad</script> ',
        password: 'password',
        email: 'email',
      },
    } as unknown as Request;

    const next = vi.fn();

    sanitizer(req, {} as Response, next);

    expect(req.body.name).toBe('scriptbad/script');
    expect(req.body.password).toBe('password');
    expect(req.body.email).toBe('email');
    expect(next).toHaveBeenCalled();
  });

  it('should sanitize req.query if it is a string', () => {
    const req = {
      query: { q: ' <b>test</b> ' },
    } as unknown as Request;

    const next = vi.fn();

    sanitizer(req, {} as Response, next);

    expect(req.query.q).toBe('btest/b'); // sanitizeString will strip < and >
    expect(next).toHaveBeenCalled();
  });

  it('should sanitize array items in req.query', () => {
    const req = {
      query: [' <b>item1</b> ', 'password', 'email'],
    } as unknown as Request;

    const next = vi.fn();

    sanitizer(req, {} as Response, next);

    expect(req.query[0]).toBe('bitem1/b');
    expect(req.query[1]).toBe('password');
    expect(req.query[2]).toBe('email');
    expect(next).toHaveBeenCalled();
  });

  it('should skip sanitizing if req.body is not an object', () => {
    const req = {
      body: 'just a string',
    } as unknown as Request;

    const next = vi.fn();

    sanitizer(req, {} as Response, next);

    expect(req.body).toBe('just a string');
    expect(next).toHaveBeenCalled();
  });
});
