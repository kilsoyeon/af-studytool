(() => {
  class Toast {
    constructor() {
      // 중복 생성 방지
      const existed = document.querySelector('.toast-container');
      this.container = existed || document.createElement('div');
      this.container.className = 'toast-container';
      if (!existed) document.body.appendChild(this.container);
    }

    show(type = 'info', message = '', duration = 3000) {
      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.innerHTML = `
        <div><span class="material-symbols-outlined">${this.getIcon(type)}</span></div>
        <p>${message}</p>
        <button class="btn btn-sm btn-ghost icon-only" aria-label="닫기">
          <span class="material-symbols-outlined">close</span>
        </button>
      `;

      // pointer-events 복구
      toast.style.pointerEvents = 'auto';

      this.container.appendChild(toast);

      // 닫기 버튼
      toast.querySelector('.btn').addEventListener('click', () => this.remove(toast));

      // 자동 제거
      if (duration > 0) {
        setTimeout(() => this.remove(toast), duration);
      }
    }

    remove(el) {
      if (!el) return;
      el.classList.add('toast-exit');
      el.addEventListener('animationend', () => el.remove(), { once: true });
    }

    getIcon(type) {
      switch (type) {
        case 'success': return 'done_all';
        case 'error': return 'dangerous';
        case 'warning': return 'warning';
        default: return 'info';
      }
    }
  }

  // ✅ 전역(window)에 노출 (inline onclick에서 접근 가능)
  window.toast = new Toast();
})();
