function read(e){
    e.preventDefault();

    const load = document.getElementById('cont');
    load.style.display = 'grid';
    const loadt = document.getElementById('load-h');
    loadt.innerHTML = 'processing...';
    setTimeout(() => {
        loadt.innerHTML = 'Running calculations through time and space itself...';
    }, 1500);
    setTimeout(() => {
        loadt.innerHTML = 'Using an advanced integrated AI system...';
    }, 3500);
    setTimeout(() => {
        loadt.innerHTML = 'Ordering mcdonalds...';
    }, 5000);
    setTimeout(() => {
        loadt.innerHTML = 'Trackng your address based off your finger movements on the keyboard...';
    }, 6500);
    setTimeout(() => {
        loadt.innerHTML = 'Crossing the horizon...';
    }, 8000);
    setTimeout(() => {
        loadt.innerHTML = 'Concluding...';
    }, 9500);
    setTimeout(() => {
        loadt.innerHTML = 'You thought of...';
    }, 11000);
    setTimeout(() => {
        const inpt = document.getElementById('v');
        const num = Number(inpt.value);
        loadt.innerHTML = num + "!";
        const loader = document.getElementsByClassName('loader')[0];
        loader.style.display = 'none';
    }, 12500);
}