// Generate local, disposable Docker secrets; never commit the output.
const fs=require('node:fs'); const crypto=require('node:crypto');
const file='.env.docker';
if(fs.existsSync(file)){ console.log('Existing .env.docker preserved'); process.exit(0); }
const env=fs.readFileSync('.env.docker.example','utf8').replace(/^(\w+(?:PASSWORD|KEY))=$/gm,(_,k)=>k+'='+crypto.randomBytes(32).toString('hex'));
fs.writeFileSync(file,env,{flag:'wx',mode:0o600}); console.log('Created local .env.docker');
