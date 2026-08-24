// ===== Custom Select Logic (Generalized) =====
document.addEventListener('DOMContentLoaded', () => {
    const customSelects = document.querySelectorAll('.custom-select-wrapper');
    
    customSelects.forEach(wrapper => {
        const trigger = wrapper.querySelector('.custom-select-trigger');
        const options = wrapper.querySelectorAll('.custom-option');
        const input = wrapper.querySelector('input[type="hidden"]');
        const span = trigger.querySelector('span');

        if(trigger) {
            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                customSelects.forEach(other => {
                    if (other !== wrapper) other.classList.remove('open');
                });
                wrapper.classList.toggle('open');
                
                // Prevent body scroll if opening
                if (wrapper.classList.contains('open')) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = '';
                }
            });
        }

        options.forEach(option => {
            option.addEventListener('click', function() {
                options.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                span.textContent = this.textContent;
                input.value = this.dataset.value;
                wrapper.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    });

    document.addEventListener('click', () => {
        customSelects.forEach(w => w.classList.remove('open'));
        document.body.style.overflow = '';
    });

    // ===== Phone Number Mask (Azerbaijan) =====
    const phoneInput = document.getElementById('tel');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (!value.startsWith('994')) value = '994' + value;
            let x = value.match(/(\d{0,3})(\d{0,2})(\d{0,3})(\d{0,2})(\d{0,2})/);
            if (!x[2]) {
                e.target.value = '+994 ';
            } else {
                e.target.value = '+994 (' + x[2] + (x[3] ? ') ' + x[3] : '') + (x[4] ? '-' + x[4] : '') + (x[5] ? '-' + x[5] : '');
            }
        });
        phoneInput.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && phoneInput.value.length <= 5) e.preventDefault();
        });
        phoneInput.addEventListener('focus', () => {
            if (phoneInput.value === '') phoneInput.value = '+994 ';
        });
    }

    // ===== Order Form to WhatsApp (Automated Backend) =====
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const submitBtn = this.querySelector('.order-submit-btn');
            const btnText = submitBtn.querySelector('span');
            const originalText = btnText.textContent;
            submitBtn.disabled = true;
            btnText.textContent = 'Gönderilir...';
            const formData = new FormData(this);
            formData.append('service_text', document.querySelector('#serviceSelect .custom-select-trigger span').textContent);
            formData.append('district_text', document.querySelector('#districtSelect .custom-select-trigger span').textContent);

            fetch('process_order.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    orderForm.innerHTML = `
                        <div style="text-align: center; padding: 40px 0;">
                            <div style="font-size: 50px; color: #25D366; margin-bottom: 20px;">
                                <i class="fas fa-check-circle"></i>
                            </div>
                            <h2 style="margin-bottom: 15px;">Təşəkkür Edirik!</h2>
                            <p style="color: var(--text-secondary); line-height: 1.6;">
                                Sifarişiniz mütəxəssislərimizə çatdı. <br>
                                Sizinlə 30 dəqiqə ərzində əlaqə saxlayacağıq.
                            </p>
                            <a href="../index.php" class="btn btn-primary" style="margin-top: 30px; display: inline-flex;">Ana Səhifəyə Dön</a>
                        </div>`;
                } else {
                    alert(data.message);
                    submitBtn.disabled = false;
                    btnText.textContent = originalText;
                }
            })
            .catch(error => {
                alert('Sistemdə xəta baş verdi.');
                submitBtn.disabled = false;
                btnText.textContent = originalText;
            });
        });
    }
});
