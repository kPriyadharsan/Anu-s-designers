import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {
  getTodayInKolkata,
  isValidCalendarDate,
  validateEnquiryPayload,
} from '../src/validators/enquiryValidator.js';
import { createEnquiry } from '../src/services/enquiryService.js';
import { Enquiry } from '../src/models/Enquiry.js';
import { createInMemoryRateLimiter } from '../src/middleware/rateLimit.js';
import { createApp } from '../src/app.js';

const fixedNow = new Date('2026-12-24T19:00:00.000Z'); // 2026-12-25 00:30 IST (Asia/Kolkata)

const validPayload = () => ({
  fullName: '  Priya Nair  ',
  phone: '+91 98765 43210',
  email: 'Priya@Example.com',
  serviceCategory: 'hand-embroidery',
  occasion: 'Wedding',
  requiredDate: getTodayInKolkata(new Date()),
  designReference: 'AD-HE-01',
  message: 'Looking for silk blouse hand embroidery details.',
  website: '',
});

const postJson = (server, path, body) =>
  new Promise((resolve, reject) => {
    const addr = server.address();
    const raw = typeof body === 'string' ? body : JSON.stringify(body);
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: addr.port,
        path,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(raw),
        },
      },
      (res) => {
        let chunks = '';
        res.on('data', (c) => { chunks += c; });
        res.on('end', () => {
          resolve({ status: res.statusCode, headers: res.headers, body: JSON.parse(chunks) });
        });
      }
    );
    req.on('error', reject);
    req.write(raw);
    req.end();
  });

const getJson = (server, path) =>
  new Promise((resolve, reject) => {
    const addr = server.address();
    http.get(`http://127.0.0.1:${addr.port}${path}`, (res) => {
      let chunks = '';
      res.on('data', (c) => { chunks += c; });
      res.on('end', () => {
        resolve({ status: res.statusCode, body: JSON.parse(chunks) });
      });
    }).on('error', reject);
  });

describe('enquiryValidator', () => {
  it('computes today in Asia/Kolkata accurately across UTC midnight', () => {
    assert.equal(getTodayInKolkata(fixedNow), '2026-12-25');
  });

  it('validates real calendar dates strictly', () => {
    assert.equal(isValidCalendarDate('2026-12-25'), true);
    assert.equal(isValidCalendarDate('2026-02-31'), false);
    assert.equal(isValidCalendarDate('2026-13-01'), false);
    assert.equal(isValidCalendarDate('25-12-2026'), false);
  });

  it('accepts a valid enquiry and normalizes fields while stripping unexpected keys', () => {
    const res = validateEnquiryPayload(
      {
        ...validPayload(),
        status: 'converted',
        role: 'owner',
        _id: 'injected-id',
      },
      { now: fixedNow }
    );
    assert.equal(res.ok, true);
    assert.equal(res.isSpam, false);
    assert.equal(res.data.fullName, 'Priya Nair');
    assert.equal(res.data.phoneNormalized, '919876543210');
    assert.equal(res.data.email, 'priya@example.com');
    assert.equal('status' in res.data, false);
    assert.equal('role' in res.data, false);
    assert.equal('website' in res.data, false);
  });

  it('rejects missing required fields', () => {
    const res = validateEnquiryPayload({}, { now: fixedNow });
    assert.equal(res.ok, false);
    assert.ok(res.errors.fullName);
    assert.ok(res.errors.phone);
    assert.ok(res.errors.serviceCategory);
    assert.ok(res.errors.message);
  });

  it('rejects punctuation-only, too-short, too-long, and alphabetic phone numbers', () => {
    for (const bad of ['-------', '123456', '1234567890123456', 'abc1234567']) {
      const res = validateEnquiryPayload({ ...validPayload(), phone: bad }, { now: fixedNow });
      assert.equal(res.ok, false, `Expected phone "${bad}" to fail`);
      assert.ok(res.errors.phone);
    }
  });

  it('rejects past dates in Asia/Kolkata and invalid calendar dates, allows blank optional date', () => {
    const past = validateEnquiryPayload({ ...validPayload(), requiredDate: '2026-12-24' }, { now: fixedNow });
    assert.equal(past.ok, false);
    assert.ok(past.errors.requiredDate);

    const invalid = validateEnquiryPayload({ ...validPayload(), requiredDate: '2026-02-30' }, { now: fixedNow });
    assert.equal(invalid.ok, false);
    assert.ok(invalid.errors.requiredDate);

    const blank = validateEnquiryPayload({ ...validPayload(), requiredDate: '' }, { now: fixedNow });
    assert.equal(blank.ok, true);
  });

  it('rejects oversized inputs and non-string Mongo operator objects', () => {
    const oversized = validateEnquiryPayload(
      { ...validPayload(), message: 'a'.repeat(1001) },
      { now: fixedNow }
    );
    assert.equal(oversized.ok, false);
    assert.ok(oversized.errors.message);

    const injection = validateEnquiryPayload(
      { ...validPayload(), fullName: { $ne: '' } },
      { now: fixedNow }
    );
    assert.equal(injection.ok, false);
    assert.ok(injection.errors.fullName);
  });

  it('flags honeypot submissions as spam without errors', () => {
    const res = validateEnquiryPayload(
      { ...validPayload(), website: 'https://spam.example' },
      { now: fixedNow }
    );
    assert.equal(res.ok, true);
    assert.equal(res.isSpam, true);
    assert.equal(res.data, null);
  });
});

describe('enquiryService & Mongoose schema', () => {
  it('throws 503 when MongoDB is disconnected', async () => {
    let calledCreate = false;
    await assert.rejects(
      () =>
        createEnquiry(
          {
            ...validPayload(),
            phoneNormalized: '919876543210',
          },
          {
            dbStatusFn: () => ({ status: 'disconnected' }),
            model: {
              create: async () => {
                calledCreate = true;
              },
            },
          }
        ),
      (err) => err.statusCode === 503
    );
    assert.equal(calledCreate, false);
  });

  it('sanitizes Mongoose ValidationError into safe 400 without internal details', async () => {
    const validationErr = new Error('Internal schema trace');
    validationErr.name = 'ValidationError';
    validationErr.errors = { message: { message: 'Validator failed internal path' } };

    await assert.rejects(
      () =>
        createEnquiry(
          { ...validPayload(), phoneNormalized: '919876543210' },
          {
            dbStatusFn: () => ({ status: 'connected' }),
            model: { create: async () => { throw validationErr; } },
          }
        ),
      (err) =>
        err.statusCode === 400 &&
        !err.message.includes('Internal schema trace') &&
        err.errors?.message === 'Please check this field and try again.'
    );
  });

  it('persists only explicit fields and returns accurate serviceLabel receipt (mocked DB)', async () => {
    let persistedDoc = null;
    const receipt = await createEnquiry(
      {
        fullName: 'Priya Nair',
        phone: '+91 98765 43210',
        phoneNormalized: '919876543210',
        email: 'priya@example.com',
        serviceCategory: 'ladies-tailoring',
        occasion: 'Wedding',
        requiredDate: '2026-12-25',
        designReference: 'AD-LT-01',
        message: 'Looking for pleated sleeve stitching details.',
      },
      {
        dbStatusFn: () => ({ status: 'connected' }),
        model: {
          create: async (doc) => {
            persistedDoc = doc;
            return { ...doc, createdAt: fixedNow };
          },
        },
      }
    );

    assert.equal(persistedDoc.source, 'website');
    assert.equal(persistedDoc.status, 'new');
    assert.equal('website' in persistedDoc, false);
    assert.equal(receipt.serviceLabel, 'Ladies Tailoring');
    assert.match(receipt.enquiryNumber, /^ENQ-\d{4}-[0-9A-F]{6}$/);
  });

  it('Enquiry Mongoose schema has no unique constraint on phoneNormalized', () => {
    const phonePath = Enquiry.schema.path('phoneNormalized');
    assert.ok(phonePath);
    assert.notEqual(phonePath.options.unique, true);
    const indexes = Enquiry.schema.indexes();
    const phoneIndex = indexes.find(([fields]) => fields.phoneNormalized === 1);
    assert.ok(phoneIndex);
    assert.notEqual(phoneIndex[1]?.unique, true);
  });
});

describe('HTTP routes & middleware', () => {
  it('handles health (503 offline), validation (400), malformed JSON (400), honeypot (202), and DB offline (503)', async () => {
    const app = createApp();
    const server = app.listen(0);
    try {
      const health = await getJson(server, '/api/health');
      assert.equal(health.status, 503);
      assert.equal(health.body.status, 'degraded');

      const badBody = await postJson(server, '/api/enquiries', '{broken');
      assert.equal(badBody.status, 400);

      const invalid = await postJson(server, '/api/enquiries', { phone: '---' });
      assert.equal(invalid.status, 400);
      assert.ok(invalid.body.errors?.phone);

      const spam = await postJson(server, '/api/enquiries', {
        ...validPayload(),
        website: 'http://bot.example',
      });
      assert.equal(spam.status, 202);

      const offline = await postJson(server, '/api/enquiries', validPayload());
      assert.equal(offline.status, 503);
      assert.equal(offline.body.status, 'error');
      assert.equal('stack' in offline.body, false);
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('enforces in-memory rate limit returning 429 with Retry-After', () => {
    const limiter = createInMemoryRateLimiter({ windowMs: 60_000, maxRequests: 2 });
    let nextCalls = 0;
    let lastStatus = null;
    const headers = {};
    const req = { ip: '127.0.0.1' };
    const res = {
      set: (k, v) => { headers[k] = v; },
      status: (s) => { lastStatus = s; return res; },
      json: () => res,
    };

    limiter(req, res, () => { nextCalls += 1; });
    limiter(req, res, () => { nextCalls += 1; });
    limiter(req, res, () => { nextCalls += 1; });

    assert.equal(nextCalls, 2);
    assert.equal(lastStatus, 429);
    assert.ok(headers['Retry-After']);
  });
});
