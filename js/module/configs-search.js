const configsSearchInput = document.querySelectorAll('#configsSearchInput');

function initConfigsSearch() { 
  configsSearchInput.forEach(input => {
    input.addEventListener('input', (e) => {
      const keyword = e.target.value.trim().toLowerCase();

      if (!keyword) {
        configsStructureFiltered = [...configsStructure];
      } else {
        configsStructureFiltered = configsStructure.map(group => {
          const filteredItems = group.items.filter(item => {
            return item.key.toLowerCase().includes(keyword) ||
              item.label.toLowerCase().includes(keyword) ||
              (t(item.label).toLowerCase().includes(keyword)) ||
              (t(item.label + 'Desc').toLowerCase().includes(keyword));
          });
          return { ...group, items: filteredItems };
        }).filter(group => group.items.length > 0);
      }

      generateConfigGroups();
      selectConfigGroup(0);
    });
  });
}

initConfigsSearch();
