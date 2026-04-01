// ===== MOBILE MENU =====
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// Close menu on outside click
document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobileMenu');
  const burger = document.querySelector('.burger');
  if (menu && !menu.contains(e.target) && !burger.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// ===== FAQ ACCORDION =====
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const allBtns = document.querySelectorAll('.faq-q');
  const allAnswers = document.querySelectorAll('.faq-a');

  allBtns.forEach(b => { if (b !== btn) b.classList.remove('open'); });
  allAnswers.forEach(a => { if (a !== answer) a.classList.remove('open'); });

  btn.classList.toggle('open');
  answer.classList.toggle('open');
}

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    if (window.scrollY > 20) {
      navbar.style.background = 'rgba(15,14,13,0.97)';
    } else {
      navbar.style.background = 'rgba(15,14,13,0.85)';
    }
  }
});

// ===== BOOKING STEPS =====
let selectedTimeValue = '';
let selectedPaymentMethod = '';

function nextStep(step) {
  const currentStep = document.querySelector('.form-step.active');
  const currentNum = parseInt(currentStep.id.replace('step', ''));

  // Validation
  if (currentNum === 1) {
    const lastName = document.getElementById('lastName').value.trim();
    const firstName = document.getElementById('firstName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    if (!lastName || !firstName || !phone || !email) {
      showError('Будь ласка, заповніть всі обов\'язкові поля (*)', currentStep);
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      showError('Введіть коректний email', currentStep);
      return;
    }
  }

  if (currentNum === 2) {
    const service = document.getElementById('service').value;
    const bookDate = document.getElementById('bookDate').value;
    if (!service || !bookDate || !selectedTimeValue) {
      showError('Оберіть послугу, дату та час', currentStep);
      return;
    }
    // Build summary
    buildSummary();
  }

  currentStep.classList.remove('active');
  document.getElementById('step' + step).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prevStep(step) {
  const currentStep = document.querySelector('.form-step.active');
  currentStep.classList.remove('active');
  document.getElementById('step' + step).classList.add('active');
}

function selectTime(btn, time) {
  document.querySelectorAll('.time-slot').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  selectedTimeValue = time;
  document.getElementById('selectedTime').value = time;
}

function selectPayment(el, method) {
  document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
  selectedPaymentMethod = method;
}

function buildSummary() {
  const serviceSelect = document.getElementById('service');
  const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
  const date = document.getElementById('bookDate').value;
  const duration = document.getElementById('duration').value;
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;

  const dateFormatted = date ? new Date(date).toLocaleDateString('uk-UA', {
    day: 'numeric', month: 'long', year: 'numeric'
  }) : '—';

  const summaryEl = document.getElementById('bookingSummary');
  summaryEl.innerHTML = `
    <h4>Деталі бронювання</h4>
    <div class="summary-row"><span>Клієнт</span><strong>${lastName} ${firstName}</strong></div>
    <div class="summary-row"><span>Послуга</span><strong>${serviceText}</strong></div>
    <div class="summary-row"><span>Дата</span><strong>${dateFormatted}</strong></div>
    <div class="summary-row"><span>Час</span><strong>${selectedTimeValue || '—'}</strong></div>
    <div class="summary-row"><span>Тривалість</span><strong>${duration} год</strong></div>
    <div class="summary-row"><span>Передоплата</span><strong style="color:var(--gold)">200 грн</strong></div>
  `;
}

function submitBooking() {
  const agreeTerms = document.getElementById('agreeTerms').checked;
  const step3 = document.getElementById('step3');

  if (!agreeTerms) {
    showError('Будь ласка, погодьтесь з умовами бронювання', step3);
    return;
  }

  if (!selectedPaymentMethod) {
    showError('Оберіть спосіб передоплати', step3);
    return;
  }

  // Hide form, show success
  document.getElementById('bookingForm').style.display = 'none';
  document.getElementById('successMessage').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showError(message, container) {
  // Remove old errors
  const old = container.querySelector('.form-error');
  if (old) old.remove();

  const errEl = document.createElement('div');
  errEl.className = 'form-error';
  errEl.style.cssText = 'background:rgba(200,80,80,0.12);border:1px solid rgba(200,80,80,0.3);color:#e87a7a;padding:0.75rem 1rem;border-radius:8px;font-size:0.85rem;margin-bottom:1rem;';
  errEl.textContent = message;
  container.insertBefore(errEl, container.firstChild);

  setTimeout(() => errEl.remove(), 4000);
}

// Set min date for booking to today
document.addEventListener('DOMContentLoaded', () => {
  const dateInput = document.getElementById('bookDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  // Intersection Observer for fade-in animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.story-block, .value-card, .service-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
