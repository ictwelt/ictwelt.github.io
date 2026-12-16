(function () {
  var canon = document.querySelector('link[rel="canonical"]');
  var url = canon ? canon.href : location.href.split('#')[0];
  var nat = document.querySelector('.share-btn.native');
  if (nat && navigator.share) {
    nat.hidden = false;
    nat.addEventListener('click', function () {
      navigator.share({ title: document.title, url: url }).catch(function () {});
    });
  }
  var cp = document.querySelector('.share-btn.copy');
  if (cp && navigator.clipboard) {
    cp.hidden = false;
    var label = cp.querySelector('span'), text = label.textContent;
    cp.addEventListener('click', function () {
      navigator.clipboard.writeText(url).then(function () {
        cp.classList.add('copied'); label.textContent = cp.getAttribute('data-done');
        setTimeout(function () { cp.classList.remove('copied'); label.textContent = text; }, 2000);
      });
    });
  }
})();
