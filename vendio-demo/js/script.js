document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

function handleDemoSubmit(e) {
  e.preventDefault();
  var form = e.target;
  var submitBtn = form.querySelector('button[type="submit"]');
  var originalLabel = submitBtn.textContent;
  submitBtn.textContent = 'Thanks — we\'ll be in touch';
  submitBtn.disabled = true;
  setTimeout(function () {
    submitBtn.textContent = originalLabel;
    submitBtn.disabled = false;
    form.reset();
  }, 3000);
}

['demo-form', 'demo-form-final'].forEach(function (id) {
  var form = document.getElementById(id);
  if (form) form.addEventListener('submit', handleDemoSubmit);
});
