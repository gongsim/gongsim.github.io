// 공부 노트 카테고리 필터 (주소 끝에 #임베디드 처럼 붙이면 바로 그 분류로 열립니다)
(function () {
  var buttons = document.querySelectorAll('.filters button');
  var notes = document.querySelectorAll('.note');
  var empty = document.querySelector('.notes .empty');

  function apply(cat) {
    var shown = 0;
    buttons.forEach(function (b) { b.classList.toggle('on', b.dataset.cat === cat); });
    notes.forEach(function (n) {
      var ok = cat === 'all' || n.dataset.cat === cat;
      n.hidden = !ok;
      if (ok) shown++;
    });
    if (empty) empty.hidden = shown > 0;
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      apply(b.dataset.cat);
      history.replaceState(null, '', b.dataset.cat === 'all' ? location.pathname : '#' + encodeURIComponent(b.dataset.cat));
    });
  });

  var initial = decodeURIComponent(location.hash.slice(1));
  var exists = Array.prototype.some.call(buttons, function (b) { return b.dataset.cat === initial; });
  apply(exists ? initial : 'all');
})();
