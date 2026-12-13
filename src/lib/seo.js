import { useEffect } from 'react';
import { metadata, tags } from './metadata';

export function useSeo(path, project = undefined) {
  useEffect(() => {
    const meta = metadata(path,project);
    document.title = meta.title;
    document.head.querySelectorAll('[data-seo]').forEach(node => node.remove());
    const fragment = document.createDocumentFragment();
    function add(tag, attrs) {
      const el = document.createElement(tag);
      el.dataset.seo = '';
      for (const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
      fragment.appendChild(el);
      return el;
    }
    if (meta.url) add('link',{rel:'canonical',href:meta.url});
    for (const [key, content] of Object.entries(tags(meta))) {
      add('meta',{[key.startsWith('og:')?'property':'name']:key,content});
    }
    if (meta.schema) add('script',{type:'application/ld+json'}).textContent = JSON.stringify(meta.schema);
    document.head.appendChild(fragment);
  },[path,project]);
}
