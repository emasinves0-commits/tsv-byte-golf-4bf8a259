f=require('fs'),n=''+f.readdirSync('/input'),k=r=>r.split('	')[1].replace(/\d+/g,m=>m.padStart(99,0))
f.writeFileSync('/output/'+n.slice(0,-2)+'out',(f.readFileSync('/input/'+n)+'').slice(0,-1).split(`
`).sort((a,b)=>k(a)<k(b)?-1:+(k(a)>k(b))).join(`
`)+`
`)