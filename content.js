// ==========================================================================
// 🔒 PROJECT: Context Pins - Privacy-First ChatGPT Content Locker
// 🔒 LICENCE: MIT (100% Client-Side Open Source)
// 🔒 PRIVACY GUARANTEE: 
//    This extension operates ENTIRELY on the client-side using chrome.storage.local.
//    NO data is ever sent to any external server. Zero network footprints.
//    本插件纯本地运行，不含任何网络请求(fetch/ajax)，100% 数据归本，支持离线审查。
// ==========================================================================

// ====== 1. 创建并注入零贴边自适应毛玻璃侧边栏（全面融合安全盾牌与指南） ======
let sidebar = document.createElement('div');
sidebar.id = 'ai-pin-sidebar';
sidebar.className = 'glass-panel collapsed'; 
sidebar.innerHTML = `
  <div id="sidebar-toggle-handle">
    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
      <path d="M16 12V4H17V2H7V4H8V12L6 14V16H11.2V22H12.8V16H18V14L16 12Z"/>
    </svg>
    <span>已钉</span>
  </div>

  <div class="sidebar-header">
    <div class="brand-title-group">
      <span class="brand-title-main">Context Pins</span>
      <span class="brand-title-sub">智能检索</span>
    </div>
    <button id="clear-all-pins" class="glass-btn-secondary">清空当前</button>
  </div>
  
  <div class="sidebar-tips glass-tips" style="padding: 16px 20px; background: rgba(128, 128, 128, 0.03); border-bottom: 1px solid var(--glass-border); display: block;">
    <div style="font-size: 12px; font-weight: 700; color: var(--glass-text-main); margin-bottom: 8px; display: flex; align-items: center; gap: 4px;">
      <span>💡</span> 使用指南与核心技巧
    </div>
    <ul style="margin: 0; padding-left: 16px; font-size: 11.5px; color: var(--glass-text-muted); line-height: 1.7; display: flex; flex-direction: column; gap: 6px;">
      <li><strong style="color: var(--glass-text-main);">归档对话线</strong>：建议优先划选并📌钉住你<span style="background: rgba(47, 128, 237, 0.15); padding: 1px 4px; border-radius: 3px; color: #2f80ed; font-weight: 600;">自己提问的问题</span>，帮助快速锁定关键上下文。</li>
      <li><strong style="color: var(--glass-text-main);">黄金高精准</strong>：划选句子时，只需框选<span style="background: rgba(242, 201, 76, 0.15); padding: 1px 4px; border-radius: 3px; color: #f2c94c; font-weight: 600;">少量核心关键词</span>（10-20字），多维特征检索的命中率与高亮范围最为精准！</li>
    </ul>
  </div>

  <div style="margin: 14px 24px 0 12px; padding: 12px 14px; background: rgba(34, 197, 94, 0.05); border: 1px solid rgba(34, 197, 94, 0.2); border-radius: 12px; display: flex; align-items: flex-start; gap: 10px;">
    <svg viewBox="0 0 24 24" width="16" height="16" fill="#22c55e" style="flex-shrink: 0; margin-top: 2px;">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
    <div style="display: flex; flex-direction: column; gap: 3px;">
      <span style="font-size: 11.5px; font-weight: 700; color: #22c55e; letter-spacing: -0.2px;">本地沙盒保护已激活</span>
      <span style="font-size: 10.5px; color: var(--glass-text-muted); line-height: 1.4; font-weight: 400;">当前会话的所有指纹数据均通过本地引擎存储于您个人本机的浏览器安全沙盒中，绝不上传任何服务器。</span>
    </div>
  </div>
  
  <div id="pins-container"></div>
`;
document.body.appendChild(sidebar);

function getCurrentChatId() {
  const urlParts = window.location.pathname.split('/');
  const cIndex = urlParts.indexOf('c');
  if (cIndex !== -1 && urlParts[cIndex + 1]) return urlParts[cIndex + 1];
  return "default-global-session";
}

let lastObservedChatId = getCurrentChatId();

// 侧边栏折叠交互（稳如磐石，去除多余盲检逻辑，绝不乱晃）
let sidebarTimeout = null;
sidebar.addEventListener('mouseenter', () => {
  if (sidebarTimeout) clearTimeout(sidebarTimeout);
  sidebar.classList.remove('collapsed');
});
sidebar.addEventListener('mouseleave', () => {
  if (sidebarTimeout) clearTimeout(sidebarTimeout);
  sidebarTimeout = setTimeout(() => { sidebar.classList.add('collapsed'); }, 250);
});

// 清空当前会话卡片
document.getElementById('clear-all-pins').addEventListener('click', () => {
  const currentId = getCurrentChatId();
  const container = document.getElementById('pins-container');
  const currentCards = container.querySelectorAll(`[data-chat-id="${currentId}"]`);
  currentCards.forEach(card => card.remove());

  chrome.storage.local.get({ pinnedPins: [] }, (result) => {
    let updatedPins = result.pinnedPins.filter(pin => pin.chatId !== currentId);
    chrome.storage.local.set({ pinnedPins: updatedPins });
  });
});

// ====== 2. 创建并注入【水晶毛玻璃悬浮图标】 ======
let floatBtn = document.createElement('button');
floatBtn.id = 'ai-float-pin-btn';
floatBtn.className = 'glass-float-btn'; 
floatBtn.innerHTML = `
  <svg class="pin-icon" viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
    <path d="M16 12V4H17V2H7V4H8V12L6 14V16H11.2V22H12.8V16H18V14L16 12Z"/>
  </svg>
  <span>钉住位置</span>
`;
document.body.appendChild(floatBtn);

let currentSelectedText = "";
let textContextFingerprint = { prefix: "", suffix: "", blockIndex: 0 };

document.addEventListener('mouseup', (e) => {
  setTimeout(() => {
    const selection = window.getSelection();
    const selectedText = selection.toString().trim();
    
    if (e.target.id === 'ai-float-pin-btn' || e.target.closest('#ai-float-pin-btn')) return;

    if (!selectedText || selectedText.length < 2) {
      floatBtn.classList.remove('show');
      return;
    }

    currentSelectedText = selectedText;

    // 提取多维空间指纹特征
    try {
      const anchorNode = selection.anchorNode;
      const fullParentText = anchorNode.parentNode.innerText || "";
      const textPos = fullParentText.indexOf(selectedText);
      
      textContextFingerprint.prefix = textPos > 0 ? fullParentText.slice(Math.max(0, textPos - 10), textPos).trim() : "";
      textContextFingerprint.suffix = textPos !== -1 ? fullParentText.slice(textPos + selectedText.length, textPos + selectedText.length + 10).trim() : "";
      
      // 捕获所处的 ChatGPT 原生对话大楼层
      let parentBox = anchorNode.parentNode.closest('.markdown') || anchorNode.parentNode.closest('[data-testid^="conversation-turn"]') || anchorNode.parentNode;
      const allBoxes = Array.from(document.querySelectorAll('.markdown, [data-testid^="conversation-turn"]'));
      textContextFingerprint.blockIndex = allBoxes.indexOf(parentBox) !== -1 ? allBoxes.indexOf(parentBox) : 0;
    } catch (err) {
      console.warn("Client fingerprint overflow ignored.", err);
    }

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    floatBtn.style.left = `${rect.left + window.scrollX + (rect.width / 2) - 50}px`;
    floatBtn.style.top = `${rect.top + window.scrollY - 42}px`; 
    floatBtn.classList.add('show'); 
  }, 50);
});

document.addEventListener('mousedown', (e) => {
  if (e.target.id !== 'ai-float-pin-btn' && !e.target.closest('#ai-float-pin-btn')) {
    floatBtn.classList.remove('show');
  }
});

// ====== 3. 悬浮按钮点击：本地打包入库 ======
floatBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!currentSelectedText) return;

  let cleanText = currentSelectedText.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
  let displayTitle = currentSelectedText.slice(0, 35) + (currentSelectedText.length > 35 ? '...' : '');
  const activeChatId = getCurrentChatId();

  const fingerprintId = `client-fp-${Date.now()}`;
  const fingerprintData = {
    fullText: cleanText,
    prefix: textContextFingerprint.prefix,
    suffix: textContextFingerprint.suffix,
    blockIndex: textContextFingerprint.blockIndex
  };

  addPinToSidebar(displayTitle, fingerprintId, fingerprintData, activeChatId);
  savePinToStorage(displayTitle, fingerprintId, fingerprintData, activeChatId);

  floatBtn.classList.remove('show');
  window.getSelection().removeAllRanges();
});

// 🔒 纯本地 Client-Side 存储驱动，绝无联网外泄
function savePinToStorage(text, fingerprintId, fingerprintData, chatId) {
  chrome.storage.local.get({ pinnedPins: [] }, (result) => {
    let allPins = result.pinnedPins;
    allPins.push({ text, fingerprintId, fingerprintData, chatId, timestamp: Date.now() });
    chrome.storage.local.set({ pinnedPins: allPins });
  });
}

function removePinFromStorage(fingerprintId) {
  chrome.storage.local.get({ pinnedPins: [] }, (result) => {
    let updatedPins = result.pinnedPins.filter(pin => pin.fingerprintId !== fingerprintId);
    chrome.storage.local.set({ pinnedPins: updatedPins });
  });
}

function loadPinsFromStorage() {
  chrome.storage.local.get({ pinnedPins: [] }, (result) => {
    document.getElementById('pins-container').innerHTML = '';
    const sortedPins = result.pinnedPins.sort((a, b) => a.timestamp - b.timestamp);
    sortedPins.forEach(pin => {
      addPinToSidebar(pin.text, pin.fingerprintId, pin.fingerprintData, pin.chatId);
    });
  });
}

// ====== 4. 像素级叶子节点搜寻器（双轨高精正向匹配） ======
function addPinToSidebar(questionText, fingerprintId, fingerprintData, belongsToChatId) {
  const container = document.getElementById('pins-container');
  
  const existingCards = container.querySelectorAll('.glass-card');
  for (let card of existingCards) {
    if (card.querySelector('.card-text').innerText === questionText && card.getAttribute('data-chat-id') === belongsToChatId) return;
  }

  const card = document.createElement('div');
  card.className = 'glass-card'; 
  card.setAttribute('data-chat-id', belongsToChatId);
  card.innerHTML = `
    <div class="card-accent"></div>
    <div class="card-text">${questionText}</div>
    <button class="glass-card-delete" title="删除此条记录">
      <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
      </svg>
    </button>
  `;

  card.addEventListener('click', (e) => {
    if (e.target.closest('.glass-card-delete')) return;
    
    let targetNode = null;
    const searchKeyword = fingerprintData.fullText.slice(0, 15);

    // 优先锁定对应的对话大楼层，防止被其他行或干扰项误杀
    const chatBoxes = document.querySelectorAll('.markdown, [data-testid^="conversation-turn"]');
    let targetBox = chatBoxes[fingerprintData.blockIndex] || chatBoxes[chatBoxes.length - 1];
    
    if (targetBox) {
      const subElements = targetBox.querySelectorAll('td, th, p, li, code, span, strong, h1, h2, h3, a');
      for (let i = 0; i < subElements.length; i++) {
        const el = subElements[i];
        const elText = el.innerText ? el.innerText.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim() : '';
        
        if (elText && elText.includes(searchKeyword)) {
          if (fingerprintData.prefix && elText.includes(fingerprintData.prefix)) {
            targetNode = el;
            break;
          }
          if (el.children.length === 0) {
            targetNode = el;
            break;
          }
          targetNode = el;
        }
      }
    }

    // 全局正向扫描兜底机制
    if (!targetNode) {
      const allScannable = document.querySelectorAll('.markdown td, .markdown p, .markdown li, .markdown code, .markdown span, .markdown strong, .markdown h1, .markdown h2, .markdown h3');
      for (let i = 0; i < allScannable.length; i++) {
        const el = allScannable[i];
        const elText = el.innerText ? el.innerText.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim() : '';
        if (elText && elText.includes(searchKeyword)) {
          targetNode = el;
          break;
        }
      }
    }

    if (!targetNode && targetBox) {
      targetNode = targetBox;
    }

    // 丝滑阻尼滚动至屏幕中央，并赋予霓虹呼吸灯高亮
    if (targetNode) {
      targetNode.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      targetNode.style.transition = 'all 0.4s ease';
      targetNode.style.backgroundColor = 'rgba(242, 201, 76, 0.25)'; 
      targetNode.style.outline = '2px solid rgba(242, 201, 76, 0.8)';
      targetNode.style.outlineOffset = '2px';
      targetNode.style.borderRadius = '4px';
      
      setTimeout(() => { 
        targetNode.style.backgroundColor = ''; 
        targetNode.style.outline = 'none';
      }, 1500);
    }
  });

  // 单条数据本地擦除
  const deleteBtn = card.querySelector('.glass-card-delete');
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation(); 
    removePinFromStorage(fingerprintId);
    card.style.opacity = '0';
    card.style.transform = 'scale(0.9) translateX(20px)';
    card.style.transition = 'all 0.3s ease';
    setTimeout(() => { card.remove(); }, 300);
  });

  container.insertBefore(card, container.firstChild);
  filterCardsBySession();
}

function filterCardsBySession() {
  const currentId = getCurrentChatId();
  const allCards = document.querySelectorAll('#pins-container .glass-card');
  allCards.forEach(card => {
    if (card.getAttribute('data-chat-id') === currentId) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

loadPinsFromStorage();

// 严格监听单页异步路由变化，实现多会话秒级隔离洗牌
const observer = new MutationObserver(() => {
  const currentChatId = getCurrentChatId();
  if (currentChatId !== lastObservedChatId) {
    lastObservedChatId = currentChatId;
    filterCardsBySession();
  }
});
observer.observe(document.body, { childList: true, subtree: true });