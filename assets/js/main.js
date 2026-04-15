/**
 * 不用品回収業者比較LP - メインスクリプト
 * WordPress移行時: wp_enqueue_script() で読み込む
 */

(function () {
  'use strict';

  // ===== FAQ アコーディオン =====
  function initFAQ() {
    const questions = document.querySelectorAll('.faq-item__question');

    questions.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        const answer = btn.nextElementSibling;

        // 他を閉じる
        questions.forEach(function (other) {
          if (other !== btn) {
            other.setAttribute('aria-expanded', 'false');
            const otherAnswer = other.nextElementSibling;
            if (otherAnswer) {
              otherAnswer.classList.remove('is-open');
            }
          }
        });

        // 自分をトグル
        btn.setAttribute('aria-expanded', String(!isExpanded));
        if (answer) {
          answer.classList.toggle('is-open', !isExpanded);
        }
      });
    });
  }

  // ===== スクロール時ヘッダー影 =====
  function initStickyHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;

    var lastScroll = 0;

    window.addEventListener('scroll', function () {
      var currentScroll = window.pageYOffset;

      if (currentScroll > 80) {
        header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
      } else {
        header.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)';
      }

      lastScroll = currentScroll;
    }, { passive: true });
  }

  // ===== スクロール時のフェードインアニメーション =====
  function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) return;

    var targets = document.querySelectorAll(
      '.checkpoint-card, .testimonial-card, .howto-step, .company-card, .coverage-region'
    );

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    targets.forEach(function (el) {
      el.style.opacity = '0';
      observer.observe(el);
    });
  }

  // ===== スムーズスクロール（アンカーリンク） =====
  function initSmoothScroll() {
    var anchors = document.querySelectorAll('a[href^="#"]');

    anchors.forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var href = anchor.getAttribute('href');
        if (!href || href === '#') return;

        var target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        var headerHeight = document.getElementById('site-header')
          ? document.getElementById('site-header').offsetHeight
          : 0;
        var targetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;

        window.scrollTo({
          top: targetTop,
          behavior: 'smooth'
        });
      });
    });
  }

  // ===== 電話番号クリック追跡（GTM連携用） =====
  function initTelTracking() {
    var telLinks = document.querySelectorAll('a[href^="tel:"]');

    telLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        var number = link.getAttribute('href').replace('tel:', '');

        // GTM dataLayer push（GTM導入時に有効化）
        if (typeof window.dataLayer !== 'undefined') {
          window.dataLayer.push({
            event: 'tel_click',
            tel_number: number
          });
        }

        // Google Analytics 4（GA4導入時に有効化）
        if (typeof window.gtag !== 'undefined') {
          window.gtag('event', 'tel_click', {
            tel_number: number
          });
        }
      });
    });
  }

  // ===== 外部リンク追跡（各業者公式サイトへのCTAクリック） =====
  function initExternalLinkTracking() {
    var externalLinks = document.querySelectorAll('.company-btn[href]:not([href^="tel:"])');

    externalLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        var companyCard = link.closest('.company-card');
        var companyName = companyCard
          ? companyCard.querySelector('.company-card__name')
            ? companyCard.querySelector('.company-card__name').textContent
            : 'unknown'
          : 'unknown';

        if (typeof window.dataLayer !== 'undefined') {
          window.dataLayer.push({
            event: 'cta_click',
            company_name: companyName
          });
        }

        if (typeof window.gtag !== 'undefined') {
          window.gtag('event', 'cta_click', {
            company_name: companyName
          });
        }
      });
    });
  }

  // ===== 初期化 =====
  function init() {
    initFAQ();
    initStickyHeader();
    initScrollAnimations();
    initSmoothScroll();
    initTelTracking();
    initExternalLinkTracking();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
