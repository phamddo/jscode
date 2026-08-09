const fs = require('fs');
const { isMap } = require('util/types');
const input = fs.readFileSync('input.txt', 'utf-8').trim().split(/\s+/);
if (input.length === 0 || input[0] === '') return;
    let ptr = 0;
    let n = Number(input[ptr++]);
    let a = [];
    const map = new Map();
    for(let i = 0;i < n;i++){
        a[i] = Number(input[ptr++]);
    }
    for(let i = 0;i < n;i++){
        if(map.has(a[i])){
            let count = map.get(a[i]);
            map.set(a[i],count + 1);
        }else{
            map.set(a[i],1)
        }
    }
    for(let [key,value] of map){
        console.log(key + " : " + value);
    }