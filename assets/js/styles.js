// 리뷰 정렬
const sortBtn = document.getElementById('sortBtn');
let isRecent = true;

sortBtn.addEventListener('click', () => {
	if (isRecent) {
		sortBtn.textContent = '오래된 리뷰순 ↑';
		console.log('오래된 리뷰순으로 변경');
	} else {
		sortBtn.textContent = '최근 리뷰순 ↓';
		console.log('최근 리뷰순으로 변경');
	}
	isRecent = !isRecent;
});

// 멀티 체크 드롭다운
$(document).ready(function () {
	$('.select_multiple').SumoSelect();
});
$('select').SumoSelect({
	nativeOnDevice: [],
	forceCustomRendering: true
});


// 멀티 아코디언 필터
(function () {
	const $ = (sel, root=document) => root.querySelector(sel);
	const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

	const globalAll = $('#chkAllSeries');
	const subjectsEls = $$('.subjects');

	subjectsEls.forEach(subjects => {
		const header = $('.header', subjects);
		const panel  = $('.panel', subjects);
		header.addEventListener('click', () => {
			const open = panel.classList.toggle('open');
			header.setAttribute('aria-expanded', String(open));
		});
	});

	subjectsEls.forEach(subjects => {
		const allBox    = $('.chk-subjects-all', subjects);
		const itemBoxes = $$('input[type="checkbox"][name]', subjects);
		const countBadge = $('.count', subjects);

		const updateCountBadge = () => {
			const count = itemBoxes.filter(c => c.checked).length;
			countBadge.textContent = count;
		};

		const updateSeriesAllState = () => {
			const total   = itemBoxes.length;
			const checked = itemBoxes.filter(c => c.checked).length;
			allBox.indeterminate = checked > 0 && checked < total;
			allBox.checked = checked === total;
		};

		allBox.addEventListener('change', () => {
			itemBoxes.forEach(c => { c.checked = allBox.checked; });
			updateCountBadge();
			updateGlobalAllState();
		});

		itemBoxes.forEach(c => {
			c.addEventListener('change', () => {
				updateSeriesAllState();
				updateCountBadge();
				updateGlobalAllState();
			});
		});

		updateSeriesAllState();
		updateCountBadge();
	});

	function updateGlobalAllState() {
		const allItemBoxes = $$('input[type="checkbox"][name]');
		const total   = allItemBoxes.length;
		const checked = allItemBoxes.filter(c => c.checked).length;
		globalAll.indeterminate = checked > 0 && checked < total;
		globalAll.checked = checked === total;
	}

	globalAll.addEventListener('change', () => {
		subjectsEls.forEach(subjects => {
			const allBox    = $('.chk-subjects-all', subjects);
			const itemBoxes = $$('input[type="checkbox"][name]', subjects);
			allBox.indeterminate = false;
			allBox.checked = globalAll.checked;
			itemBoxes.forEach(c => { c.checked = globalAll.checked; });
			const count = itemBoxes.filter(c => c.checked).length;
			$('.count', subjects).textContent = count;
		});
		updateGlobalAllState();
	});

	function checkAllByDefault() {
		globalAll.checked = true;
		subjectsEls.forEach(subjects => {
			const allBox    = $('.chk-subjects-all', subjects);
			const itemBoxes = $$('input[type="checkbox"][name]', subjects);
			allBox.indeterminate = false;
			allBox.checked = true;
			itemBoxes.forEach(c => { c.checked = true; });
			$('.count', subjects).textContent = itemBoxes.length;
		});
		updateGlobalAllState();
	}

	checkAllByDefault();
})();