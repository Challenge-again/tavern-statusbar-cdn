(function () {
  var SRC = '__SRC__';
  var mounted = false;
  // 脚本执行瞬间拿到自己所在的容器：酒馆若把内容插进消息气泡，卡片就落在气泡里；
  // 若是独立 iframe，这里就是 body。两种情况都不会跑到页面最底部。
  var SELF = document.currentScript;

  function inject(html) {
    if (mounted || !html) return;
    mounted = true;

    var host = (SELF && SELF.parentNode) || document.body || document.documentElement;
    var doc = new DOMParser().parseFromString(html, 'text/html');

    // 不复制 <html>/<body> 上的属性：这份卡没有依赖，写了反而可能覆盖酒馆自己的 class

    // 注意：head/body.children 是实时集合，adoptNode 会移动节点导致遍历跳项，必须先快照
    var headNodes = Array.prototype.slice.call(doc.head.children);
    var bodyNodes = doc.body ? Array.prototype.slice.call(doc.body.children) : [];
    var scripts = Array.prototype.slice.call(doc.querySelectorAll('script'));

    // 与原版保持一致：style/link/meta 和 #app 一起按原顺序落在 body 里，不搬去 head
    var frag = document.createDocumentFragment();
    headNodes.concat(bodyNodes).forEach(function (el) {
      if (el.tagName !== 'SCRIPT') frag.appendChild(document.adoptNode(el));
    });
    host.appendChild(frag);

    scripts.forEach(function (old) {
      var s = document.createElement('script');
      for (var j = 0; j < old.attributes.length; j++) {
        s.setAttribute(old.attributes[j].name, old.attributes[j].value);
      }
      s.textContent = old.textContent;
      host.appendChild(s);
    });
  }

  // 容器冷启动或节点抖动时自动重试，第 2 次切换 cdn.jsdelivr.net 备用节点
  function viaFetch(attempt) {
    attempt = attempt || 0;
    var url = (attempt === 1 && SRC.indexOf('testingcf.jsdelivr.net') >= 0)
      ? SRC.replace('testingcf.jsdelivr.net', 'cdn.jsdelivr.net')
      : SRC;
    fetch(url).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.text();
    }).then(function (t) {
      if (!t) throw new Error('empty');
      inject(t);
    }).catch(function () {
      if (attempt < 2) setTimeout(function () { viaFetch(attempt + 1); }, 900);
    });
  }

  __MODE__
})();
