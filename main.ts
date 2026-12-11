let f=require('fs'),p='/input/'+f.readdirSync('/input')
f.writeFileSync(p.replace(/in(.*)in/,'out$1out'),f.readFileSync(p,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))