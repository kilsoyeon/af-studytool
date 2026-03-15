// ========================= Dropdown (안전 가드) =========================
(function () {
  document.addEventListener('click', (e) => {
    const allDropdowns = document.querySelectorAll('.dropdown');
    allDropdowns.forEach((item) => {
      const button = item.querySelector('.dropdown-btn');
      const menu = item.querySelector('.dropdown-menu');
      if (!button || !menu) return; // ✅ 가드

      if (button.contains(e.target)) {
        const isActive = menu.classList.contains('active');
        menu.classList.toggle('active', !isActive);
        button.classList.toggle('active', !isActive);
        if (!isActive) adjustDropdownPosition(item, button, menu);
      } else {
        menu.classList.remove('active');
        button.classList.remove('active');
      }
    });
  });

  function adjustDropdownPosition(dropdown, button, menu) {
    if (!button || !menu) return; // ✅ 가드
    menu.classList.remove('position-left', 'position-right', 'position-top');

    const buttonRect = button.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const buttonCenter = buttonRect.left + (buttonRect.width / 2);
    const isButtonOnLeft = buttonCenter < viewportWidth / 2;

    if (isButtonOnLeft) {
      menu.classList.add('position-left');
    } // else 기본 right 정렬이라고 가정

    const spaceBelow = viewportHeight - menuRect.bottom;
    const spaceAbove = buttonRect.top;
    if (spaceBelow < 0 && spaceAbove >= menuRect.height) {
      menu.classList.add('position-top');
    }
  }

  const recalc = () => {
    document.querySelectorAll('.dropdown-menu.active').forEach(menu => {
      const dropdown = menu.closest('.dropdown');
      const button = dropdown?.querySelector('.dropdown-btn');
      if (dropdown && button) adjustDropdownPosition(dropdown, button, menu);
    });
  };
  window.addEventListener('scroll', recalc, true);
  window.addEventListener('resize', recalc);
})();


// ========================= LNB Menu (변경 없음) =========================
class LNBMenu {
  constructor() { this.init(); }
  init() { this.bindEvents(); }

  bindEvents() {
    const normalItems = document.querySelectorAll('.lnb-item:not(.expandable)');
    normalItems.forEach(item => {
      const link = item.querySelector(':scope > a');
      if (link) link.addEventListener('click', (e) => {
        if (!link.getAttribute('href') || link.getAttribute('href') === '#') e.preventDefault();
        this.setActiveMenu(item);
      });
    });

    const expandableItems = document.querySelectorAll('.lnb-item.expandable');
    expandableItems.forEach(item => {
      const link = item.querySelector(':scope > a');
      if (link) link.addEventListener('click', (e) => {
        if (!link.getAttribute('href') || link.getAttribute('href') === '#') e.preventDefault();
        this.toggleSubmenu(item);
      });
    });

    const subLinks = document.querySelectorAll('.lnb-subitem a');
    subLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        if (!link.getAttribute('href') || link.getAttribute('href') === '#') e.preventDefault();
        this.setActiveSubMenu(link);
      });
    });
  }

  setActiveMenu(item) {
    document.querySelectorAll('.lnb-item').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.lnb-subitem').forEach(el => el.classList.remove('active'));
    item.classList.add('active');
    document.querySelectorAll('.lnb-item.expanded').forEach(el => el.classList.remove('expanded'));
  }

  toggleSubmenu(item) {
    item.classList.toggle('expanded');
  }

  setActiveSubMenu(link) {
    document.querySelectorAll('.lnb-item:not(.expandable), .lnb-item.expandable').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.lnb-subitem').forEach(el => el.classList.remove('active'));

    const subItem = link.closest('.lnb-subitem');
    if (subItem) subItem.classList.add('active');

    const parentMenu = link.closest('.lnb-item.expandable');
    if (parentMenu) parentMenu.classList.add('active');
  }
}
document.addEventListener('DOMContentLoaded', () => { new LNBMenu(); });


// ========================= Tabs (페이지에 있을 때만) =========================
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tab-container").forEach((container) => {
    const tabs = container.querySelectorAll(".tab-btn");
    const contents = container.querySelectorAll(".tab-content");
    if (!tabs.length) return; // ✅ 가드

    const activeTab = container.querySelector(".tab-btn.active");
    const first = activeTab || tabs[0];
    first.classList.add("active");
    contents.forEach((c) => (c.hidden = c.dataset.tab !== first.dataset.tab));

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const target = tab.dataset.tab;
        contents.forEach((c) => { c.hidden = c.dataset.tab !== target; });
      });
    });
  });
});


// ========================= Tooltip (페이지에 있을 때만) =========================
document.addEventListener("DOMContentLoaded", () => {
  const tooltipBtns = document.querySelectorAll("[data-tooltip]");
  if (!tooltipBtns.length) return; // ✅ 가드

  let tooltip;
  tooltipBtns.forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      document.querySelectorAll(".custom-tooltip").forEach((el) => el.remove());
      tooltip = document.createElement("div");
      tooltip.className = "custom-tooltip";
      tooltip.innerHTML = btn.dataset.tooltip;
      document.body.appendChild(tooltip);

      const rect = btn.getBoundingClientRect();
      const tooltipRect = tooltip.getBoundingClientRect();
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const scrollX = window.scrollX || document.documentElement.scrollLeft;

      tooltip.style.top = `${rect.top + scrollY - tooltipRect.height - 10}px`;
      tooltip.style.left = `${rect.left + scrollX + rect.width / 2 - tooltipRect.width / 2}px`;
      tooltip.classList.add("show");
    });

    btn.addEventListener("mouseleave", () => {
      if (tooltip) { tooltip.classList.remove("show"); setTimeout(() => tooltip?.remove(), 200); }
    });
  });
});


// ========================= Modal (페이지에 있을 때만) =========================
document.addEventListener("DOMContentLoaded", () => {
  const openBtns = document.querySelectorAll(".btn-open-modal");
  const modals = document.querySelectorAll(".modal");
  if (!openBtns.length && !modals.length) return; // ✅ 가드

  openBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.modal;
      const modal = document.getElementById(targetId);
      if (modal) modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  modals.forEach((modal) => {
    const closeBtn = modal.querySelector(".modal-close");
    const overlay = modal.querySelector(".modal-overlay");
    const closeModal = () => { modal.hidden = true; document.body.style.overflow = ""; };
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (overlay) overlay.addEventListener("click", closeModal);
  });
});


// ========================= 이미지 썸네일 캐러셀 (있을 때만) =========================
(function () {
  const mainImage = document.getElementById('mainImage');
  const thumbnailWrapper = document.querySelector('.thumbnail-wrapper');
  const thumbnailItems = document.querySelectorAll('.thumbnail-item');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!mainImage || !thumbnailWrapper || !thumbnailItems.length || !prevBtn || !nextBtn) return; // ✅ 가드

  let currentIndex = 0;
  const itemWidth = 128;

  thumbnailItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      thumbnailItems.forEach(t => t.classList.remove('active'));
      item.classList.add('active');
      const imgSrc = item.querySelector('img')?.src;
      if (imgSrc) mainImage.src = imgSrc;
      currentIndex = index;
    });
  });

  prevBtn.addEventListener('click', () => { if (currentIndex > 0) { currentIndex--; updateCarousel(); } });
  nextBtn.addEventListener('click', () => { if (currentIndex < thumbnailItems.length - 1) { currentIndex++; updateCarousel(); } });

  function updateCarousel() {
    const maxScroll = Math.max(0, (thumbnailItems.length - 4) * itemWidth);
    const scrollAmount = Math.min(currentIndex * itemWidth, maxScroll);
    thumbnailWrapper.style.transform = `translateX(-${scrollAmount}px)`;
  }
})();


// ========================= 파일 업로드(드롭존) (있을 때만) =========================
(function () {
  const dropZone = document.getElementById('dropZone');
  const fileInput = document.getElementById('fileInput');
  const fileList = document.getElementById('fileList');
  if (!dropZone || !fileInput || !fileList) return; // ✅ 가드

  let uploadedFiles = [];

  dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
  dropZone.addEventListener('dragleave', () => { dropZone.classList.remove('drag-over'); });
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault(); dropZone.classList.remove('drag-over');
    handleFiles(Array.from(e.dataTransfer.files));
  });
  fileInput.addEventListener('change', (e) => {
    handleFiles(Array.from(e.target.files)); fileInput.value = '';
  });
  dropZone.addEventListener('click', () => fileInput.click());

  function handleFiles(files) { files.forEach(file => { uploadedFiles.push(file); addFileToList(file); }); }
  function addFileToList(file) {
    const fileItem = document.createElement('div'); fileItem.className = 'file-item';
    const fileSize = formatFileSize(file.size);
    fileItem.innerHTML = `
      <div class="file-info">
        <div class="file-name">${file.name}</div>
        <div class="file-size">${fileSize}</div>
      </div>
      <div class="file-actions">
        <button class="btn btn-xs btn-gray" data-remove="${file.name}">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>`;
    fileList.appendChild(fileItem);
  }
  function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024, sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }
  fileList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove]');
    if (!btn) return;
    const name = btn.getAttribute('data-remove');
    btn.closest('.file-item')?.remove();
    uploadedFiles = uploadedFiles.filter(f => f.name !== name);
  });
})();


// ========================= 커스텀 form-select (여러 개/동적 생성 OK) =========================
(function () {
  const rootSel = '.form-select';
  const openClass = 'open';

  // ✅ 초기 표시값 세팅 (페이지 로드/동적 추가 시 호출)
  function initFormSelect(root) {
    const selected = root.querySelector('.selected');
    const options = root.querySelector('.options');
    const valueEl = root.querySelector('.selected-value');
    if (!selected || !options || !valueEl) return;

    // tabindex 보장
    if (!selected.hasAttribute('tabindex')) selected.setAttribute('tabindex', '0');

    // selected-value의 텍스트를 placeholder로 저장
    const placeholderText = valueEl.textContent.trim() || '선택하세요';
    root.dataset.placeholder = placeholderText;
    if (!root.dataset.value) root.dataset.value = '';

    // ✅ option-title 자동 추가 ❌ → 제거
    // (option-title은 HTML에 직접 넣은 경우만 표시됨)

    // 고유 ID 부여
    if (!root.dataset.selectId) {
      root.dataset.selectId = `fs-${Math.random().toString(36).slice(2)}`;
    }
  }

  // ✅ 최초 초기화
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll(rootSel).forEach(initFormSelect);
  });

  // ✅ 열기/닫기 (selected 클릭)
  document.addEventListener('click', (e) => {
    const selected = e.target.closest(`${rootSel} .selected`);
    if (!selected) return;

    const root = selected.closest(rootSel);
    const options = root.querySelector('.options');
    if (!root || !options) return;

    // 다른 열린 셀렉트 닫기
    document.querySelectorAll(`${rootSel}.${openClass}`).forEach(el => {
      if (el !== root) {
        el.classList.remove(openClass);
        const oldOpts = document.querySelector(`.options[data-owner-id="${el.dataset.selectId}"]`);
        if (oldOpts && document.body.contains(oldOpts)) {
          el.appendChild(oldOpts);
          oldOpts.removeAttribute('style');
          oldOpts.removeAttribute('data-owner-id');
        }
      }
    });

    const isOpen = root.classList.contains(openClass);
    if (!isOpen) {
      root.classList.add(openClass);

      // ✅ body로 이동 + 위치 계산
      const rect = selected.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const spaceBelow = viewportHeight - rect.bottom;
      const spaceAbove = rect.top;

      options.dataset.ownerId = root.dataset.selectId;
      document.body.appendChild(options);

      // 기본 아래로 표시
      let top = rect.bottom + window.scrollY;
      let direction = 'down';

      // 아래 공간이 부족하면 위로 표시
      const optionsHeight = Math.min(options.scrollHeight, 200);
      if (spaceBelow < optionsHeight && spaceAbove > spaceBelow) {
        top = rect.top + window.scrollY - optionsHeight - 8;
        direction = 'up';
      }

      Object.assign(options.style, {
        position: 'absolute',
        top: `${top}px`,
        left: `${rect.left + window.scrollX}px`,
        minWidth: `${rect.width}px`,
        zIndex: 999999,
        display: 'block',
      });

      options.dataset.direction = direction;

    } else {
      // 닫기 + 원위치 복귀
      root.classList.remove(openClass);
      root.appendChild(options);
      options.removeAttribute('style');
      options.removeAttribute('data-owner-id');
    }

    e.stopPropagation();
  });

  // ✅ 옵션 선택 (body 이동 후에도 작동)
  document.addEventListener('click', (e) => {
    const option = e.target.closest('.options .option');
    if (!option) return;

    const menu = option.closest('.options');
    const ownerId = menu?.dataset.ownerId;
    const root = ownerId ? document.querySelector(`${rootSel}[data-select-id="${ownerId}"]`) : null;
    if (!root) return;

    const valueEl = root.querySelector('.selected-value');
    if (!valueEl) return;

    const text = option.textContent.trim();
    const value = option.dataset.value ?? text;

    // 값 반영
    valueEl.textContent = text;
    root.dataset.value = value;

    // active 처리
    menu.querySelectorAll('.option').forEach(o => o.classList.remove('active'));
    option.classList.add('active');

    // 닫기 + 복귀
    root.classList.remove(openClass);
    root.appendChild(menu);
    menu.removeAttribute('style');
    menu.removeAttribute('data-owner-id');
    delete menu.dataset.direction;

    // 이벤트 발생 (외부 감지용)
    root.dispatchEvent(new CustomEvent('formSelectChange', {
      bubbles: true,
      detail: { value, label: text }
    }));
  });

  // ✅ 외부 클릭 시 닫기 + 복귀
  document.addEventListener('click', (e) => {
    document.querySelectorAll(`${rootSel}.${openClass}`).forEach(root => {
      const selectId = root.dataset.selectId;
      const options = document.querySelector(`.options[data-owner-id="${selectId}"]`);
      if (options && !options.contains(e.target) && !root.contains(e.target)) {
        root.classList.remove(openClass);
        root.appendChild(options);
        options.removeAttribute('style');
        options.removeAttribute('data-owner-id');
        delete options.dataset.direction;
      }
    });
  });

  // ✅ 키보드 접근
  document.addEventListener('keydown', (e) => {
    const selected = e.target.closest(`${rootSel} .selected`);
    if (!selected) return;
    const root = selected.closest(rootSel);
    const selectId = root.dataset.selectId;
    const options = document.querySelector(`.options[data-owner-id="${selectId}"]`) || root.querySelector('.options');
    if (!options) return;

    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      selected.click();
    } else if (e.key === 'Escape') {
      root.classList.remove(openClass);
      if (document.body.contains(options)) {
        root.appendChild(options);
        options.removeAttribute('style');
        options.removeAttribute('data-owner-id');
      }
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const arr = [...options.querySelectorAll('.option')];
      let idx = arr.findIndex(li => li.classList.contains('active'));
      idx = e.key === 'ArrowDown'
        ? Math.min(idx + 1, arr.length - 1)
        : Math.max(idx - 1, 0);
      arr.forEach(li => li.classList.remove('active'));
      arr[idx].classList.add('active');
      arr[idx].scrollIntoView({ block: 'nearest' });

      const text = arr[idx].textContent.trim();
      const value = arr[idx].dataset.value ?? text;
      root.querySelector('.selected-value').textContent = text;
      root.dataset.value = value;
    }
  });

  // ✅ 외부에서 동적 추가 시 초기화용
  window.FormSelectInit = function (container = document) {
    container.querySelectorAll?.(rootSel).forEach(initFormSelect);
  };
})();



// ========================= Popover (click-position aware) =========================
(() => {
  const ACTIVE = 'active';
  let outsideHandler = null;

  // 팝오버 열기
  window.openPopover = function (event, popoverId) {
    event.preventDefault();
    event.stopPropagation();

    const overlay = document.getElementById(popoverId);
    if (!overlay) return console.warn('openPopover: overlay not found:', popoverId);
    const container = overlay.querySelector('.popover-container');
    if (!container) return console.warn('openPopover: .popover-container not found');

    overlay.classList.add(ACTIVE);
    container.style.position = 'fixed';
    container.style.display = 'block';
    container.style.opacity = '0'; // 위치 계산 전 보이지 않게

    // 화면 사이즈, 클릭 위치
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const clickX = event.clientX;
    const clickY = event.clientY;
    const margin = 10; // 최소 여백

    // 미리 렌더링된 popover의 크기 측정
    const rect = container.getBoundingClientRect();
    const w = rect.width || container.offsetWidth;
    const h = rect.height || container.offsetHeight;

    // 기본 위치 (클릭 오른쪽 아래)
    let left = clickX + 12;
    let top = clickY + 12;

    // ---- 좌/우 위치 계산 ----
    if (clickX + w + margin > vw) {
      // 오른쪽 공간 부족 → 왼쪽으로 붙이기
      left = clickX - w - 12;
    }
    if (left < margin) left = margin;

    // ---- 상/하 위치 계산 ----
    if (clickY + h + margin > vh) {
      // 아래 공간 부족 → 위로 표시
      top = clickY - h - 12;
    }
    if (top < margin) top = margin;

    // 최종 위치 적용
    container.style.left = left + 'px';
    container.style.top = top + 'px';
    container.style.opacity = '1';

    // 바깥 클릭 시 닫기
    if (outsideHandler) document.removeEventListener('click', outsideHandler, true);
    outsideHandler = (e) => {
      if (!overlay.contains(e.target)) {
        window.closePopover(popoverId);
      }
    };
    // 현재 클릭과 충돌 방지
    setTimeout(() => document.addEventListener('click', outsideHandler, true), 0);
  };

  // 팝오버 닫기
  window.closePopover = function (popoverId) {
    const overlay = document.getElementById(popoverId);
    if (!overlay) return;
    overlay.classList.remove(ACTIVE);
    const container = overlay.querySelector('.popover-container');
    if (container) {
      container.style.display = '';
      container.style.opacity = '';
    }
    if (outsideHandler) {
      document.removeEventListener('click', outsideHandler, true);
      outsideHandler = null;
    }
  };

  // ESC로 닫기
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.popover-overlay.' + ACTIVE).forEach(el => {
        window.closePopover(el.id);
      });
    }
  });
})();



//==============================================================================DATE PICKER

class DatePicker {
            constructor(inputId, containerId, isRange = false) {
                this.input = document.getElementById(inputId);
                this.container = document.getElementById(containerId);

                // ✅ 요소가 없으면 초기화 중단
        if (!this.input || !this.container) {
            console.warn(`DatePicker: 요소를 찾을 수 없습니다. (${inputId}, ${containerId})`);
            return;
        }
        
                this.isRange = isRange;
                this.currentDate = new Date();
                this.selectedDate = null;
                this.startDate = null;
                this.endDate = null;
                this.hoverDate = null;
                
                this.init();
            }

            init() {
                this.input.addEventListener('click', () => this.toggle());
                document.addEventListener('click', (e) => this.handleOutsideClick(e));
                
                // 스크롤 및 리사이즈시 위치 재계산
                window.addEventListener('scroll', () => {
                    if (!this.container.classList.contains('hidden')) {
                        this.calculatePosition();
                    }
                }, true);
                
                window.addEventListener('resize', () => {
                    if (!this.container.classList.contains('hidden')) {
                        this.calculatePosition();
                    }
                });
                
                this.render();
            }

            toggle() {
                if (this.container.classList.contains('hidden')) {
                    this.show();
                } else {
                    this.hide();
                }
            }

            show() {
                this.container.classList.remove('hidden');
                this.container.classList.add('calendar-enter');
                this.render();
                
                // 위치 계산
                this.calculatePosition();
            }

            calculatePosition() {
                const inputRect = this.input.getBoundingClientRect();
                const calendarWidth = 320; // w-80 = 320px
                const calendarHeight = 325; // 대략적인 캘린더 높이
                const gap = 8; // 간격
                
                const viewportWidth = window.innerWidth;
                const viewportHeight = window.innerHeight;
                
                let top, left;
                
                // 세로 위치 계산 (위 or 아래)
                const spaceBelow = viewportHeight - inputRect.bottom;
                const spaceAbove = inputRect.top;
                
                if (spaceBelow >= calendarHeight + gap) {
                    // 아래에 공간이 충분함
                    top = inputRect.bottom + gap;
                } else if (spaceAbove >= calendarHeight + gap) {
                    // 위에 공간이 충분함
                    top = inputRect.top - calendarHeight - gap;
                } else {
                    // 둘 다 부족하면 더 넓은 쪽에 배치
                    if (spaceBelow > spaceAbove) {
                        top = inputRect.bottom + gap;
                    } else {
                        top = Math.max(gap, inputRect.top - calendarHeight - gap);
                    }
                }
                
                // 가로 위치 계산 (좌 or 우)
                const spaceRight = viewportWidth - inputRect.left;
                const spaceLeft = inputRect.right;
                
                if (spaceRight >= calendarWidth) {
                    // 오른쪽에 공간이 충분함 (input 왼쪽 정렬)
                    left = inputRect.left;
                } else if (spaceLeft >= calendarWidth) {
                    // 왼쪽에 공간이 충분함 (input 오른쪽 정렬)
                    left = inputRect.right - calendarWidth;
                } else {
                    // 둘 다 부족하면 최대한 보이도록
                    left = Math.max(gap, Math.min(inputRect.left, viewportWidth - calendarWidth - gap));
                }
                
                // 최종 위치 적용
                this.container.style.top = `${top}px`;
                this.container.style.left = `${left}px`;
            }

            hide() {
                this.container.classList.add('hidden');
            }

            handleOutsideClick(e) {
                // 날짜 셀이나 버튼 클릭은 무시
                if (e.target.closest('.date-cell') || e.target.closest('button')) {
                    return;
                }
                if (!this.input.contains(e.target) && !this.container.contains(e.target)) {
                    this.hide();
                }
            }

            getMonthName(month) {
                const months = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
                return months[month];
            }

            getDayName(day) {
                const days = ['일', '월', '화', '수', '목', '금', '토'];
                return days[day];
            }

            getDaysInMonth(year, month) {
                return new Date(year, month + 1, 0).getDate();
            }

            getFirstDayOfMonth(year, month) {
                return new Date(year, month, 1).getDay();
            }

            formatDate(date) {
                if (!date) return '';
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const day = String(date.getDate()).padStart(2, '0');
                return `${year}-${month}-${day}`;
            }

            isDateInRange(date, start, end) {
                if (!start || !end) return false;
                const time = date.getTime();
                return time >= start.getTime() && time <= end.getTime();
            }

            isSameDate(date1, date2) {
                if (!date1 || !date2) return false;
                return date1.getFullYear() === date2.getFullYear() &&
                       date1.getMonth() === date2.getMonth() &&
                       date1.getDate() === date2.getDate();
            }

            prevMonth() {
                this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                this.render();
            }

            nextMonth() {
                this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                this.render();
            }

            selectDate(date) {
                if (this.isRange) {
                    // 시작 날짜와 끝 날짜가 모두 있으면 새로 시작
                    if (!this.startDate || (this.startDate && this.endDate)) {
                        this.startDate = date;
                        this.endDate = null;
                        this.input.value = `${this.formatDate(this.startDate)} ~ `;
                        this.render();
                    } else {
                        // 끝 날짜 선택
                        if (date < this.startDate) {
                            this.endDate = this.startDate;
                            this.startDate = date;
                        } else {
                            this.endDate = date;
                        }
                        this.input.value = `${this.formatDate(this.startDate)} ~ ${this.formatDate(this.endDate)}`;
                        this.updateDisplay();
                        // 끝 날짜까지 선택되면 즉시 닫기
                        this.hide();
                    }
                } else {
                    // Single date 모드
                    this.selectedDate = date;
                    this.input.value = this.formatDate(date);
                    this.updateDisplay();
                    // 즉시 닫기
                    this.hide();
                }
            }

            updateDisplay() {
                if (this.isRange) {
                    const display = document.getElementById('displayRange');
                    if (display) {
                        if (this.startDate && this.endDate) {
                            display.textContent = `${this.formatDate(this.startDate)} ~ ${this.formatDate(this.endDate)}`;
                        } else {
                            display.textContent = '-';
                        }
                    }
                } else {
                    const display = document.getElementById('displaySingle');
                    if (display) {
                        display.textContent = this.selectedDate ? this.formatDate(this.selectedDate) : '-';
                    }
                }
            }

            render() {
                const year = this.currentDate.getFullYear();
                const month = this.currentDate.getMonth();
                const daysInMonth = this.getDaysInMonth(year, month);
                const firstDay = this.getFirstDayOfMonth(year, month);
                const today = new Date();

                let html = `
                    <div class="bg-white rounded-md shadow-lg p-4 w-80">
                        <div class="flex items-center justify-between mb-4">
                            <button onclick="event.stopPropagation(); window.datePickers['${this.input.id}'].prevMonth()" 
                                class="btn icon-only btn-gray btn-sm">
                                <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                                </svg>
                            </button>
                            <div class="font-semibold text-gray-800">
                                ${year}년 ${this.getMonthName(month)}
                            </div>
                            <button onclick="event.stopPropagation(); window.datePickers['${this.input.id}'].nextMonth()" 
                                class="btn icon-only btn-gray btn-sm">
                                <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                </svg>
                            </button>
                        </div>

                        <div class="grid grid-cols-7 gap-1 mb-2">
                            ${[0, 1, 2, 3, 4, 5, 6].map(day => `
                                <div class="text-center text-xs font-medium text-gray-500 py-2">
                                    ${this.getDayName(day)}
                                </div>
                            `).join('')}
                        </div>

                        <div class="grid grid-cols-7 gap-1">
                `;

                // Empty cells before first day
                for (let i = 0; i < firstDay; i++) {
                    html += '<div class="p-2"></div>';
                }

                // Days of the month
                for (let day = 1; day <= daysInMonth; day++) {
                    const date = new Date(year, month, day);
                    const isToday = this.isSameDate(date, today);
                    const isSelected = this.isRange ? 
                        (this.isSameDate(date, this.startDate) || this.isSameDate(date, this.endDate)) :
                        this.isSameDate(date, this.selectedDate);
                    const isInRange = this.isRange && this.isDateInRange(date, this.startDate, this.endDate);

                    let classes = 'date-cell p-2 text-center text-sm rounded-md cursor-pointer';
                    
                    if (isSelected) {
                        classes += ' bg-gray-800 text-white font-semibold';
                    } else if (isInRange) {
                        classes += ' in-range text-gray-900 bg-orange-50';
                    } else if (isToday) {
                        classes += ' border-2 border-gray-800 text-gray-900 font-bold';
                    } else {
                        classes += ' text-gray-800 hover:bg-gray-100';
                    }

                    html += `
                        <div class="${classes}" 
                             onclick="event.stopPropagation(); window.datePickers['${this.input.id}'].selectDate(new Date(${year}, ${month}, ${day}))">
                            ${day}
                        </div>
                    `;
                }

                html += `
                        </div>
                    </div>
                `;

                this.container.innerHTML = html;
            }
        }

        // Initialize datepickers
        window.datePickers = {};
          window.addEventListener('DOMContentLoaded', () => {
              if (document.getElementById('singleDate')) {
                  window.datePickers['singleDate'] = new DatePicker('singleDate', 'singleCalendar', false);
              }
              if (document.getElementById('dateRange')) {
                  window.datePickers['dateRange'] = new DatePicker('dateRange', 'rangeCalendar', true);
              }
        });


//============================================================================멀티 셀렉트

class MultiSelect {
    constructor(containerId, dropdownId, inputId) {
        this.container = document.getElementById(containerId);
        this.dropdown = document.getElementById(dropdownId);
        this.input = document.getElementById(inputId);
        this.selectedItems = new Set();

        // ✅ 요소가 없으면 초기화 중단
        if (!this.container || !this.dropdown || !this.input) {
            console.warn(`MultiSelect: 요소를 찾을 수 없습니다. (${containerId}, ${dropdownId}, ${inputId})`);
            return;
        }
        
        // 권한 표시 여부
        this.showRole = this.container.dataset.showRole !== 'false';
        
        // 데이터 옵션
        this.options = [
            { id: 'user001', name: '김철수', phone: '010-1234-5678', email: 'kimcs@example.com', role: '슈퍼관리자'},
            { id: 'user002', name: '이영희', phone: '010-2345-6789', email: 'leeyh@example.com', role: '일반관리자' },
            { id: 'user003', name: '박민수', phone: '010-3456-7890', email: 'parkms@example.com', role: '작업관리자' },
            { id: 'user004', name: '정수진', phone: '010-4567-8901', email: 'jungsj@example.com', role: '작업관리자' }
        ];
        
        this.init();
    }
    
    init() {
        // 입력 박스 클릭 시 드롭다운 토글
        this.container.addEventListener('click', (e) => {
            if (!e.target.closest('.badge-remove')) {
                this.showDropdown();
                this.input.focus();
            }
        });
        
        // 검색 입력
        this.input.addEventListener('input', () => {
            this.filterOptions();
        });
        
        // 외부 클릭 시 드롭다운 닫기
        document.addEventListener('click', (e) => {
            if (!this.container.contains(e.target) && !this.dropdown.contains(e.target)) {
                this.hideDropdown();
            }
        });
        
        // 스크롤 및 리사이즈시 위치 재계산
        window.addEventListener('scroll', () => {
            if (!this.dropdown.classList.contains('hidden')) {
                this.calculatePosition();
            }
        }, true);
        
        window.addEventListener('resize', () => {
            if (!this.dropdown.classList.contains('hidden')) {
                this.calculatePosition();
            }
        });
        
        // 초기 렌더링
        this.renderDropdown();
    }
    
    showDropdown() {
        this.dropdown.classList.remove('hidden');
        this.dropdown.classList.add('dropdown-enter');
        this.renderDropdown();
        this.calculatePosition();
    }
    
    calculatePosition() {
        const containerRect = this.container.getBoundingClientRect();
        const dropdownWidth = containerRect.width;
        const gap = 8;
        const minHeight = 100; // 최소 높이
        const maxHeight = 350; // 최대 높이
        
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        
        let top, left, height;
        
        // 항상 아래에 표시
        top = containerRect.bottom + gap;
        left = containerRect.left;
        
        // 아래 공간 계산
        const spaceBelow = viewportHeight - containerRect.bottom - gap;
        
        // 높이 동적 조정
        if (spaceBelow < maxHeight) {
            // 공간이 부족하면 사용 가능한 공간에 맞춤
            height = Math.max(minHeight, spaceBelow - gap);
        } else {
            // 공간이 충분하면 최대 높이 사용
            height = maxHeight;
        }
        
        // 가로 위치 조정
        const spaceRight = viewportWidth - left;
        if (spaceRight < dropdownWidth) {
            // 오른쪽 공간 부족하면 왼쪽 정렬
            left = Math.max(gap, viewportWidth - dropdownWidth - gap);
        }
        
        // 최종 위치 및 크기 적용
        this.dropdown.style.top = `${top}px`;
        this.dropdown.style.left = `${left}px`;
        this.dropdown.style.width = `${dropdownWidth}px`;
        this.dropdown.style.maxHeight = `${height}px`;
    }
    
    hideDropdown() {
        this.dropdown.classList.add('hidden');
    }
    
    filterOptions() {
        const searchTerm = this.input.value.toLowerCase();
        this.renderDropdown(searchTerm);
        if (!this.dropdown.classList.contains('hidden')) {
            this.calculatePosition();
        }
    }
    
    renderDropdown(searchTerm = '') {
        const filteredOptions = this.options.filter(option => 
            !this.selectedItems.has(option.id) && // 선택된 항목 제외
            (option.name.toLowerCase().includes(searchTerm) ||
            option.id.toLowerCase().includes(searchTerm) ||
            option.phone.toLowerCase().includes(searchTerm) ||
            option.email.toLowerCase().includes(searchTerm) ||
            option.role.toLowerCase().includes(searchTerm))
        );
        
        if (filteredOptions.length === 0) {
            this.dropdown.innerHTML = `
                <div class="px-4 py-3 text-gray-500 text-center">
                    ${this.selectedItems.size > 0 ? '더 이상 선택할 항목이 없습니다.' : '검색 결과가 없습니다.'}
                </div>
            `;
            return;
        }
        
        this.dropdown.innerHTML = filteredOptions.map(option => {
            return `
                <div class="option-item" data-id="${option.id}">
                    <div class="flex flex-col gap-1 flex-1">
                        <div class="flex items-center gap-2">
                            <span class="font-medium">${option.name}</span>
                            <span class="text-sm text-gray-500">(${option.id})</span>
                            ${this.showRole ? `<span class="px-2 py-1 rounded text-xs bg-gray-200">${option.role}</span>` : ''}
                        </div>
                        <div class="flex gap-2 text-xs text-gray-600">
                            <span class="flex items-center gap-1"><span class="material-symbols-outlined">call</span> ${option.phone}</span>
                            <span class="flex items-center gap-1"><span class="material-symbols-outlined">alternate_email</span> ${option.email}</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        // 옵션 클릭 이벤트
        this.dropdown.querySelectorAll('.option-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const optionId = item.dataset.id;
                this.toggleOption(optionId);
            });
        });
    }
    
    toggleOption(optionId) {
        // 리스트에서 이미 제거되므로 추가만 수행
        this.addOption(optionId);
        this.renderBadges();
        this.renderDropdown(this.input.value.toLowerCase());
        this.updateDisplay();
    }
    
    addOption(optionId) {
        this.selectedItems.add(optionId);
    }
    
    removeOption(optionId) {
        this.selectedItems.delete(optionId);
    }
    
    renderBadges() {
        // 기존 뱃지 제거
        const existingBadges = this.container.querySelectorAll('.selected-badge');
        existingBadges.forEach(badge => badge.remove());
        
        // 새 뱃지 추가
        const selectedOptions = Array.from(this.selectedItems).map(id => 
            this.options.find(opt => opt.id === id)
        );
        
        selectedOptions.forEach(option => {
            const badge = document.createElement('div');
            badge.className = 'selected-badge badge-enter';
            badge.innerHTML = `
                <div class="flex items-center gap-2">
                    <span class="text-sm text-gray-800">${option.name}(${option.id})</span>
                    ${this.showRole ? `<span class="px-2 py-1 rounded text-xs bg-gray-200">${option.role}</span>` : ''}
                </div>
                <button class="badge-remove btn btn-gray btn-xs icon-only">
                    <span class="material-symbols-outlined">close</span>
                </button>
            `;
            
            // 삭제 버튼 이벤트
            badge.querySelector('.badge-remove').addEventListener('click', (e) => {
                e.stopPropagation();
                this.removeOption(option.id);
                this.renderBadges();
                this.renderDropdown(this.input.value.toLowerCase());
                this.updateDisplay();
            });
            
            this.container.insertBefore(badge, this.input);
        });
        
        // placeholder 조정
        if (this.selectedItems.size > 0) {
            this.input.placeholder = '';
        } else {
            this.input.placeholder = '검색어를 입력하세요.';
        }
        // 박스 높이가 변경되었으므로 드롭다운 위치 재계산
        if (!this.dropdown.classList.contains('hidden')) {
            // 약간의 딜레이를 주어 DOM이 완전히 업데이트된 후 계산
            setTimeout(() => this.calculatePosition(), 10);
        }
    }
    
    updateDisplay() {
        // 필요시 추가 업데이트 로직
    }
}

window.addEventListener('DOMContentLoaded', () => {
    // data-multiselect 속성을 가진 모든 요소를 찾아서 초기화
    document.querySelectorAll('[data-multiselect]').forEach(container => {
        const containerId = container.id;
        const dropdownId = container.dataset.dropdown;
        const inputId = container.dataset.input;
        
        if (containerId && dropdownId && inputId) {
            new MultiSelect(containerId, dropdownId, inputId);
        }
    });
});