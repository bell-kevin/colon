// Lets visitors pick light or dark colors, or follow their device, and keeps
// the pick on their own device for the next page and the next visit.
const KEY = 'inside-tract-colors';
const root = document.documentElement;
const choices = document.querySelectorAll('.colors input');

const saved = () => {
  try {
    const pick = localStorage.getItem(KEY);
    return pick === 'light' || pick === 'dark' ? pick : 'auto';
  } catch {
    return root.dataset.theme ?? 'auto';
  }
};

const show = (pick) => {
  if (pick === 'auto') delete root.dataset.theme;
  else root.dataset.theme = pick;
  for (const choice of choices) choice.checked = choice.value === pick;
};

for (const choice of choices) {
  choice.addEventListener('change', () => {
    try {
      if (choice.value === 'auto') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, choice.value);
    } catch {
      // Storage is off: the pick still holds for this page.
    }
    show(choice.value);
  });
}

// Coming back to a page, or changing the pick in another tab.
addEventListener('pageshow', () => show(saved()));
addEventListener('storage', (event) => {
  if (event.key === KEY || event.key === null) show(saved());
});

// Close an open menu with Escape, or by pressing anywhere else.
const menus = document.querySelectorAll('.color-menu, .small-menu');
addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  for (const menu of menus) {
    if (!menu.open) continue;
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
addEventListener('click', (event) => {
  for (const menu of menus) if (menu.open && !menu.contains(event.target)) menu.open = false;
});

show(saved());
