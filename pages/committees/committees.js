/* committees.js
   Purpose: section cards (tabs). The intro video fills the stage until a section is chosen;
   choosing a section hides the video and shows a RANDOM committee of that section;
   choosing a small photo shows that committee. Exactly one .committee per panel has .is-selected.
   Pages: Committees only. Does nothing if its elements are missing. */
(function () {
  var page = document.querySelector('.committees');
  if (!page) return;

  var tabs = Array.prototype.slice.call(page.querySelectorAll('.ctab'));
  var panels = Array.prototype.slice.call(page.querySelectorAll('.cpanel'));
  var video = page.querySelector('.cvideo');
  if (!tabs.length || !panels.length) return;

  function committeesOf(panel) {
    return Array.prototype.slice.call(panel.querySelectorAll('.committee'));
  }

  function showCommittee(panel, selected) {
    committeesOf(panel).forEach(function (item) {
      var pick = item.querySelector('.committee__pick');
      var isSelected = item === selected;
      item.classList.toggle('is-selected', isSelected);
      if (isSelected) {
        pick.setAttribute('aria-current', 'true');
        pick.setAttribute('tabindex', '-1');
      } else {
        pick.removeAttribute('aria-current');
        pick.removeAttribute('tabindex');
      }
    });
  }

  // Random committee; when the section was already shown, different from the current one
  function showRandom(panel, avoidCurrent) {
    var list = committeesOf(panel);
    if (!list.length) return;
    var current = panel.querySelector('.committee.is-selected');
    var pool = list;
    if (avoidCurrent && list.length > 1) {
      pool = list.filter(function (item) { return item !== current; });
    }
    showCommittee(panel, pool[Math.floor(Math.random() * pool.length)]);
  }

  // Hide the video and stop it (removing the src stops playback; the address is kept in data-src)
  function hideVideo() {
    if (!video || video.hidden) return;
    video.hidden = true;
    var frame = video.querySelector('iframe');
    if (frame && frame.getAttribute('src')) {
      frame.setAttribute('data-src', frame.getAttribute('src'));
      frame.removeAttribute('src');
    }
  }

  // Show the video again, from the start
  function showVideo() {
    if (!video) return;
    var frame = video.querySelector('iframe');
    if (frame && !frame.getAttribute('src') && frame.getAttribute('data-src')) {
      frame.setAttribute('src', frame.getAttribute('data-src'));
    }
    video.hidden = false;
  }

  // Back to the start: no section selected, every panel hidden, video visible
  function resetToVideo() {
    tabs.forEach(function (item) {
      item.setAttribute('aria-selected', 'false');
      item.removeAttribute('tabindex');
    });
    panels.forEach(function (panel) { panel.hidden = true; });
    showVideo();
  }

  function selectSection(tab) {
        // Clicking the card that is already active goes back to the video
    if (tab.getAttribute('aria-selected') === 'true') {
      resetToVideo();
      return;
    }
    var target = tab.getAttribute('aria-controls');
    hideVideo();
    tabs.forEach(function (item) {
      var isActive = item === tab;
      item.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive) item.removeAttribute('tabindex');
      else item.setAttribute('tabindex', '-1');
    });
    panels.forEach(function (panel) {
      var isActive = panel.id === target;
      panel.hidden = !isActive;
      if (!isActive) return;
      // First visit: the committee written in the HTML was never shown, so any of them can come out
      showRandom(panel, panel.hasAttribute('data-seen'));
      panel.setAttribute('data-seen', '');
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { selectSection(tab); });

    tab.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      else if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
      else if (event.key === 'Home') next = tabs[0];
      else if (event.key === 'End') next = tabs[tabs.length - 1];
      if (!next) return;
      event.preventDefault();
      selectSection(next);
      next.focus();
    });
  });

  panels.forEach(function (panel) {
    panel.addEventListener('click', function (event) {
      var pick = event.target.closest('.committee__pick');
      if (!pick) return;
      var item = pick.closest('.committee');
      if (item.classList.contains('is-selected')) return;
      showCommittee(panel, item);
      var title = item.querySelector('.committee__title');
      if (title) title.focus();
    });
  });
})();