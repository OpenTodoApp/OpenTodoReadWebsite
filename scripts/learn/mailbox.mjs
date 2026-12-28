// A mailbox for one picture of Learn: the few words of IMAP that Read speaks (RFC 3501, read only), over TLS on port
// 993 of this computer, with a certificate made for the occasion.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import tls from 'node:tls';

/** Makes the certificate of the mail server in a folder, and says where it is: the app is started trusting it. */
export function certificate(dir, host) {
  const [key, cert] = [path.join(dir, 'mail.key'), path.join(dir, 'mail.crt')];
  execFileSync('openssl', ['req', '-x509', '-newkey', 'ec', '-pkeyopt', 'ec_paramgen_curve:prime256v1', '-nodes', '-days', '2', '-subj', `/CN=${host}`, '-addext', `subjectAltName=DNS:${host}`, '-keyout', key, '-out', cert], { stdio: 'ignore' });
  return { key, cert };
}

/** Opens the mailbox with its letters: [days ago, sender, address, subject, html]. */
export function mailbox({ key, cert }, letters) {
  const mail = [...letters].sort((a, b) => b[0] - a[0]).map(([days, name, address, subject, html]) => {
    const head = `From: ${name} <${address}>\r\nSubject: ${subject}\r\nDate: ${new Date(Date.now() - days * 86400e3).toUTCString().replace('GMT', '+0000')}\r\nList-Unsubscribe: <https://${address.split('@')[1]}/leave>\r\n`;
    return { address, head: `${head}\r\n`, raw: Buffer.from(`${head}Content-Type: text/html; charset=utf-8\r\n\r\n${html}\r\n`) };
  });
  const server = tls.createServer({ key: fs.readFileSync(key), cert: fs.readFileSync(cert) }, (socket) => {
    const say = (line) => socket.write(`${line}\r\n`);
    const commands = {
      CAPABILITY: () => say('* CAPABILITY IMAP4rev1'),
      LOGIN: () => {},
      LIST: () => say('* LIST () "/" "INBOX"'),
      EXAMINE: () => [`* ${mail.length} EXISTS`, '* OK [UIDVALIDITY 1] ok', `* OK [UIDNEXT ${mail.length + 1}] ok`].forEach(say),
      'UID SEARCH': (rest) => {
        const from = rest.match(/FROM "([^"]+)"/i)?.[1], after = Number(rest.match(/UID (\d+):\*/i)?.[1] ?? 0);
        say(`* SEARCH ${mail.flatMap((m, i) => ((!from || m.address === from) && i + 1 >= after ? [i + 1] : [])).join(' ')}`.trim());
      },
      'UID FETCH': (rest) => {
        const [set] = rest.split(' ');
        for (const uid of set.split(',').map(Number)) {
          const { head, raw } = mail[uid - 1];
          const whole = rest.includes('BODY.PEEK[]');
          const part = whole ? raw : Buffer.from(head);
          socket.write(`* ${uid} FETCH (UID ${uid} RFC822.SIZE ${raw.length} BODY${whole ? '[]' : '[HEADER.FIELDS (FROM SUBJECT DATE LIST-ID LIST-UNSUBSCRIBE)]'} {${part.length}}\r\n`);
          socket.write(part);
          say(')');
        }
      },
      LOGOUT: () => say('* BYE'),
    };
    let text = '';
    socket.on('error', () => {});
    socket.on('data', (data) => {
      text += data;
      for (let end; (end = text.indexOf('\r\n')) >= 0; text = text.slice(end + 2)) {
        const [, tag, verb, rest] = text.slice(0, end).match(/^(\S+) (UID \S+|\S+) ?(.*)$/);
        const act = commands[verb.toUpperCase()];
        act?.(rest);
        say(act ? `${tag} OK done` : `${tag} BAD unknown`);
      }
    });
    say('* OK ready');
  });
  server.listen(993, '127.0.0.1');
  return server;
}
