// Vanilla JS for both pages. Text is set with textContent (no HTML injection).
async function api(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !url.includes('/login')) location.href = 'login.html';
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

function el(tag, text, className) {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (className) e.className = className;
  return e;
}

function initLogin() {
  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await api('POST', '/api/auth/login', {
        email: document.getElementById('email').value,
        password: document.getElementById('password').value,
      });
      location.href = 'index.html';
    } catch (err) {
      document.getElementById('msg').textContent = err.message;
    }
  });
}

async function initHome() {
  const user = await api('GET', '/api/auth/me');
  const isLecturer = user.role === 'lecturer';
  const form = document.getElementById('item-form');
  const msg = document.getElementById('msg');
  let editingId = null;
  document.getElementById('who').textContent = `${user.name} (${user.role})`;
  form.hidden = isLecturer;

  document.getElementById('logout').addEventListener('click', async () => {
    await api('POST', '/api/auth/logout');
    location.href = 'login.html';
  });

  function resetForm() {
    editingId = null;
    form.reset();
    document.getElementById('form-title').textContent = 'New portfolio item';
    document.getElementById('cancel').hidden = true;
  }
  document.getElementById('cancel').addEventListener('click', resetForm);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';
    const body = {
      title: document.getElementById('title').value,
      description: document.getElementById('description').value,
      category: document.getElementById('category').value,
      created_at: document.getElementById('date').value || undefined,
    };
    try {
      await (editingId ? api('PUT', `/api/portfolio/${editingId}`, body) : api('POST', '/api/portfolio', body));
      resetForm();
      load();
    } catch (err) {
      msg.textContent = err.message;
    }
  });

  function startEdit(item) {
    editingId = item.id;
    document.getElementById('title').value = item.title;
    document.getElementById('description').value = item.description || '';
    document.getElementById('category').value = item.category || '';
    document.getElementById('date').value = item.created_at.slice(0, 10);
    document.getElementById('form-title').textContent = 'Edit portfolio item';
    document.getElementById('cancel').hidden = false;
  }

  function markForm(item, assessment) {
    const f = el('form');
    const mark = el('input');
    mark.type = 'number';
    mark.min = 0;
    mark.max = 100;
    mark.placeholder = 'Mark (0-100)';
    mark.required = true;
    const comment = el('input');
    comment.placeholder = 'Comment';
    const err = el('p', '', 'error');
    const btn = el('button', assessment ? 'Update mark' : 'Add mark');
    if (assessment) {
      mark.value = assessment.mark;
      comment.value = assessment.comment || '';
    }
    f.append(mark, comment, err, btn);
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const body = { mark: Number(mark.value), comment: comment.value };
      try {
        await (assessment
          ? api('PUT', `/api/assessments/${assessment.id}`, body)
          : api('POST', '/api/assessments', { ...body, item_id: item.id }));
        load();
      } catch (ex) {
        err.textContent = ex.message;
      }
    });
    return f;
  }

  async function load() {
    const [items, assessments] = await Promise.all([api('GET', '/api/portfolio'), api('GET', '/api/assessments')]);
    const box = document.getElementById('items');
    box.replaceChildren();
    if (!items.length) box.append(el('p', 'No items yet.'));
    for (const item of items) {
      const card = el('div', undefined, 'card');
      const owner = isLecturer ? ` - ${item.student_name}` : '';
      card.append(el('h3', item.title), el('div', `${item.category || 'No category'} | ${item.created_at.slice(0, 10)}${owner}`, 'meta'));
      card.append(el('p', item.description || ''));
      const assessment = assessments.find((a) => a.item_id === item.id);
      if (assessment) card.append(el('p', `Mark: ${assessment.mark}/100 - ${assessment.comment || ''}`));
      if (isLecturer) {
        card.append(markForm(item, assessment));
      } else {
        const edit = el('button', 'Edit');
        edit.addEventListener('click', () => startEdit(item));
        card.append(edit);
      }
      box.append(card);
    }
  }
  load();
}

if (document.getElementById('login-form')) initLogin();
else initHome();
