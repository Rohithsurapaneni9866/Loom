const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const express = require('express');
const authRoutes = require('../routes/authRoutes');

for (const route of ['/register', '/verify-and-register']) {
    test(`public signup roles on ${route}`, async (t) => {
        const app = express();
        app.use(express.json(), authRoutes);
        const server = app.listen(0, '127.0.0.1');
        t.after(() => server.close());
        await once(server, 'listening');
        const url = `http://127.0.0.1:${server.address().port}${route}`;

        // Omit the phone number so allowed requests stop at input validation
        // and never touch MongoDB or send an email.
        async function submit(role) {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role, email: 'test@example.org', otp: '123456' })
            });
            await response.json();
            return response.status;
        }

        for (const role of ['admin', ['admin'], { role: 'admin' }, null]) {
            assert.equal(await submit(role), 403);
        }
        for (const role of [undefined, 'student', 'parent', 'teacher']) {
            assert.equal(await submit(role), 400);
        }
    });
}
