import { createApp } from './kestvik-server.mjs';

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 3000);
const server = await createApp({secureCookies:process.env.HTTPS === '1'});
server.listen(port, host, () => console.log('Kestvik: http://'+host+':'+port));
