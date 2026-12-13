process.umask(18);
f=require('fs');e=process.env;i=e.MAKEFUN_INPUT_DIR||'/input';n=f.readdirSync(i)[0];f.writeFileSync((e.MAKEFUN_OUTPUT_DIR||'/output')+'/'+n.slice(0,-2)+'out',(f.readFileSync(i+'/'+n)+'').replace(/.*\n/,'').replace(/(\w)\1*/g,m=>m.length+m[0]))
