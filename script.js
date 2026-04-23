// ── Element Selection ──
const tabs        = document.querySelectorAll('.tab');
const panels      = document.querySelectorAll('.panel');

const colorBtns   = document.querySelectorAll('.color-btn');
const colorPicker = document.querySelector('#colorPicker');
const resetBtn    = document.querySelector('#resetBtn');
const hexDisplay  = document.querySelector('#colorHex');

const imgBtns     = document.querySelectorAll('.img-btn');
const imgUrlInput = document.querySelector('#imgUrl');
const applyUrlBtn = document.querySelector('#applyUrl');
const resetImgBtn = document.querySelector('#resetImgBtn');

// ── Tab Switching ──
tabs.forEach(function(tab) {
  tab.addEventListener('click', function() {
    tabs.forEach(function(t) { t.classList.remove('active'); });
    tab.classList.add('active');

    var target = tab.dataset.tab;
    panels.forEach(function(panel) {
      panel.classList.toggle('hidden', panel.id !== 'panel-' + target);
    });
  });
});

// ── Color: set background color ──
function setColor(color) {
  document.body.style.backgroundImage = 'none';
  document.body.style.backgroundColor = color;
  hexDisplay.textContent = color.toUpperCase();
  colorPicker.value = color;
  imgBtns.forEach(function(b) { b.classList.remove('active'); });
}

colorBtns.forEach(function(btn) {
  btn.addEventListener('click', function() { setColor(btn.dataset.color); });
});

colorPicker.addEventListener('input', function() { setColor(colorPicker.value); });

resetBtn.addEventListener('click', function() { setColor('#ffffff'); });

// ── Image: set background image ──
function setImage(url) {
  document.body.style.backgroundColor = '#000';
  document.body.style.backgroundImage = 'url("' + url + '")';
}

imgBtns.forEach(function(btn) {
  btn.addEventListener('click', function() {
    imgBtns.forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    setImage(btn.dataset.img);
  });
});

applyUrlBtn.addEventListener('click', function() {
  var url = imgUrlInput.value.trim();
  if (url) {
    imgBtns.forEach(function(b) { b.classList.remove('active'); });
    setImage(url);
  }
});

// Apply on Enter key too
imgUrlInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') applyUrlBtn.click();
});

// ── Reset Image ──
resetImgBtn.addEventListener('click', function() {
  document.body.style.backgroundImage = 'none';
  document.body.style.backgroundColor = '#ffffff';
  imgBtns.forEach(function(b) { b.classList.remove('active'); });
  imgUrlInput.value = '';
});