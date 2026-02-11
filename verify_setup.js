const http = require('http');

const post = (path, data) => {
    return new Promise((resolve, reject) => {
        const req = http.request({
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(data)
            }
        }, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
        });
        req.on('error', reject);
        req.write(data);
        req.end();
    });
};

const run = async () => {
    try {
        console.log('--- Starting Verification ---');

        // 1. Create User
        const userPayload = JSON.stringify({ name: "Tester", email: `test${Date.now()}@example.com` });
        console.log(`\nCreating User...`);
        const userRes = await post('/users', userPayload);
        console.log(`Status: ${userRes.status}`);
        console.log(userRes.body);

        if (userRes.status !== 201) return;
        const userId = userRes.body.data.user.id;

        // 2. Create Meeting
        const startTime = new Date();
        const endTime = new Date(startTime.getTime() + 60 * 60 * 1000); // 1 hour later

        const meetingPayload = JSON.stringify({
            userId,
            title: "First Meeting",
            description: "Test",
            startTime: startTime.toISOString(),
            endTime: endTime.toISOString()
        });

        console.log(`\nCreating Meeting...`);
        const meetingRes = await post('/meetings', meetingPayload);
        console.log(`Status: ${meetingRes.status}`);
        console.log(meetingRes.body);

        // 3. Create Overlapping Meeting
        console.log(`\nAttempting Overlapping Meeting (Expect 400)...`);
        const overlapRes = await post('/meetings', meetingPayload);
        console.log(`Status: ${overlapRes.status}`);
        console.log(overlapRes.body);

        if (overlapRes.status === 400) {
            console.log('\nSUCCESS: Overlap detected correctly.');
        } else {
            console.log('\nFAILURE: Overlap NOT detected.');
        }

    } catch (err) {
        console.error(err);
    }
};

run();
