function simuliereVerzögerung(ms) {
    console.log("Hallo");
    return new Promise((resolve, reject) => {
        if (ms) {
            reject ("ms must not be empty")
        }
        if (ms < 0) {
            reject ("ms must be positive")
        }
        setTimeout(resolve.ms) ;
    })
}

async function simuliereVerzögerung(ms){
    simuliereVerzögerung(ms);
    console.log(a+b)
}

addiereNachVerzögerung(2,3,-2000)