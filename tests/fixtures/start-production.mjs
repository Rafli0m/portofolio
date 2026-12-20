import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';

// This SMTP fixture exists only on loopback and never relays a message.
const smtp = createServer((socket) => {
  let buffer = '';
  let readingMessage = false;
  socket.setEncoding('utf8');
  socket.write('220 localhost test SMTP\r\n');
  socket.on('error', () => socket.destroy());
  socket.on('data', (data) => {
    buffer += data;
    let lineEnd;
    while ((lineEnd = buffer.indexOf('\r\n')) >= 0) {
      const line = buffer.slice(0, lineEnd);
      buffer = buffer.slice(lineEnd + 2);
      if (readingMessage) {
        if (line === '.') {
          readingMessage = false;
          socket.write('250 accepted locally\r\n');
        }
      } else if (/^(EHLO |HELO |MAIL FROM:|RCPT TO:)/.test(line)) {
        socket.write('250 localhost\r\n');
      } else if (line === 'DATA') {
        readingMessage = true;
        socket.write('354 send message\r\n');
      } else if (line === 'QUIT') {
        socket.end('221 closing\r\n');
      } else {
        socket.write('502 unsupported command\r\n');
      }
    }
  });
});

smtp.listen(0, '127.0.0.1');
await once(smtp, 'listening');

const nextServer = spawn(process.execPath, [
  'node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '4319',
], {
  stdio: 'inherit',
  env: {
    ...process.env,
    CONTACT_EMAIL_TO: 'portfolio@example.test',
    CONTACT_TRUSTED_IP_HEADER: 'x-portfolio-test-client-ip',
    SMTP_HOST: '127.0.0.1',
    SMTP_PORT: String(smtp.address().port),
    SMTP_SECURE: 'false',
    SMTP_USER: '',
    SMTP_PASS: '',
    SMTP_FROM: 'Portfolio Test <sender@example.test>',
    RESEND_API_KEY: '',
  },
});

nextServer.once('exit', (code) => {
  smtp.close();
  process.exitCode = code ?? 0;
});
process.once('SIGINT', () => nextServer.kill());
process.once('SIGTERM', () => nextServer.kill());
