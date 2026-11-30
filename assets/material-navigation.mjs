const filterKeys = ['course', 'kind', 'q'];

function copyFilters(source, target) {
  for (const key of filterKeys) {
    const value = source.get(key);
    if (value) target.set(key, value);
  }
}

// Return paths are built locally from the same three fields accepted by the list.
export function materialsURL(filters, originId) {
  const params = new URLSearchParams();
  copyFilters(filters, params);
  const query = params.size ? '?' + params : '';
  const anchor = originId ? '#material-' + encodeURIComponent(originId) : '';
  return './materials.html' + query + anchor;
}

export function readerURL(id, filters, originId) {
  const params = new URLSearchParams({id, from:originId});
  copyFilters(filters, params);
  return './reader.html?' + params;
}

export function returnContext(params, item) {
  if (params.has('from')) return {filters:params, originId:params.get('from')};
  return {filters:new URLSearchParams({course:item.course}), originId:item.id};
}
