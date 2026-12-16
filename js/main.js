document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const config = window.PEOPLY_SITE_CONFIG || {};

  // Wire Login links and WhatsApp direct links from config
  document.querySelectorAll('.js-app-login').forEach((link) => {
    if (config.appLoginUrl) {
      link.href = config.appLoginUrl;
    }
  });

  const buildWhatsAppUrl = (customText) => {
    const num = (config.whatsappNumber || '').replace(/\D/g, '');
    const msg = encodeURIComponent(customText || config.whatsappMessage || 'Hi! I want a demo of ZYRA HRMS.');
    return `https://wa.me/${num}?text=${msg}`;
  };

  document.querySelectorAll('.js-whatsapp-direct').forEach((link) => {
    link.href = buildWhatsAppUrl();
  });

  // Footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Scroll Progress Bar & Navbar scroll state
  const progressBar = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollTop > 20);
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Interactive 3D Tilt on Hero Dashboard Mockup
  const heroVisual = document.querySelector('.hero-visual');
  const heroCard = document.getElementById('heroCard');
  if (heroVisual && heroCard && window.matchMedia('(pointer: fine)').matches) {
    heroVisual.addEventListener('mousemove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroCard.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    });
    heroVisual.addEventListener('mouseleave', () => {
      heroCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // Animated Number Counters
  const counters = document.querySelectorAll('.js-counter');
  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  } else {
    counters.forEach((c) => {
      c.textContent = `${c.dataset.target || 0}${c.dataset.suffix || ''}`;
    });
  }

  // Mobile navigation toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((item) => {
      item.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Portal Tabs with smooth transition
  const portalData = {
    admin: {
      badge: 'HR & Admin Control Center',
      title: 'Run Your Entire HR & Payroll Operations Effortlessly',
      desc: 'Manage the full employee lifecycle from hiring to payslips, enforce company policies, and export audit-ready reports in seconds.',
      features: [
        'Complete employee directory, departments, designations & bank details',
        'Configurable salary structures with PF, ESI, PT & TDS calculations',
        'Shift schedules, holiday calendars & attendance regularization',
        'Company announcements, document expiry alerts & PDF/Excel exports'
      ],
      previewHeading: 'Admin / HR Quick Actions',
      previewRole: 'Role: HR_ADMIN',
      cards: [
        { icon: 'wallet', title: 'Process Monthly Payroll', sub: 'Auto-calculate deductions & generate PDF payslips' },
        { icon: 'briefcase', title: 'Recruitment Pipeline', sub: 'Track applicants & convert hires with 1 click' },
        { icon: 'bar-chart-3', title: 'Analytics & Exports', sub: 'Attendance, payroll & attrition reports in PDF/Excel' }
      ]
    },
    manager: {
      badge: 'Team Lead & Manager Hub',
      title: 'Approve Leaves, Track Attendance & Coach Your Team',
      desc: 'Give managers real-time visibility into team availability, pending approvals, and KPI reviews without endless back-and-forth.',
      features: [
        'Real-time team attendance & check-in status overview',
        '1-click Level 1 leave approvals with team calendar conflict check',
        'Goal setting, KPI tracking & structured performance feedback',
        'Instant notifications for pending team requests'
      ],
      previewHeading: 'Manager Daily Digest',
      previewRole: 'Role: MANAGER',
      cards: [
        { icon: 'calendar-check', title: '3 Pending Leave Requests', sub: 'Review overlap on team calendar & approve' },
        { icon: 'users', title: 'Team Attendance: 18/19 In', sub: '1 member on approved sick leave today' },
        { icon: 'target', title: 'Q4 Performance Reviews', sub: 'Submit KPI ratings & manager feedback' }
      ]
    },
    employee: {
      badge: 'Employee Self-Service Portal',
      title: 'Empower Employees With Instant Self-Service',
      desc: 'Employees can check in, apply for leave, download PDF payslips, and access company documents anytime without pinging HR.',
      features: [
        'Daily check-in/out, break tracking & attendance history',
        'Apply for leave & view live leave balance in seconds',
        'Download monthly PDF payslips & update profile details',
        'View company announcements & personal document vault'
      ],
      previewHeading: 'Employee Self-Service',
      previewRole: 'Role: EMPLOYEE',
      cards: [
        { icon: 'file-text', title: 'Download Latest Payslip', sub: 'PDF ready with full earnings & deduction breakdown' },
        { icon: 'calendar-plus', title: 'Apply for Leave', sub: '12 Casual & 8 Earned leaves available' },
        { icon: 'megaphone', title: 'Company Announcements', sub: 'Stay updated with holidays & HR notices' }
      ]
    }
  };

  const portalTabs = document.querySelectorAll('.portal-tab');
  const portalPanel = document.getElementById('portalPanel');
  const portalBadge = document.getElementById('portalBadge');
  const portalTitle = document.getElementById('portalTitle');
  const portalDesc = document.getElementById('portalDesc');
  const portalFeatures = document.getElementById('portalFeatures');
  const previewHeading = document.getElementById('previewHeading');
  const previewPill = document.querySelector('.preview-pill');
  const previewCards = document.getElementById('previewCards');

  portalTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.portal;
      const data = portalData[key];
      if (!data) return;

      portalTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      if (portalPanel) portalPanel.classList.add('switching');

      setTimeout(() => {
        portalBadge.textContent = data.badge;
        portalTitle.textContent = data.title;
        portalDesc.textContent = data.desc;
        previewHeading.textContent = data.previewHeading;
        if (previewPill) previewPill.textContent = data.previewRole;

        portalFeatures.innerHTML = data.features
          .map((feat) => `<li><i data-lucide="check"></i><span>${feat}</span></li>`)
          .join('');

        previewCards.innerHTML = data.cards
          .map(
            (card) => `
            <div class="p-card">
              <i data-lucide="${card.icon}"></i>
              <div>
                <strong>${card.title}</strong>
                <span>${card.sub}</span>
              </div>
            </div>`
          )
          .join('');

        if (window.lucide) {
          window.lucide.createIcons();
        }
        if (portalPanel) portalPanel.classList.remove('switching');
      }, 150);
    });
  });

  // Monthly / Annual Pricing Toggle
  const billingBtns = document.querySelectorAll('.billing-btn');
  const priceEls = document.querySelectorAll('.js-price');

  billingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cycle = btn.dataset.billing;
      billingBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      priceEls.forEach((el) => {
        el.style.transform = 'scale(0.92)';
        setTimeout(() => {
          el.textContent = cycle === 'annual' ? el.dataset.annual : el.dataset.monthly;
          el.style.transform = 'scale(1)';
        }, 100);
      });
    });
  });

  // Pre-select plan when clicking a pricing CTA
  const planSelect = document.getElementById('interestedPlan');
  document.querySelectorAll('.js-select-plan').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (planSelect && btn.dataset.plan) {
        planSelect.value = btn.dataset.plan;
      }
    });
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Demo Request Form
  const demoForm = document.getElementById('demoForm');
  const formFeedback = document.getElementById('formFeedback');

  if (demoForm && formFeedback) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullName').value.trim();
      const company = document.getElementById('companyName').value.trim();
      const email = document.getElementById('workEmail').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const teamSize = document.getElementById('teamSize').value;
      const plan = document.getElementById('interestedPlan').value;

      if (!name || !company || !email || !phone) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Please fill in all required fields (Name, Company, Email, and Phone).';
        return;
      }

      const waMsg = `Hi! I'd like a ZYRA demo.\nName: ${name}\nCompany: ${company}\nEmail: ${email}\nPhone: ${phone}\nTeam Size: ${teamSize}\nPlan: ${plan}`;
      const waUrl = buildWhatsAppUrl(waMsg);

      formFeedback.className = 'form-feedback success';
      formFeedback.innerHTML = `Thanks <strong>${name}</strong>! Your demo request for <strong>${company}</strong> is noted. <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;">Click here to send directly on WhatsApp →</a>`;
      demoForm.reset();
    });
  }
});
