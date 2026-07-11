(function(){
  var WHATSAPP_NUMBER = '51904767959';

  function openWhatsApp(text){
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank');
  }

  document.querySelectorAll('[data-wa-default]').forEach(function(btn){
    btn.addEventListener('click', function(){
      openWhatsApp('Hola Hermanos del Norte, quisiera reservar un traslado.');
    });
  });

  var form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var partida = document.getElementById('fld-partida').value.trim() || '—';
      var destino = document.getElementById('fld-destino').value.trim() || '—';
      var fecha = document.getElementById('fld-fecha').value.trim() || '—';
      openWhatsApp(
        'Hola Hermanos del Norte, cotizo un traslado:\n' +
        'Partida: ' + partida + '\n' +
        'Destino: ' + destino + '\n' +
        'Fecha: ' + fecha
      );
    });
  }

  var yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = '© ' + new Date().getFullYear() + ' Hermanos del Norte. Todos los derechos reservados.';
  }

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initDateTimePicker();
  initDirectionAwareCards();
  initHeroParallax();
  initRevealOnScroll();

  function initHeroParallax(){
    if (reducedMotion) return;
    var wrap = document.querySelector('.hero-bg-wrap');
    var shell = document.querySelector('.hero-shell');
    if (!wrap || !shell) return;

    var ticking = false;

    function update(){
      ticking = false;
      var sy = window.scrollY || window.pageYOffset || 0;
      if (sy > shell.offsetHeight) return;
      var y = Math.min(sy * 0.12, 100);
      wrap.style.transform = 'translateY(' + y + 'px)';
    }

    window.addEventListener('scroll', function(){
      if (!ticking){
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
  }

  function initRevealOnScroll(){
    if (reducedMotion || !('IntersectionObserver' in window)) return;

    var els = document.querySelectorAll(
      '.sec-title, .sec-text, .dest-card, .flota-img, .kicker, .flota-title, .tags, .tariff-row, .footer-word, .footer-grid > div'
    );

    var parents = [];
    var counts = [];
    els.forEach(function(el){
      el.classList.add('reveal');
      var p = el.parentElement;
      var i = parents.indexOf(p);
      if (i === -1){
        parents.push(p);
        counts.push(0);
        i = parents.length - 1;
      }
      el.style.transitionDelay = (counts[i] * 90) + 'ms';
      counts[i]++;
    });

    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    els.forEach(function(el){ io.observe(el); });
  }

  function initDirectionAwareCards(){
    var DIRS = ['top', 'right', 'bottom', 'left'];

    function getDirection(e, el){
      var rect = el.getBoundingClientRect();
      var w = rect.width, h = rect.height;
      var x = e.clientX - rect.left - (w / 2) * (w > h ? h / w : 1);
      var y = e.clientY - rect.top - (h / 2) * (h > w ? w / h : 1);
      return Math.round(Math.atan2(y, x) / 1.57079633 + 5) % 4;
    }

    document.querySelectorAll('.dest-card').forEach(function(card){
      card.addEventListener('mouseenter', function(e){
        var dir = DIRS[getDirection(e, card)];
        card.classList.remove('dir-top', 'dir-right', 'dir-bottom', 'dir-left');
        card.classList.add('dir-' + dir);
      });
    });
  }

  function initDateTimePicker(){
    var field = document.getElementById('dt-field');
    if (!field) return;

    var toggle = document.getElementById('dt-toggle');
    var label = document.getElementById('dt-label');
    var hidden = document.getElementById('fld-fecha');
    var pop = document.getElementById('dt-pop');
    var calTitle = document.getElementById('dt-cal-title');
    var daysEl = document.getElementById('dt-days');
    var prevBtn = document.getElementById('dt-prev');
    var nextBtn = document.getElementById('dt-next');
    var hourSel = document.getElementById('dt-hour');
    var minuteSel = document.getElementById('dt-minute');
    var clearBtn = document.getElementById('dt-clear');
    var todayBtn = document.getElementById('dt-today');
    var doneBtn = document.getElementById('dt-done');

    var MONTHS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    var today = new Date();
    today.setHours(0, 0, 0, 0);

    var viewMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    var selectedDate = null;
    var selectedHour = '';
    var selectedMinute = '';

    function pad(n){ return n < 10 ? '0' + n : '' + n; }

    function buildTimeOptions(){
      var hourHtml = '<option value="">--</option>';
      for (var h = 0; h < 24; h++) hourHtml += '<option value="' + h + '">' + pad(h) + '</option>';
      hourSel.innerHTML = hourHtml;

      var minuteHtml = '<option value="">--</option>';
      [0, 15, 30, 45].forEach(function(m){
        minuteHtml += '<option value="' + m + '">' + pad(m) + '</option>';
      });
      minuteSel.innerHTML = minuteHtml;
    }

    function sameDay(a, b){
      return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    }

    function renderCalendar(){
      calTitle.textContent = MONTHS[viewMonth.getMonth()] + ' de ' + viewMonth.getFullYear();

      var firstWeekday = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1).getDay();
      var daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate();
      var daysInPrevMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 0).getDate();

      var html = '';
      var totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
      var cellDate;

      for (var i = 0; i < totalCells; i++){
        var dayNum = i - firstWeekday + 1;
        var isMuted = false;

        if (dayNum < 1){
          cellDate = new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, daysInPrevMonth + dayNum);
          isMuted = true;
        } else if (dayNum > daysInMonth){
          cellDate = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, dayNum - daysInMonth);
          isMuted = true;
        } else {
          cellDate = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), dayNum);
        }

        var isPast = cellDate < today;
        var classes = ['dt-day'];
        if (isMuted) classes.push('is-muted');
        if (sameDay(cellDate, today)) classes.push('is-today');
        if (sameDay(cellDate, selectedDate)) classes.push('is-selected');

        html += '<button type="button" class="' + classes.join(' ') + '" data-date="' + cellDate.toISOString() + '"' + (isPast ? ' disabled' : '') + '>' + cellDate.getDate() + '</button>';
      }

      daysEl.innerHTML = html;

      daysEl.querySelectorAll('.dt-day:not(:disabled)').forEach(function(btn){
        btn.addEventListener('click', function(){
          selectedDate = new Date(btn.getAttribute('data-date'));
          renderCalendar();
          updateLabel();
        });
      });
    }

    function updateLabel(){
      if (!selectedDate){
        label.textContent = 'Fecha y hora';
        label.classList.add('dt-placeholder');
        hidden.value = '';
        return;
      }
      var text = selectedDate.getDate() + ' ' + MONTHS[selectedDate.getMonth()].slice(0, 3) + ' ' + selectedDate.getFullYear();
      if (selectedHour !== '' && selectedMinute !== ''){
        text += ' · ' + pad(Number(selectedHour)) + ':' + pad(Number(selectedMinute));
      }
      label.textContent = text;
      label.classList.remove('dt-placeholder');
      hidden.value = text;
    }

    function openPop(){
      pop.hidden = false;
      toggle.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    }

    function closePop(){
      pop.hidden = true;
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    buildTimeOptions();
    renderCalendar();

    toggle.addEventListener('click', function(e){
      e.stopPropagation();
      if (pop.hidden) openPop(); else closePop();
    });

    document.addEventListener('click', function(e){
      if (!pop.hidden && !field.contains(e.target)) closePop();
    });

    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && !pop.hidden) closePop();
    });

    prevBtn.addEventListener('click', function(){
      viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1);
      renderCalendar();
    });

    nextBtn.addEventListener('click', function(){
      viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1);
      renderCalendar();
    });

    hourSel.addEventListener('change', function(){
      selectedHour = hourSel.value;
      updateLabel();
    });

    minuteSel.addEventListener('change', function(){
      selectedMinute = minuteSel.value;
      updateLabel();
    });

    todayBtn.addEventListener('click', function(){
      selectedDate = new Date(today);
      viewMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      renderCalendar();
      updateLabel();
    });

    clearBtn.addEventListener('click', function(){
      selectedDate = null;
      selectedHour = '';
      selectedMinute = '';
      hourSel.value = '';
      minuteSel.value = '';
      renderCalendar();
      updateLabel();
    });

    doneBtn.addEventListener('click', function(){
      closePop();
    });
  }
})();
