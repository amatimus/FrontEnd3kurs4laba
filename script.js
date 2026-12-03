const SCHEME_A = { bg: 'blue',  color: 'white' };
const SCHEME_B = { bg: '#22ee33', color: 'black' };

const sixth = document.getElementById('hobby-title');
const next = document.querySelector('#hobby-title + ul');

let sixthState = false;
let nextState = false;

function apply(el, scheme) {
    el.style.backgroundColor = scheme.bg;
    el.style.color = scheme.color;
}

sixth.addEventListener('click', function () {
    sixthState = !sixthState;
    apply(sixth, sixthState ? SCHEME_A : SCHEME_B);
});

next.addEventListener('click', function () {
    nextState = !nextState;
    apply(next, nextState ? SCHEME_B : SCHEME_A);
});

const gallery = document.getElementById('gallery');
const STEP = 50;
const MIN_WIDTH = 50;

function current() {
    const imgs = gallery.getElementsByTagName('img');
    return imgs.length ? imgs[imgs.length - 1] : null;
}

document.getElementById('btn-add').onclick = function () {
    const src = gallery.dataset.src;
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Київ';
    img.width = 450;
    gallery.appendChild(img);
};

document.getElementById('btn-grow').onclick = function () {
    const img = current();
    if (img) img.width = img.width + STEP;
};

document.getElementById('btn-shrink').onclick = function () {
    const img = current();
    if (img && img.width - STEP >= MIN_WIDTH) img.width = img.width - STEP;
};

document.getElementById('btn-remove').onclick = function () {
    const img = current();
    if (img) {
        const holder = img.parentElement.tagName === 'A' ? img.parentElement : img;
        holder.remove();
    }
};

gallery.dataset.src = document.getElementById('city-img').src;
