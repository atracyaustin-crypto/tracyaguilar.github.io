document.querySelectorAll('input[name="service"]').forEach(cb => {
  cb.addEventListener('change', () => {
    let selected = [];
    document.querySelectorAll('input[name="service"]:checked').forEach(chk => {
      selected.push(chk.value);
    });
    document.getElementById('messageBox').value = selected.join(", ");
  });
});