const dep   = document.getElementById('dep');
const nhanh = document.getElementById('nhanh');
const re    = document.getElementById('re');

function applyLogic(changed) {

    // Bật ĐẸP
    if (changed === dep && dep.checked) {
        re.checked = false;
    }

    // Bật NHANH
    if (changed === nhanh && nhanh.checked) {
        re.checked = false;
    }

    // Bật RẺ
    if (changed === re && re.checked) {

        // Nếu đang ĐẸP + NHANH → bỏ ĐẸP
        if (dep.checked && nhanh.checked) {
            dep.checked = false;
        }
        // Nếu đang ĐẸP → bỏ ĐẸP
        else if (dep.checked) {
            dep.checked = false;
        }
        // Nếu đang NHANH → bỏ NHANH
        else if (nhanh.checked) {
            nhanh.checked = false;
        }
    }
}

[dep, nhanh, re].forEach(sw => {
    sw.addEventListener('change', () => applyLogic(sw));
});

/* Nút CHỌN CẢ 3 – né chuột */
const trap = document.getElementById('all3');

trap.addEventListener('mouseenter', () => {
    const box = trap.parentElement;
    const maxX = box.clientWidth - trap.offsetWidth;
    const maxY = box.clientHeight - trap.offsetHeight;

    trap.style.left = Math.random() * maxX + 'px';
    trap.style.top  = Math.random() * maxY + 'px';
});
