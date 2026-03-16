const configContentEl = document.getElementById('configContent');

function generateConfigsForm(group) {
  let html = `
        <div class="card bg-base-100">
          <div class="card-body">
            <h2 class="card-title" data-i18n="${group.label}">${t(group.label)}</h2>
            <div class="flex flex-col">
      `;

  group.items.forEach((item, itemIndex) => {
    html += `
          <div class="form-control">
            <label class="title" data-i18n="${item.label}">${t(item.label)}</label>
             <label class="desc" data-i18n="${item.label}Desc">${t(item.label + 'Desc')}</label>
            <div id="${item.key}-form"></div>
          </div>
        `;
  });

  html += `
            </div>
          </div>
        </div>
        `;

  configContentEl.insertAdjacentHTML('beforeend', html);

  group.items.forEach((item, itemIndex) => {
    const container = document.getElementById(`${item.key}-form`);

    const value = globalConfigs[item.key];
    const onValuesChanged = (newValue) => {
      globalConfigs[item.key] = newValue;
      console.log(`${item.key} = `, newValue);
    };

    renderConfig(container, item, value, onValuesChanged);
  });
}

function renderConfig(container, item, value, onValuesChanged) {
  switch (item.type) {
    case 'text':
      renderText(container, value, onValuesChanged);
      break;
    case 'number':
      renderNumber(container, value, onValuesChanged);
      break;
    case 'toggle':
      renderToggle(container, value, onValuesChanged);
      break;
    case 'select':
      renderSelect(container, item.options, value, onValuesChanged);
      break;
    case 'color':
      renderColor(container, value, onValuesChanged);
      break;
    case 'object':
      renderObject(container, item.properties, value, onValuesChanged);
      break;
    case 'array':
      renderArray(container, item.item, value, onValuesChanged);
      break;
    case 'map':
      renderMap(container, item.itemKey, item.itemValue, { ...(item.default ?? {}), ...(value ?? {}) }, onValuesChanged);
      break;
    case 'uri':
      renderUri(container, item.specParams, value, onValuesChanged);
      break;
    default:
      renderOther(container, value, onValuesChanged);
      break;
  };
}

function renderText(container, value, onValuesChanged) {
  container.innerHTML = '';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'input input-bordered w-full';
  input.value = value || '';
  container.appendChild(input);

  input.addEventListener('input', (e) => {
    onValuesChanged(e.target.value);
  });
}

function renderNumber(container, value, onValuesChanged) {
  container.innerHTML = '';

  const input = document.createElement('input');
  input.type = 'number';
  input.className = 'input input-bordered w-full';
  input.value = value;
  container.appendChild(input);

  input.addEventListener('input', (e) => {
    onValuesChanged(Number(e.target.value));
  });
}

function renderToggle(container, value, onValuesChanged) {
  container.innerHTML = '';

  const input = document.createElement('input');
  input.type = 'checkbox';
  input.className = 'toggle';
  input.checked = !!value;

  container.appendChild(input);

  input.addEventListener('change', (e) => {
    onValuesChanged(e.target.checked);
  });
}

function renderSelect(container, options, value, onValuesChanged) {
  container.innerHTML = '';

  const select = document.createElement('select');
  select.className = 'select select-bordered w-full';
  container.appendChild(select);

  options.forEach((option) => {
    const optionEl = document.createElement('option');
    optionEl.value = option.value;
    optionEl.dataset.i18n = option.label;
    optionEl.textContent = t(option.label);
    optionEl.selected = option.value === value;
    select.appendChild(optionEl);
  });

  select.addEventListener('change', (e) => {
    onValuesChanged(e.target.value);
  });
}

function renderColor(container, value, onValuesChanged) {
  container.innerHTML = '';

  const div = document.createElement('div');
  div.className = 'flex items-center gap-2';
  container.appendChild(div);

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'input input-bordered flex-1';
  input.value = value;
  div.appendChild(input);

  const color = document.createElement('input');
  color.type = 'color';
  color.className = 'w-12 h-12 p-0 border-0';
  color.value = value ? `#${value.slice(3)}` : undefined;
  color.disabled = true
  div.appendChild(color);

  input.addEventListener('input', (e) => {
    onValuesChanged(e.target.value);
    color.value = e.target.value ? `#${e.target.value.slice(3)}` : undefined;
  });
}

function renderObject(container, properties, value, onValuesChanged) {
  container.innerHTML = '';

  const div = document.createElement('div');
  div.className = 'px-2 border-l-4 border-base-content/20'
  container.appendChild(div);

  properties.forEach(prop => {
    const fieldset = document.createElement('div');
    fieldset.className = 'form-control hover:!bg-base-300 !-mx-1';
    div.appendChild(fieldset);

    const title = document.createElement('label');
    title.className = 'title';
    title.dataset.i18n = prop.label;
    title.textContent = t(prop.label);
    fieldset.appendChild(title);

    const desc = document.createElement('label');
    desc.className = 'desc';
    desc.dataset.i18n = prop.label + 'Desc';
    desc.textContent = t(prop.label + 'Desc');
    fieldset.appendChild(desc);

    const itemContainer = document.createElement('div');
    fieldset.appendChild(itemContainer);

    const itemValue = value ? value[prop.key] : undefined;
    const itemOnValuesChanged = (newItemValue) => {
      value = { ...(value || {}) };
      value[prop.key] = newItemValue;
      onValuesChanged(value);
    };

    renderConfig(itemContainer, prop, itemValue, itemOnValuesChanged);
  });
}

function renderArray(container, item, values, onValuesChanged) {
  container.innerHTML = '';

  if (item.type == 'text') {
    const div = document.createElement('div');
    div.className = 'space-y-2';
    container.appendChild(div);

    (values || []).forEach((value, index) => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'flex items-center gap-2';
      div.appendChild(itemDiv);

      const formDiv = document.createElement('div');
      formDiv.className = 'flex-1';
      itemDiv.appendChild(formDiv);

      const removeBtn = document.createElement('button');
      removeBtn.className = 'btn btn-square btn-sm btn-error text-lg';
      removeBtn.innerHTML = '&times;';
      itemDiv.appendChild(removeBtn);

      removeBtn.addEventListener('click', () => {
        values.splice(index, 1);
        onValuesChanged(values);
        renderArray(container, item, values, onValuesChanged);
      });

      renderText(formDiv, value, (newValue) => {
        values[index] = newValue;
        onValuesChanged(values);
      });
    });

    const addBtn = document.createElement('button');
    addBtn.className = 'btn btn-sm btn-neutral mt-2';
    addBtn.dataset.i18n = 'addItem';
    addBtn.textContent = t('addItem');
    container.appendChild(addBtn);

    addBtn.addEventListener('click', () => {
      values = [...(values || []), ''];
      renderArray(container, item, values, onValuesChanged);
    });
  } else if (item.type == 'object') {
    const div = document.createElement('div');
    div.className = 'space-y-4';
    container.appendChild(div);

    (values || []).forEach((value, index) => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'relative';
      div.appendChild(itemDiv);

      const formDiv = document.createElement('div');
      formDiv.className = 'flex-1';
      itemDiv.appendChild(formDiv);

      const removeBtn = document.createElement('button');
      removeBtn.className = 'btn btn-square btn-sm btn-error text-xl absolute top-3 right-2';
      removeBtn.innerHTML = `&times;`;
      itemDiv.appendChild(removeBtn);

      removeBtn.addEventListener('click', () => {
        values.splice(index, 1);
        onValuesChanged(values);
        renderArray(container, item, values, onValuesChanged);
      });

      renderObject(formDiv, item.properties, value, (newValue) => {
        values[index] = { ...values[index], ...newValue };
        onValuesChanged(values);
      });
    });

    const addBtn = document.createElement('button');
    addBtn.className = 'btn btn-sm btn-neutral mt-2';
    addBtn.dataset.i18n = 'addItem';
    addBtn.textContent = t('addItem');
    container.appendChild(addBtn);

    addBtn.addEventListener('click', () => {
      values.push({});
      renderArray(container, item, values, onValuesChanged);
    });
  }
}

function renderMap(container, itemKey, itemValue, values, onValuesChanged) {
  container.innerHTML = '';

  const div = document.createElement('div');
  div.className = 'space-y-4';
  container.appendChild(div);

  const entries = values ? Object.entries(values) : [];

  entries.forEach(([key, value], index) => {
    let currentKey = key;

    const itemDiv = document.createElement('div');
    itemDiv.className = 'flex items-center gap-2 w-full border-l-4 border-base-content/20 pl-2 md:border-0 md:pl-0';
    div.appendChild(itemDiv);

    const formDiv = document.createElement('div');
    formDiv.className = 'flex flex-col md:flex-row items-start gap-2 w-full';
    itemDiv.appendChild(formDiv);

    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn btn-square btn-sm btn-error text-xl';
    removeBtn.innerHTML = `&times;`;
    itemDiv.appendChild(removeBtn);

    removeBtn.addEventListener('click', () => {
      delete values[currentKey];
      onValuesChanged({ ...values });
      renderMap(container, itemKey, itemValue, values, onValuesChanged);
    });

    const keyWithDescDiv = document.createElement('div');
    keyWithDescDiv.className = 'flex-1 w-full flex flex-col';
    formDiv.appendChild(keyWithDescDiv);

    const keyDiv = document.createElement('div');
    keyWithDescDiv.appendChild(keyDiv);

    const onKeyChanged = (newKey) => {
      if (newKey !== currentKey) {
        values[newKey] = values[currentKey];
        delete values[currentKey];
        onValuesChanged(values);
        currentKey = newKey;
      }
    };
    renderConfig(keyDiv, itemKey, currentKey, onKeyChanged);

    if (hasTranslation(key)) {
      const keyLabel = document.createElement('span');
      keyLabel.className = 'text-sm opacity-60 pl-1 whitespace-pre-line pt-1';
      keyLabel.dataset.i18n = key;
      keyLabel.textContent = t(key);
      keyWithDescDiv.appendChild(keyLabel);
    }

    const valueWithDescDiv = document.createElement('div');
    valueWithDescDiv.className = 'flex-1 w-full flex flex-col';
    formDiv.appendChild(valueWithDescDiv);

    const valueDiv = document.createElement('div');
    valueWithDescDiv.appendChild(valueDiv);

    const onValueChanged = (newValue) => {
      values[currentKey] = newValue;
      onValuesChanged(values);
    };
    renderConfig(valueDiv, itemValue, value, onValueChanged);

    if (hasTranslation(key + 'Desc')) {
      const valueLabel = document.createElement('span');
      valueLabel.className = 'text-sm opacity-60 pl-1 whitespace-pre-line pt-1';
      valueLabel.dataset.i18n = key + 'Desc';
      valueLabel.innerHTML = t(key + 'Desc');
      valueWithDescDiv.appendChild(valueLabel);
    }
  });

  const addBtn = document.createElement('button');
  addBtn.className = 'btn btn-sm btn-neutral mt-2';
  addBtn.dataset.i18n = 'addItem';
  addBtn.textContent = t('addItem');
  container.appendChild(addBtn);
  addBtn.addEventListener('click', () => {
    const newValues = { ...(values || {}) };
    let newValue;
    if (itemValue.type === 'array') {
      newValue = [];
    } else if (itemValue.type === 'object') {
      newValue = {};
      itemValue.properties.forEach(prop => {
        newValue[prop.key] = prop.default;
      });
    } else {
      newValue = '';
    }

    newValues[''] = newValue;
    onValuesChanged(newValues);
    renderMap(container, itemKey, itemValue, newValues, onValuesChanged);
  });
}

function renderUri(container, specParams, value, onValuesChanged) {
  container.innerHTML = '';

  const div = document.createElement('div');
  div.className = 'flex items-center gap-2';
  container.appendChild(div);

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'input input-bordered w-full';
  input.value = value || '';
  input.addEventListener('input', (e) => {
    onValuesChanged(e.target.value);
  });
  div.appendChild(input);

  const configBtn = document.createElement('button');
  configBtn.className = 'btn btn-md';
  configBtn.dataset.i18n = 'uriConfig';
  configBtn.textContent = t('uriConfig');
  configBtn.addEventListener('click', () => {
    showUriConfig(specParams, input.value, (newValue) => {
      onValuesChanged(newValue);
      input.value = newValue;
    });
  });
  div.appendChild(configBtn);
}

function renderOther(container, value, onValuesChanged) {
  container.innerHTML = '';

  const valueJSON = JSON.stringify(value || '', null, 2);

  const textarea = document.createElement('textarea');
  textarea.className = 'textarea w-full whitespace-nowrap overflow-y-hidden input input-bordered';
  textarea.value = valueJSON;
  container.appendChild(textarea);

  textarea.addEventListener('input', (e) => {
    onValuesChanged(JSON.parse(e.target.value));

    textarea.style.height = 'auto';
    textarea.style.height = (textarea.scrollHeight) + 'px';
  });

  textarea.style.height = 'auto';
  textarea.style.height = (textarea.scrollHeight) + 'px';
}
