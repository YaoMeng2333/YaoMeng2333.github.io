(() => {
  'use strict';
  const root = document.querySelector('[data-journal-comments]');
  if (!root) return;
  const apiBase = (root.dataset.apiBase || '').replace(/\/$/, '');
  const slug = root.dataset.postSlug || '';
  const list = root.querySelector('[data-comment-list]');
  const form = root.querySelector('[data-comment-form]');
  const status = root.querySelector('[data-comment-status]');
  const more = root.querySelector('[data-comments-more]');
  if (!apiBase || !slug || !list || !form || !status || !more) return;

  const pageSize = 50;
  // A hung request must not pin the loading state forever.
  function fetchWithTimeout(url, options) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    return fetch(url, { ...options, signal: controller.signal })
      .finally(() => clearTimeout(timer));
  }
  const comments = new Map();
  let offset = 0;
  let total = 0;
  let loading = false;

  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = String(value);
    return node;
  }

  function renderComment(comment, children) {
    const card = element('article', 'comment');
    const meta = element('div', 'comment-meta');
    meta.append(element('span', 'comment-author', comment.authorName || 'Reader'));
    if (comment.isAuthorReply) meta.append(element('span', 'comment-author-reply', '博主回复'));
    if (comment.createdAt) {
      const time = element('time', '', comment.createdAt);
      time.dateTime = comment.createdAt;
      meta.append(time);
    }
    card.append(meta, element('p', 'comment-body', comment.body || ''));
    const reply = element('button', 'comment-reply-trigger', '回复');
    reply.type = 'button';
    reply.dataset.replyTo = String(comment.id);
    card.append(reply);
    if (children.length) {
      const replies = element('div', 'comment-replies');
      for (const child of children) replies.append(child);
      card.append(replies);
    }
    return card;
  }

  function renderAll() {
    list.replaceChildren();
    const rows = [...comments.values()];
    if (!rows.length) {
      list.append(element('p', 'comments-status', '这里还没有评论。来写下第一条吧！'));
      return;
    }
    const byId = new Map(rows.map((item) => [Number(item.id), item]));
    const children = new Map();
    const roots = [];
    for (const item of rows) {
      const parentId = item.parentId == null ? null : Number(item.parentId);
      if (parentId !== null && byId.has(parentId)) {
        if (!children.has(parentId)) children.set(parentId, []);
        children.get(parentId).push(item);
      } else {
        roots.push(item);
      }
    }
    // Bounded depth like the Flutter renderer: a pathological reply
    // chain must not overflow the call stack.
    const build = (item, ancestry = new Set(), depth = 0) => {
      const id = Number(item.id);
      if (ancestry.has(id)) return element('article', 'comment', '检测到无效的回复关系。');
      const next = new Set(ancestry);
      next.add(id);
      const kids = depth >= 8 ? [] : (children.get(id) || []);
      return renderComment(item, kids.map((child) => build(child, next, depth + 1)));
    };
    for (const item of roots) list.append(build(item));
  }

  async function loadPage(reset) {
    if (loading) return;
    loading = true;
    more.disabled = true;
    if (reset) {
      offset = 0;
      total = 0;
      comments.clear();
      list.replaceChildren(element('p', 'comments-status', '正在读取评论…'));
    }
    try {
      const url = new URL(apiBase + '/api/v1/posts/' + encodeURIComponent(slug) + '/comments');
      url.searchParams.set('limit', String(pageSize));
      url.searchParams.set('offset', String(offset));
      const response = await fetchWithTimeout(url, {
        headers: { Accept: 'application/json' },
        credentials: 'omit',
      });
      if (!response.ok) throw new Error('评论服务暂时不可用（HTTP ' + response.status + '）。');
      const payload = await response.json();
      const data = payload && payload.data;
      if (!data || !Array.isArray(data.items)) throw new Error('评论服务返回了无法识别的数据。');
      for (const item of data.items) {
        if (Number.isSafeInteger(Number(item.id))) comments.set(Number(item.id), item);
      }
      total = Number.isFinite(Number(data.total)) ? Number(data.total) : comments.size;
      offset += data.items.length;
      renderAll();
      more.hidden = !(data.items.length > 0 && offset < total);
    } catch (error) {
      if (reset) list.replaceChildren(element('p', 'comments-status', error.message || '暂时无法读取评论。'));
      else status.textContent = error.message || '加载更多评论失败。';
      more.hidden = offset === 0;
    } finally {
      loading = false;
      more.disabled = false;
    }
  }

  list.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-reply-to]');
    if (!trigger) return;
    const parentId = trigger.dataset.replyTo;
    const current = list.querySelector('[data-inline-reply-form]');
    if (current && current.dataset.parentId === parentId) {
      current.remove();
      return;
    }
    current?.remove();
    const replyForm = element('form', 'comment-reply-form');
    replyForm.dataset.inlineReplyForm = 'true';
    replyForm.dataset.parentId = parentId;
    const makeField = (labelText, name, type, required, maxLength) => {
      const label = element('label', '', labelText);
      const input = document.createElement(type === 'textarea' ? 'textarea' : 'input');
      if (type !== 'textarea') input.type = type;
      input.name = name;
      input.maxLength = maxLength;
      input.required = required;
      if (name === 'authorName') {
        input.minLength = 2;
        input.autocomplete = 'nickname';
      }
      if (name === 'body') input.minLength = 2;
      if (name === 'email') input.autocomplete = 'email';
      label.append(input);
      return label;
    };
    const honeypot = element('label', 'comment-honeypot', '公司');
    const trap = document.createElement('input');
    trap.name = 'company';
    trap.tabIndex = -1;
    trap.autocomplete = 'off';
    honeypot.append(trap);
    const submit = element('button', '', '提交回复');
    submit.type = 'submit';
    const replyStatus = element('p', 'comments-status', '回复提交后需经审核才会公开显示。');
    replyStatus.setAttribute('role', 'status');
    replyForm.append(
      makeField('昵称', 'authorName', 'text', true, 48),
      makeField('邮箱（选填）', 'email', 'email', false, 254),
      makeField('回复内容', 'body', 'textarea', true, 4000),
      honeypot,
      submit,
      replyStatus,
    );
    trigger.closest('.comment').append(replyForm);
    replyForm.addEventListener('submit', async (replyEvent) => {
      replyEvent.preventDefault();
      if (replyForm.dataset.sending === 'true') return;
      const values = new FormData(replyForm);
      const payload = {
        parentId: Number(parentId),
        authorName: String(values.get('authorName') || '').trim(),
        email: String(values.get('email') || '').trim(),
        body: String(values.get('body') || '').trim(),
        company: String(values.get('company') || '').trim(),
      };
      if (!Number.isSafeInteger(payload.parentId) || payload.parentId < 1 ||
          payload.authorName.length < 2 || payload.body.length < 2) {
        replyStatus.textContent = '请检查昵称和回复内容。';
        return;
      }
      replyForm.dataset.sending = 'true';
      submit.disabled = true;
      replyStatus.textContent = '正在提交回复…';
      try {
        const response = await fetchWithTimeout(apiBase + '/api/v1/posts/' + encodeURIComponent(slug) + '/comments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          credentials: 'omit',
          body: JSON.stringify(payload),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok && response.status !== 202) {
          const message = result && result.error && result.error.message;
          throw new Error(message || '回复提交失败（HTTP ' + response.status + '）。');
        }
        replyForm.reset();
        replyStatus.textContent = '回复已提交，审核通过后会显示在对应评论下方。';
      } catch (error) {
        replyStatus.textContent = error.message || '回复提交失败，请稍后重试。';
      } finally {
        replyForm.dataset.sending = 'false';
        submit.disabled = false;
      }
    });
  });

  more.addEventListener('click', () => loadPage(false));
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (form.dataset.sending === 'true') return;
    const submit = form.querySelector('button[type="submit"]');
    const values = new FormData(form);
    const body = {
      authorName: String(values.get('authorName') || '').trim(),
      email: String(values.get('email') || '').trim(),
      body: String(values.get('body') || '').trim(),
      company: String(values.get('company') || '').trim(),
    };
    if (body.authorName.length < 2 || body.body.length < 2) {
      status.textContent = '请填写至少 2 个字符的昵称和评论内容。';
      return;
    }
    form.dataset.sending = 'true';
    submit.disabled = true;
    status.textContent = '正在提交评论…';
    try {
      const response = await fetchWithTimeout(apiBase + '/api/v1/posts/' + encodeURIComponent(slug) + '/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        credentials: 'omit',
        body: JSON.stringify(body),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok && response.status !== 202) {
        const message = payload && payload.error && payload.error.message;
        throw new Error(message || '评论提交失败（HTTP ' + response.status + '）。');
      }
      form.elements.namedItem('body').value = '';
      status.textContent = '评论已提交，审核通过后会显示在文章下方。';
    } catch (error) {
      status.textContent = error.message || '评论提交失败，请稍后重试。';
    } finally {
      form.dataset.sending = 'false';
      submit.disabled = false;
    }
  });
  loadPage(true);
})();
