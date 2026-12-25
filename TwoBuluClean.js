let body = $response.body;
try {
  let obj = JSON.parse(body);
  if (obj && obj.data && Array.isArray(obj.data.sections)) {
    obj.data.sections = obj.data.sections.filter(s => s.code === 'ROUTE');
    body = JSON.stringify(obj);
  }
} catch (e) {}
$done({ body });
