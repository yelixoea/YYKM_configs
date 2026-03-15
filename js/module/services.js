const servicesListEl = document.getElementById('servicesList');
const selfIp = baseServer.replace(/^https?:\/\//, '').split(':')[0] || location.hostname;

async function initServices() {
  const services = await fetch(`${baseServer}/api/services`).then(res => res.json());

  servicesListEl.innerHTML = '';
  services.forEach(service => {
    const descriptionHtml = (service.description || '')
      .split('\n')
      .map(line => `<p>${line}</p>`)
      .join('');

    const li = document.createElement('li');
    li.className = 'collapse collapse-arrow bg-base-200';
    li.innerHTML = `
          <input type="checkbox" />
          <div class="collapse-title text-xl font-medium">
            ${service.name}
            (<a href="http://${selfIp}:${service.port}" target="_blank" class="text-blue-600 underline relative z-[9]" data-i18n="openService">${t('openService')}</a>)
          </div>
          <div class="collapse-content">
            ${descriptionHtml}
          </div>
        `;
    servicesListEl.appendChild(li);
  });
}

initServices();
