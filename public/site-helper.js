// public/site-helper.js

(function() {
  'use strict';

  // 配置数据：展示关键词与说明卡片内容
  var CONFIG = {
    siteUrl: 'https://official-aigames.com',
    keywords: ['爱游戏体育', '体育竞技', '实时赛事', '玩家社区'],
    cards: [
      {
        title: '平台简介',
        content: '爱游戏体育是一个专注于体育赛事与竞技娱乐的在线平台，提供实时比分、赛事资讯与互动社区服务。'
      },
      {
        title: '访问说明',
        content: '请直接访问 ' + CONFIG.siteUrl + ' 即可进入首页，无需安装额外插件或注册即可浏览公开内容。'
      },
      {
        title: '关键词标签',
        content: '本站核心关键词包括：' + CONFIG.keywords.join('、') + '。'
      }
    ]
  };

  // 动态获取配置以避免引用顺序问题（调整引用）
  var siteUrl = 'https://official-aigames.com';
  var keywords = ['爱游戏体育', '体育竞技', '实时赛事', '玩家社区'];
  var cards = [
    {
      title: '平台简介',
      content: '爱游戏体育是一个专注于体育赛事与竞技娱乐的在线平台，提供实时比分、赛事资讯与互动社区服务。'
    },
    {
      title: '访问说明',
      content: '请直接访问 ' + siteUrl + ' 即可进入首页，无需安装额外插件或注册即可浏览公开内容。'
    },
    {
      title: '关键词标签',
      content: '本站核心关键词包括：' + keywords.join('、') + '。'
    }
  ];

  // 工具函数：创建DOM元素并添加类名
  function createEl(tag, className) {
    var el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    return el;
  }

  // 生成关键词徽章
  function buildBadgeContainer() {
    var badgeWrap = createEl('div', 'keyword-badges');
    var heading = createEl('h3', 'badge-heading');
    heading.textContent = '热门关键词';
    badgeWrap.appendChild(heading);

    var list = createEl('ul', 'badge-list');
    keywords.forEach(function(kw) {
      var item = createEl('li', 'badge-item');
      item.textContent = kw;
      list.appendChild(item);
    });
    badgeWrap.appendChild(list);
    return badgeWrap;
  }

  // 生成提示卡片组
  function buildCardGroup() {
    var cardGroup = createEl('div', 'info-cards');
    cards.forEach(function(cardData) {
      var card = createEl('div', 'info-card');
      var titleEl = createEl('div', 'card-title');
      titleEl.textContent = cardData.title;
      var contentEl = createEl('div', 'card-content');
      contentEl.textContent = cardData.content;
      card.appendChild(titleEl);
      card.appendChild(contentEl);
      cardGroup.appendChild(card);
    });
    return cardGroup;
  }

  // 生成访问说明区域（额外独立区块）
  function buildAccessNote() {
    var note = createEl('div', 'access-note');
    var noteTitle = createEl('p', 'note-title');
    noteTitle.textContent = '💡 访问提示';
    var noteText = createEl('p', 'note-text');
    noteText.textContent = '推荐使用最新版Chrome、Firefox或Edge浏览器访问，以获得最佳体验。';
    note.appendChild(noteTitle);
    note.appendChild(noteText);
    return note;
  }

  // 主构建函数：将所有UI模块插入页面
  function initSiteHelper() {
    if (document.getElementById('site-helper-root')) {
      return;
    }

    var root = createEl('div', 'site-helper-root');
    root.id = 'site-helper-root';

    // 添加样式
    var style = document.createElement('style');
    style.textContent = [
      '.site-helper-root { max-width: 800px; margin: 20px auto; padding: 16px; background: #f9fafb; border: 1px solid #d1d5db; border-radius: 12px; font-family: system-ui, sans-serif; }',
      '.keyword-badges { margin-bottom: 20px; }',
      '.badge-heading { font-size: 1.1rem; margin: 0 0 8px 0; color: #1f2937; }',
      '.badge-list { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }',
      '.badge-item { background: #e0e7ff; color: #3730a3; padding: 4px 12px; border-radius: 20px; font-size: 0.9rem; font-weight: 500; }',
      '.info-cards { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 16px; }',
      '.info-card { flex: 1 1 200px; background: white; border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px; }',
      '.card-title { font-weight: 600; color: #111827; margin-bottom: 4px; }',
      '.card-content { font-size: 0.95rem; color: #4b5563; }',
      '.access-note { padding: 10px 14px; background: #fef3c7; border-left: 4px solid #f59e0b; border-radius: 4px; }',
      '.note-title { margin: 0 0 4px 0; font-weight: 600; color: #92400e; }',
      '.note-text { margin: 0; color: #78350f; }'
    ].join('\n');
    root.appendChild(style);

    // 组装各个模块
    root.appendChild(buildBadgeContainer());
    root.appendChild(buildCardGroup());
    root.appendChild(buildAccessNote());

    // 插入到页面主体末尾
    var target = document.body;
    if (target) {
      target.appendChild(root);
    } else {
      document.addEventListener('DOMContentLoaded', function() {
        document.body.appendChild(root);
      });
    }
  }

  // 确保在DOM加载完成后执行
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSiteHelper);
  } else {
    initSiteHelper();
  }

})();