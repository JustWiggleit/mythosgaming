// Nexus ID sign-in control — additive glue for the central hub
// (https://mythoshub.org). Renders a Sign in button in the site
// header; when signed in, shows the member name + Sign out.
// Session lives in nexus-id-client.js (localStorage cache, zero
// network on page views, no polling). Existing site flows untouched.
(function () {
  'use strict';
  if (!window.NexusID) return;

  var style = document.createElement('style');
  style.textContent =
    '.nexus-id-slot{display:inline-flex;align-items:center;gap:10px}' +
    '.nexus-id-btn{font:inherit;font-weight:700;font-size:.92rem;' +
    'padding:6px 14px;border-radius:999px;border:1.5px solid currentColor;' +
    'background:transparent;color:inherit;cursor:pointer}' +
    '.nexus-id-btn:hover{opacity:.75}' +
    '.nexus-id-name{font-weight:600;font-size:.95rem}';
  document.head.appendChild(style);

  var slot = document.createElement('span');
  slot.className = 'nexus-id-slot';
  slot.id = 'nexus-id-slot';
  var host = document.querySelector('.main-nav') ||
             document.querySelector('.masthead-inner') ||
             document.querySelector('header');
  if (!host) return;
  host.appendChild(slot);

  function render(member) {
    slot.textContent = '';
    if (member) {
      var name = document.createElement('span');
      name.className = 'nexus-id-name';
      name.textContent = 'Hi, ' + (member.display_name || member.email || 'member');
      var out = document.createElement('button');
      out.type = 'button';
      out.className = 'nexus-id-btn';
      out.textContent = 'Sign out';
      out.addEventListener('click', function () { window.NexusID.signOut(); });
      slot.appendChild(name);
      slot.appendChild(out);
    } else {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nexus-id-btn';
      btn.textContent = 'Sign in';
      btn.addEventListener('click', function () { window.NexusID.signIn(); });
      slot.appendChild(btn);
    }
  }

  window.NexusID.onChange(render);
  render(window.NexusID.getMember());
  window.NexusID.init().then(render).catch(function () {
    render(window.NexusID.getMember());
  });
})();
