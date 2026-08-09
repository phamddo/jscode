const fs = require('fs');
const input = fs.readFileSync('input.txt', 'utf-8').trim().split(/\s+/);
if (input.length === 0 || input[0] === '') return;
    let ptr = 0;
    let t = Number(input[ptr++]);
    while(t-- >0){
        let n = String(input[ptr++]);
        let k = String(input[ptr++]);
        console.log(checkc(n,k));    
    }
function checkc(S , N){
    let count = 0;
    let pos = 0;
    while((pos = S.indexOf(N,pos)) !== -1){
        count++;
        pos += N.length;
    }
    return count;
}
