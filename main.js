const form = document.getElementById('order-form');
const msg = document.getElementById('form-msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    msg.textContent = 'Vui lòng nhập họ tên và số điện thoại 10 số, bắt đầu bằng 0.';
    msg.className = 'min-h-6 text-sm font-medium text-red-700';
    form.reportValidity();
    return;
  }
  msg.textContent = 'Đã gửi đơn. Chúng tôi sẽ gọi bạn trong 15 phút.';
  msg.className = 'min-h-6 text-sm font-medium text-emerald-700';
  form.reset();
});
