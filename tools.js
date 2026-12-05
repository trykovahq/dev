function showTab(id, btn) {
  document.querySelectorAll('.panel').forEach(p => p.style.display = 'none');
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById(id).style.display = 'block';
  btn.classList.add('active');
}function formatJSON(indent) {
  const inp = document.getElementById('jsonIn').value;
  const st = document.getElementById('jsonSt');
  try {
    const obj = JSON.parse(inp);
    document.getElementById('jsonOut').value = JSON.stringify(obj, null, indent);
    st.className = 'status ok'; st.textContent = '✓ Valid JSON';
  } catch (e) {
    st.className = 'status err'; st.textContent = '✕ Error: ' + e.message;
  }
}function decodeJWT() {
  const token = document.getElementById('jwtIn').value.trim();
  const st = document.getElementById('jwtSt');
  try {
    const parts = token.split('.');
    if (parts.length !== 3) throw new Error('JWT must have 3 parts');
    const head = JSON.parse(atob(parts[0].replace(/-/g, '+').replace(/_/g, '/')));
    const pay = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
    document.getElementById('jwtOut').value = JSON.stringify({ header: head, payload: pay }, null, 2);
    st.className = 'status ok'; st.textContent = '✓ Decoded locally (100% private)';
  } catch (e) {
    st.className = 'status err'; st.textContent = '✕ Invalid JWT: ' + e.message;
  }
}function runB64(encode) {
  const inp = document.getElementById('b64In').value;
  const st = document.getElementById('b64St');
  try {
    document.getElementById('b64Out').value = encode ? btoa(unescape(encodeURIComponent(inp))) : decodeURIComponent(escape(atob(inp.trim())));
    st.className = 'status ok'; st.textContent = encode ? '✓ Encoded to Base64' : '✓ Decoded from Base64';
  } catch (e) {
    st.className = 'status err'; st.textContent = '✕ Invalid Base64 input';
  }
}
function copyOut(id) {
  const el = document.getElementById(id);
  el.select(); navigator.clipboard.writeText(el.value);
}
