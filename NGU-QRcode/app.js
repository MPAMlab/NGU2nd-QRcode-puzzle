/*
 * 舞萌DX / 中二节奏 登入二维码 —— 页面逻辑
 *
 * 这里只保留解密玩法本身需要的代码。原 page-script.js 里 470 KB 的
 * WebAuthn/FIDO2 代码是保存网页时被浏览器扩展（Bitwarden）注入的，
 * 和本页面无关，已去掉，避免它抛错把下面的逻辑一起带崩。
 *
 * 触发方式：连续点击二维码 39 次。
 */
(function () {
  'use strict';

  var REVEAL_CLICKS = 39;
  var count = 0;

  function init() {
    var square = document.getElementById('square');
    var sword = document.getElementById('sword');
    var blade = document.getElementById('blade');
    var handle = document.getElementById('handle');
    var expirationDiv = document.getElementById('expiration');
    var myimg = document.getElementById('myimg');
    var under = document.getElementById('under');

    if (!square || !sword || !blade || !handle || !expirationDiv || !myimg || !under) {
      return;
    }

    /*
     * 倒计时只写 #expiration-time 这一个节点。
     * 绝对不能写 #expiration 的 textContent —— 那会把它下面的
     * 「可以使用多次」一并清掉，表现就是点一下提示行就消失了。
     */
    var timeNode = document.getElementById('expiration-time');
    if (!timeNode) {
      timeNode = document.createElement('div');
      timeNode.id = 'expiration-time';
      expirationDiv.insertBefore(timeNode, expirationDiv.firstChild);
    }

    under.style.display = 'none';

    square.addEventListener('click', function () {
      count++;
      var minus = REVEAL_CLICKS - count;
      if (count === REVEAL_CLICKS) {
        square.classList.add('square');
        sword.classList.add('sword');
        blade.classList.add('blade');
        handle.classList.add('handle');
        under.classList.add('under');
        myimg.style.display = 'none';
        under.style.display = 'block';
      }
      if (minus < 0) {
        minus = 0;
      }
      timeNode.textContent = '有效期限 : 4/?? ??:??:' +
        minus.toLocaleString(undefined, { minimumIntegerDigits: 2 });
    });
  }

  /* 屏蔽 F12 / Ctrl+Shift+I / Ctrl+U / Ctrl+S 与右键菜单 */
  document.addEventListener('keydown', function (e) {
    var key = e.keyCode || e.which;
    if (key === 123) {
      e.preventDefault();
      return false;
    }
    if (e.ctrlKey && e.shiftKey && key === 73) {
      e.preventDefault();
      return false;
    }
    if (e.ctrlKey && key === 85) {
      e.preventDefault();
      return false;
    }
    if (e.ctrlKey && key === 83) {
      e.preventDefault();
      return false;
    }
  });

  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    return false;
  });

  /* 简易开发者工具检测：打开控制台时刷新页面（原页面行为） */
  (function detectDevtools() {
    var timeLimit = 50;
    var open = false;
    window.setInterval(function () {
      var startTime = new Date();
      /* eslint-disable no-debugger */
      debugger;
      if (new Date() - startTime > timeLimit) {
        if (!open) {
          window.stop();
          window.alert('禁止查看');
          window.location.reload();
        }
        open = true;
      } else {
        open = false;
      }
    }, 200);
  })();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
