const result = document.getElementById('result');

setInterval(() => {
    const curr = Date.now(); //millisecond

    const olympicTime = new Date(2028, 6, 14).getTime();//millisecond

    let timer = olympicTime - curr; //millisecond

    const days = Math.floor((timer)/(1000*60*60 *24));
    timer %= 1000*60*60 *24;

    const hour = Math.floor((timer)/(1000*60*60));
    timer %= 1000*60*60;

    const minute = Math.floor((timer)/(1000*60));
    timer %= 1000*60;

    const seconds = Math.floor((timer)/(1000));
    timer %= 1000;

    result.textContent = `${days}: Days ${hour} : Hour ${minute} : Minute  ${seconds}: Second`;
}, 1000);

