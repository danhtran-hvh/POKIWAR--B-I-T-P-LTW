// --- PHẦN 1: CHUYỂN ĐỔI TAB & TRAILER (Giữ trong DOMContentLoaded) ---
document.addEventListener("DOMContentLoaded", function() {
    const btnHome = document.querySelector('.bottom-menu .menu-item:nth-child(1)');
    const btnPet = document.querySelector('.bottom-menu .menu-item:nth-child(2)');
    const homeSection = document.getElementById('home-content');
    const petSection = document.getElementById('pet-library');

    function switchTab(showHome) {
        if (homeSection && petSection) {
            homeSection.style.display = showHome ? 'block' : 'none';
            petSection.style.display = showHome ? 'none' : 'block';
            if(btnHome) btnHome.classList.toggle('active', showHome);
            if(btnPet) btnPet.classList.toggle('active', !showHome);
        }
    }

    if (btnHome && btnPet && !btnPet.hasAttribute('href')) {
        btnHome.onclick = () => switchTab(true);
        btnPet.onclick = () => switchTab(false);
    }
});

// --- PHẦN 2: QUẢN LÝ MODAL (CẬP NHẬT DỮ LIỆU ĐỘNG) ---

function openModal(button) {
    const modal = document.getElementById('pet-detail-modal');
    if (!modal) return;

    // 1. Lấy dữ liệu từ các thuộc tính data-... của nút bấm vừa nhấn
    const name = button.closest('.pet-item').querySelector('h3').innerText;
    const desc = button.getAttribute('data-desc');
    const skill = button.getAttribute('data-skill');
    const rarity = button.getAttribute('data-rarity');

    // 2. Đổ dữ liệu vào các ID tương ứng trong bảng Modal
    document.getElementById('modal-pet-name').innerText = name;
    document.getElementById('modal-desc').innerText = desc || "Chưa có mô tả";
    document.getElementById('modal-skill').innerText = skill || "Chưa có kỹ năng";
    
    // Cập nhật thẻ Độ hiếm
    const rarityTag = document.getElementById('modal-rarity');
    if (rarityTag) {
        rarityTag.innerText = rarity || "Thường";
    }

    // 3. Xử lý phần hình ảnh thẻ bài bên trái
    const petItem = button.closest('.pet-item');
    const cardClone = petItem.cloneNode(true);
    
    // Xóa nút "CHI TIẾT" trong bản sao để modal trông sạch hơn
    const cloneBtn = cardClone.querySelector('.btn-cyan');
    if(cloneBtn) cloneBtn.remove();

    const placeholder = document.getElementById('modal-card-placeholder');
    placeholder.innerHTML = ""; // Xóa ảnh cũ
    placeholder.appendChild(cardClone); // Thêm ảnh mới

    // 4. Hiển thị Modal
    modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('pet-detail-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Bấm ra ngoài vùng tối để đóng modal
window.onclick = function(event) {
    const modal = document.getElementById('pet-detail-modal');
    if (event.target == modal) {
        closeModal();
    }
};
function filterPets(type, element) {
    // 1. Tìm tất cả các con rồng
    const pets = document.querySelectorAll('.pet-item');
    
    // 2. Lọc rồng
    pets.forEach(pet => {
        const typeSpan = pet.querySelector('.pet-type');
        if (type === 'all' || typeSpan.classList.contains(type)) {
            pet.style.display = 'block';
        } else {
            pet.style.display = 'none';
        }
    });

    // 3. Đổi trạng thái Active cho nút bấm
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    element.classList.add('active');
}