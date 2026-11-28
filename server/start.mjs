import {createApp} from './app.mjs';
const app=createApp(),port=Number(process.env.PORT||4173),host=process.env.HOST||'127.0.0.1';
app.server.listen(port,host,()=>console.log('NihonPath backend listening on '+host+':'+port));
for(const signal of ['SIGTERM','SIGINT'])process.on(signal,()=>app.server.close(()=>{app.close();process.exit(0)}));
