import {createInterface} from 'node:readline/promises';
import {createApp} from './app.mjs';
if(!process.stdin.isTTY)throw Error('Run owner setup in an interactive terminal.');
const rl=createInterface({input:process.stdin,output:process.stdout});
const email=(await rl.question('Sathish owner email: ')).trim();rl.close();
process.stdout.write('Owner password (12–128 characters, hidden): ');
process.stdin.setRawMode(true);process.stdin.resume();let password='';
const readPassword=new Promise((resolve,reject)=>{const onData=chunk=>{for(const char of chunk.toString()){if(char==='\u0003'){cleanup();reject(Error('Cancelled'));return}if(char==='\r'||char==='\n'){cleanup();resolve(password);return}if(char==='\u007f')password=password.slice(0,-1);else if(char>=' '&&password.length<128)password+=char}};function cleanup(){process.stdin.off('data',onData);process.stdin.setRawMode(false);process.stdin.pause();process.stdout.write('\n')}process.stdin.on('data',onData)});
let app;try{const value=await readPassword;app=createApp();await app.createOwner(email,value);console.log('Owner created. Verify the owner email before using admin features.')}finally{password='';app?.close()}
