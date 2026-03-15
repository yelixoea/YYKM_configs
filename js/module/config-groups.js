const configGroupsEl = document.getElementById('configGroups');

let currentConfigGroupIndex = 0;
let configsStructureFiltered = [...configsStructure];

function generateConfigGroups() {
  configGroupsEl.innerHTML = '';

  configsStructureFiltered.forEach((group, index) => {
    const a = document.createElement('a');
    a.className = 'tab';
    a.dataset.i18n = group.label;
    a.textContent = t(group.label);
    configGroupsEl.appendChild(a);

    a.addEventListener('click', () => {
      selectConfigGroup(index);
    });
  });
};

function selectConfigGroup(index) {
  currentConfigGroupIndex = index;

  configGroupsEl.querySelectorAll('a').forEach((a, i) => {
    if (i === index) {
      a.classList.add('tab-active');
    } else {
      a.classList.remove('tab-active');
    }
  });

  configContentEl.innerHTML = '';
  generateConfigsForm(configsStructureFiltered[index]);
}
