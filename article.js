(async () => {
  const article = document.querySelector('[data-post]');
  if (!article) return;
  try {
    const response = await fetch('posts.json');
    if (!response.ok) return;
    const post = (await response.json()).find(item => item.id === article.dataset.post);
    if (!post?.edited) return;
    article.querySelector('h1').textContent = post.title;
    document.title = post.title + ' · mazal\'s room';
    const lede = article.querySelector('.lede');
    if (lede) lede.textContent = post.summary;
    article.querySelectorAll('p:not(.lede):not(.eyebrow)').forEach((paragraph, index) => {
      if (Object.hasOwn(post.paragraphs, index) && paragraph.textContent !== post.paragraphs[index]) {
        paragraph.textContent = post.paragraphs[index];
      }
    });
  } catch { /* Static article remains readable. */ }
})();
