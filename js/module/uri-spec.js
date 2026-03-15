function isFragmentUriSpec(uri) {
  return uri.includes('#sp;')
}

function isQueryUriSpec(uri) {
  return uri.includes('_sp_')
}

function isDollarUriSpec(uri) {
  return /\$([^$=]+=[^$]+)/.test(uri);
}

function parseFragmentUriSpec(uri) {
  const params = {};
  const rawWithoutSpec = uri.split('#sp;')[0];
  const specPart = uri.split('#sp;')[1] || '';
  specPart.split(';').forEach(param => {
    const [key, value] = param.split('=');
    if (key && value) {
      params[key] = value;
    }
  });
  return { raw: rawWithoutSpec, params };
}

function parseQueryUriSpec(uri) {
  const params = {};
  const url = new URL(uri);
  url.searchParams.forEach((value, key) => {
    if (key.startsWith('_sp_')) {
      params[key.replace('_sp_', '')] = value;
    }
  });
  let rawWithoutSpec = uri;
  Object.keys(params).forEach(key => {
    rawWithoutSpec = rawWithoutSpec.replace(`_sp_${key}=${params[key]}`, '');
  });
  rawWithoutSpec = rawWithoutSpec.replace(/[?&]$/, '');
  return { raw: rawWithoutSpec, params };
}

function parseDollarUriSpec(uri) {
  const params = {};
  const rawWithoutSpec = uri.replace(/\$([^$=]+=[^$]+)/g, (match, param) => {
    const [key, value] = param.split('=');
    if (key && value) {
      params[key] = value;
    }
    return '';
  });
  return { raw: rawWithoutSpec, params };
}

function parseUriSpec(uri) {
  if (isFragmentUriSpec(uri)) {
    return parseFragmentUriSpec(uri);
  } else if (isQueryUriSpec(uri)) {
    return parseQueryUriSpec(uri);
  } else if (isDollarUriSpec(uri)) {
    return parseDollarUriSpec(uri);
  } else {
    return { raw: uri, params: {} };
  }
}

function buildUriSpec(uri, params) {
  const { raw, params: existingParams } = parseUriSpec(uri);

  let finalUri = raw;
  const paramStr = Object.entries({ ...existingParams, ...params })
    .filter(([key, value]) => value !== undefined && value !== null && value.toString().trim() !== '')
    .map(([key, value]) => `${key}=${value}`).join(';');
  if (paramStr) {
    finalUri += `#sp;${paramStr}`;
  }
  return finalUri;
}
