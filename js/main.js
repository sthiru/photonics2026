(function($) {
  
  "use strict";  

  $(window).on('load', function() {

  /*Page Loader active
    ========================================================*/
    $('#preloader').fadeOut();

    if($(window).scrollTop() > 300)
    {
      $('.scrolling-navbar').css('top',0);
    }

  // Sticky Nav
    $(window).on('scroll', function() {
      if ($(window).width() >= 992) {
        if ($(window).scrollTop() > 150) {
            $('.scrolling-navbar').addClass('top-nav-collapse');
            $('.scrolling-navbar').css('top', 150);
        } else {
            $('.scrolling-navbar').removeClass('top-nav-collapse');
            $('.scrolling-navbar').css('top', 150-$(window).scrollTop());
        }
      }
      else if($(window).width() >= 768) {
        if ($(window).scrollTop() > 180) {
          $('.scrolling-navbar').addClass('top-nav-collapse');
          $('.scrolling-navbar').css('top', 180);
        } else {
          $('.scrolling-navbar').removeClass('top-nav-collapse');
          $('.scrolling-navbar').css('top', 180-$(window).scrollTop());
        }
      }
      else if($(window).width() >= 480) {
        if ($(window).scrollTop() > 200) {
          $('.scrolling-navbar').addClass('top-nav-collapse');
          $('.scrolling-navbar').css('top', 200);
        } else {
          $('.scrolling-navbar').removeClass('top-nav-collapse');
          $('.scrolling-navbar').css('top', 200-$(window).scrollTop());
        }
      }
      else if($(window).width() <= 480) {
        if ($(window).scrollTop() > 250) {
          $('.scrolling-navbar').addClass('top-nav-collapse');
          $('.scrolling-navbar').css('top', 250);
        } else {
          $('.scrolling-navbar').removeClass('top-nav-collapse');
          $('.scrolling-navbar').css('top', 250-$(window).scrollTop());
        }
      }
    });

    /* ==========================================================================
       countdown timer
       ========================================================================== */
     jQuery('#clock').countdown('2026/12/09',function(event){
      var $this=jQuery(this).html(event.strftime(''
      +'<div class="time-entry days"><span>%-D</span> <b>:</b> Days</div> '
      +'<div class="time-entry hours"><span>%H</span> <b>:</b> Hours</div> '
      +'<div class="time-entry minutes"><span>%M</span> <b>:</b> Minutes</div> '
      +'<div class="time-entry seconds"><span>%S</span> Seconds</div> '));
    });

    jQuery('#deadlineClock').countdown('2026/09/25 23:59:59', function(event){
      if (event.elapsed) {
        jQuery('#deadline-count').hide();
        return;
      }
      var $this = jQuery(this).html(event.strftime(''
      + '<div class="time-entry days"><span>%-D</span> <b>:</b> Days</div> '
      + '<div class="time-entry hours"><span>%H</span> <b>:</b> Hours</div> '
      + '<div class="time-entry minutes"><span>%M</span> <b>:</b> Minutes</div> '
      + '<div class="time-entry seconds"><span>%S</span> Seconds</div> '));
    });

    /* ============================================================
       BEGIN: Button on/off switches feature (added 2026-09-30)
       Controls the Submissions / Register / Payment buttons via
       flags set in assets/js/submission-switch.js.

       To remove this feature entirely, also revert/delete:
       - assets/js/submission-switch.js (whole file)
       - templates/layout.html: the "<script src="/js/submission-switch.js">" line
       - templates/home.html: id="submissions-btn", id="register-btn"
       - templates/topics.html: id="submissions-btn-topics", id="register-btn-topics"
       - templates/guidelines.html: id="submit-here-btn"
       - templates/registration.html: id="payment-btn-inr", id="payment-btn-usd"
       ============================================================*/
    (function() {
      if (window.SUBMISSIONS_OPEN === false) {
        jQuery('#submissions-btn').hide();
        jQuery('#submissions-btn-topics').hide();
        jQuery('#submit-here-btn').hide();
      }
      if (window.REGISTER_OPEN === false) {
        jQuery('#register-btn').hide();
        jQuery('#register-btn-topics').hide();
      }
      if (window.PAYMENT_OPEN === false) {
        jQuery('#payment-btn-inr').hide();
        jQuery('#payment-btn-usd').hide();
      }

      // Home page only: if just one of Submissions/Register is hidden,
      // widen the remaining column to fill the row (no empty gap).
      if (window.SUBMISSIONS_OPEN === false && window.REGISTER_OPEN !== false) {
        jQuery('#register-btn').removeClass('col-lg-6 col-md-6').addClass('col-lg-12 col-md-12');
      } else if (window.REGISTER_OPEN === false && window.SUBMISSIONS_OPEN !== false) {
        jQuery('#submissions-btn').removeClass('col-lg-6 col-md-6').addClass('col-lg-12 col-md-12');
      }
    })();
    /* END: Button on/off switches feature (2026-09-30) */

    /* Auto Close Responsive Navbar on Click
    ========================================================*/
    function close_toggle() {
        if ($(window).width() <= 768) {
            $('.navbar-collapse a').on('click', function () {
                $('.navbar-collapse').collapse('hide');
            });
        }
        else {
            $('.navbar .navbar-inverse a').off('click');
        }
    }
    close_toggle();
    $(window).resize(close_toggle);

      /* WOW Scroll Spy
    ========================================================*/
     var wow = new WOW({
      //disabled for mobile
        mobile: false
    });
    wow.init();

    /* Nivo Lightbox 
    ========================================================*/
    $('.lightbox').nivoLightbox({
        effect: 'fadeScale',
        keyboardNav: true,
      });

    // one page navigation 
    // $('.navbar-nav').onePageNav({
    //         currentClass: 'active'
    // }); 

    /* Counter
    ========================================================*/
    $('.counterUp').counterUp({
     delay: 10,
     time: 1500
    });

    /* Back Top Link active
    ========================================================*/
      var offset = 200;
      var duration = 500;
      $(window).scroll(function() {
        if ($(this).scrollTop() > offset) {
          $('.back-to-top').fadeIn(400);
        } else {
          $('.back-to-top').fadeOut(400);
        }
      });

      $('.back-to-top').on('click',function(event) {
        event.preventDefault();
        $('html, body').animate({
          scrollTop: 0
        }, 600);
        return false;
      });

  });      

if (window.location.pathname.startsWith('/topics')) {
  // Get the topics ul element
  const topicsUl = document.querySelector('.topics ul');

  // Add event listener to the li elements
  topicsUl.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI' || e.target.parentNode.tagName === 'LI') {
      const li = e.target.tagName === 'LI' ? e.target : e.target.parentNode;
      li.classList.toggle('active');
      li.querySelector('.title').classList.toggle('active');
    }
  });
}

// Check if the current page is /program
if (window.location.pathname.startsWith('/program')) {
  function speaker(targetId) {
    
    const selectedContent = document.getElementById(targetId);
    if (selectedContent !== null) {
      // Hide all content
      const content = document.querySelector('.speaker-wrapper');
      content.querySelectorAll('.speaker').forEach((c) => {
        c.style.display = 'none';
      });

      // Show the selected content
      selectedContent.style.display = 'block';
    }
  }
  $('.scrolling-navbar').removeClass('top-nav-collapse');
  $('.scrolling-navbar').css('top', 0);
  speaker(window.location.hash.replace('#', ''));
  // Get the ul element
  const programUl = document.querySelector('.program ul');

  // Get the li elements
  const programLi = programUl.querySelectorAll('li');

  // Add event listener to the li elements
  programLi.forEach((li) => {
    li.addEventListener('click', (e) => {
      // Get the current target
      const currentTarget = e.currentTarget.querySelector('a');

      // Remove the active class from all li elements
      programUl.querySelectorAll('a').forEach((a) => {
        a.classList.remove('active');
      });
      programUl.querySelectorAll('li').forEach((li) => {
        li.classList.remove('active');
      });

      // Add the active class to the current target
      currentTarget.classList.add('active');
      e.currentTarget.classList.add('active');

      const targetId = currentTarget.getAttribute('href').replace('#', '');
      // Get the id of the current target
      speaker(targetId);
    });
  });
}

}(jQuery));

// Auto-hide Submission Status notification plates after 11:59 PM IST, Oct 25 2026
(function () {
  var cutoffUTC = new Date('2026-10-25T18:29:00Z'); // 11:59 PM IST, Oct 25 2026

  function hideExpiredNotices() {
    if (new Date() >= cutoffUTC) {
      var notices = document.querySelectorAll('.auto-hide-oct25');
      notices.forEach(function (el) {
        el.style.display = 'none';
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideExpiredNotices);
  } else {
    hideExpiredNotices();
  }
})();

// Hide the NEW badge on the Students/Postdocs Accommodation section
// after 11:59 PM IST, Nov 10 2026 (the section itself stays visible)
(function () {
  var cutoffUTC = new Date('2026-11-10T18:29:00Z'); // 11:59 PM IST, Nov 10 2026

  function hideExpiredBadge() {
    if (new Date() >= cutoffUTC) {
      var badges = document.querySelectorAll('.new-until-nov10');
      badges.forEach(function (el) {
        el.style.display = 'none';
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideExpiredBadge);
  } else {
    hideExpiredBadge();
  }
})();

// Hide the NEW badge on the Students/Postdocs Accommodation section
// after 11:59 PM IST, Dec 10 2026 (the section itself stays visible)
(function () {
  var cutoffUTC = new Date('2026-12-10T18:29:00Z'); // 11:59 PM IST, Dec 10 2026

  function hideExpiredBadge() {
    if (new Date() >= cutoffUTC) {
      var badges = document.querySelectorAll('.new-until-dec10');
      badges.forEach(function (el) {
        el.style.display = 'none';
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideExpiredBadge);
  } else {
    hideExpiredBadge();
  }
})();
