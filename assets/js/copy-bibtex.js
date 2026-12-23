// Copy a BibTeX entry to the clipboard when its "Copy BibTeX" button is clicked.
document.addEventListener('click', function (event) {
  var button = event.target.closest('[data-copy]');
  if (!button || !navigator.clipboard) return;
  var source = document.getElementById(button.getAttribute('data-copy'));
  if (!source) return;
  var label = button.textContent;
  navigator.clipboard.writeText(source.textContent).then(function () {
    button.textContent = 'Copied!';
  }, function () {
    button.textContent = 'Copy failed';
  }).then(function () {
    setTimeout(function () { button.textContent = label; }, 2000);
  });
});
