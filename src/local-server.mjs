// Local draft only. Serve the public directory and keep applications out of it.
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, rename, rm, writeFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import sirv from 'sirv';
import { validate, limit } from './application.mjs';

const port = Number(process.env.PORT || 3000);
const publicFiles = sirv('site', { dev: true });
const storage = '.local-applications';
const maxBody = limit + 64 * 1024;

async function save(details, file, bytes) {
  // A repeat after a network interruption returns the same receipt.
  const id = createHash('sha256').update(JSON.stringify(details)).update(bytes).digest('hex');
  const destination = join(storage, id);
  await mkdir(storage, { recursive: true, mode: 0o700 });
  const temp = await mkdtemp(join(storage, 'pending-'));
  try {
    const extension = file.name.split('.').pop().toLowerCase();
    await writeFile(join(temp, 'resume.' + extension), bytes);
    const record = { ...details, received: new Date().toISOString(), filename: file.name };
    await writeFile(join(temp, 'application.json'), JSON.stringify(record, null, 2));
    try { await rename(temp, destination); }
    catch (error) {
      // An identical submission already exists. Never overwrite a saved application.
      await access(join(destination, 'application.json')).catch(() => { throw error; });
    }
    return id;
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}

createServer(async (req, res) => {
  const reply = (code, body) => {
    res.writeHead(code, { 'content-type':'application/json', 'cache-control':'no-store' });
    res.end(JSON.stringify(body));
  };
  const host = req.headers.host;
  if (!['127.0.0.1:' + port, 'localhost:' + port].includes(host)) return reply(403, {});
  if (req.method === 'GET' || req.method === 'HEAD') {
    const [path] = req.url.split('?');
    if (/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/i.test(path)) {
      res.writeHead(308, { location: req.url.replace(path, path + '/') });
      return res.end();
    }
    return publicFiles(req, res);
  }
  if (req.method !== 'POST' || req.url !== '/api/applications') return reply(404, {});
  if (req.headers.origin !== 'http://' + host) return reply(403, {});
  const type = req.headers['content-type'] || '';
  if (!type.startsWith('multipart/form-data;')) return reply(415, {});
  const tooLarge = () => reply(413, { errors:{ resume:'Choose a file up to 5 MB.' } });
  if (Number(req.headers['content-length']) > maxBody) return tooLarge();
  let data;
  try {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > maxBody) return tooLarge();
      chunks.push(chunk);
    }
    data = await new Response(Buffer.concat(chunks), { headers:{ 'content-type':type } }).formData();
  } catch { return reply(400, {}); }
  const { errors, details, file } = validate(data);
  if (Object.keys(errors).length) return reply(422, { errors });
  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    const signature = {
      pdf: Buffer.from('%PDF-'),
      doc: Buffer.from('d0cf11e0a1b11ae1','hex'),
      docx: Buffer.from('504b0304','hex')
    }[file.name.split('.').pop().toLowerCase()];
    if (!bytes.subarray(0, signature.length).equals(signature) ||
        (file.name.toLowerCase().endsWith('.docx') && !bytes.includes('word/document.xml')))
      return reply(422, { errors:{ resume:'This file does not match its format. Export a new copy and try again.' } });
    const receipt = await save(details, file, bytes);
    reply(201, { receipt });
  } catch { reply(500, {}); }
}).listen(port, '127.0.0.1', () => console.log('Local studio preview at http://127.0.0.1:' + port + '/careers/'));
