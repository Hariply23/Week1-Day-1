
let number=16

function token(number) {
    if (number===0) {
        console.log("closed");
        }
        else if (number<0) {
            console.log("Nill");
        }
       else if (number>0) {
        console.log("Open");
       }
       else if (number>15) {
        console.log("finished");
       }
       else{
        console.log("stop");
       }
    }
token(0)
token(1)
token(16)
token(-1)





