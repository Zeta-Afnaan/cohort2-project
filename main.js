let cont = document.querySelector('#container')

let btn = document.querySelector('.button')







btn.addEventListener('click', function() {
    let X = Math.floor(Math.random()*100)
    let Y = Math.floor(Math.random()*100)

    let rot = Math.floor(Math.random()*360)



    let c1 = Math.floor(Math.random()*255)
    let c2 = Math.floor(Math.random()*255)
    let c3 = Math.floor(Math.random()*255)
    
    let div = document.createElement('div');

    div.style.width = 40 + 'px';
    div.style.height = 40 + 'px';
    div.style.position = 'absolute';
    div.style.rotate = rot + "deg";
    div.style.left= X + "%";
    div.style.top= Y + "%";
    div.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
    div.style.transition = 'all 0.9s ease';
    
    
    cont.appendChild(div);


})