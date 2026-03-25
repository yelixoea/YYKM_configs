const menuItems = document.querySelectorAll('.menu a');

function selectMenu(key) {
  if(!key) return;

  document.querySelector('.dropdown-content').style.visibility = 'hidden';
  setTimeout(() => {
    document.querySelector('.dropdown-content').style.visibility = '';
  }, 200);

  menuItems.forEach(i => {
    if (i.dataset.key === key) {
      i.classList.add('active');
    } else {
      i.classList.remove('active');
    }
  });

  document.querySelectorAll('[data-menu]').forEach(section => {
    if (section.dataset.menu.includes(key)) {
      section.classList.remove('hidden');
    } else {
      section.classList.add('hidden');
    }
  });

  if (key === 'configs') {
    selectConfigGroup(currentConfigGroupIndex);
  } else if (key === 'json') {
    refreshJsonPreview();
  }
}

function initMenu() {
  menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      selectMenu(item.dataset.key);
    });
  });

  const menu = location.search.match(/[\?&]menu=([^&]+)/)?.[1];
  if (menu) {
    const menuItem = document.querySelector(`.menu a[data-key="${menu}"]`);
    if (menuItem) {
      menuItem.click();
    } else {
      document.querySelector('.menu a').click();
    }
  } else {
    document.querySelector('.menu a').click();
  }
}

initMenu();
