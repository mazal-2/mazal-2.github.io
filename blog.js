const container = document.querySelector('#posts');
const search = document.querySelector('#search');
const notice = document.querySelector('#notice');
let posts = [];
function render() {
  const query = search.value.trim().toLocaleLowerCase();
  const matching = posts.filter(post => [post.title, post.summary, post.topic].join(' ').toLocaleLowerCase().includes(query));
  document.querySelector('#empty').hidden = matching.length > 0;
  container.replaceChildren(...matching.map(post => {
    const card = document.createElement('article');
    card.className = 'post-card';
    card.innerHTML = '<a class="post-cover"><img alt="" loading="lazy"></a><div class="post-body"><small></small><h2><a></a></h2><p></p><div class="post-actions"><button type="button" class="share">↗ 分享</button></div></div>';
    card.querySelectorAll('a').forEach(link => { link.href = post.url; });
    if (post.image) card.querySelector('img').src = post.image;
    else {
      const cover = card.querySelector('.post-cover');
      cover.classList.add('evidence-cover');
      cover.setAttribute('aria-label', '阅读 ' + post.title);
      const mark = document.createElement('span');
      mark.textContent = post.coverText || 'SKU → 商品证据';
      cover.replaceChildren(mark);
    }
    card.querySelector('small').textContent = [post.topic, post.date].filter(Boolean).join(' · ');
    card.querySelector('h2 a').textContent = post.title;
    card.querySelector('p').textContent = post.summary;
    card.querySelector('.share').addEventListener('click', async () => {
      const url = new URL(post.url, location.href).href;
      try {
        if (navigator.share) await navigator.share({title:post.title,url});
        else { await navigator.clipboard.writeText(url); notice.textContent = '已复制文章链接。'; }
      } catch (error) {
        if (error.name !== 'AbortError') window.prompt('复制文章链接', url);
      }
    });
    return card;
  }));
}
search.addEventListener('input', render);
(async () => {
  try {
    const result = await fetch('posts.json');
    if (!result.ok) throw new Error();
    posts = (await result.json()).sort((a,b) => (b.date || '').localeCompare(a.date || ''));
    render();
  } catch { notice.textContent = '文章列表暂时无法载入。'; }
})();
