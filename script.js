// --- PHẦN 1: QUẢN LÝ TAB & ĐIỀU HƯỚNG ---
document.addEventListener("DOMContentLoaded", function() {
    const btnHome = document.querySelector('.bottom-menu .menu-item:nth-child(1)');
    const btnPet = document.querySelector('.bottom-menu .menu-item:nth-child(2)');
    const homeSection = document.getElementById('home-content');
    const petSection = document.getElementById('pet-library');

    function switchTab(showHome) {
        if (homeSection && petSection) {
            homeSection.style.display = showHome ? 'block' : 'none';
            petSection.style.display = showHome ? 'none' : 'block';
            
            // Cập nhật trạng thái nút bấm
            if(btnHome) btnHome.classList.toggle('active', showHome);
            if(btnPet) btnPet.classList.toggle('active', !showHome);
            
            // Cuộn lên đầu trang khi đổi tab
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    if (btnHome && btnPet && !btnPet.hasAttribute('href')) {
        btnHome.onclick = (e) => { e.preventDefault(); switchTab(true); };
        btnPet.onclick = (e) => { e.preventDefault(); switchTab(false); };
    }
});

// --- PHẦN 2: BỘ LỌC RỒNG (FILTER SYSTEM) ---
function filterPets(type, element) {
    const pets = document.querySelectorAll('.pet-item');
    
    pets.forEach(pet => {
        // Kiểm tra xem thẻ .pet-item có chứa class hệ tương ứng không
        if (type === 'all' || pet.classList.contains(type)) {
            pet.style.display = 'flex'; // Dùng flex để giữ layout card
            pet.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
            pet.style.display = 'none';
        }
    });

    // Cập nhật trạng thái Active cho nút Filter
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (element) element.classList.add('active');
}

// --- PHẦN 3: MODAL CHI TIẾT (DYNAMIC DATA) ---
function openModal(button) {
    const modal = document.getElementById('pet-detail-modal');
    if (!modal) return;

    // 1. Lấy dữ liệu từ thẻ cha .pet-item
    const petItem = button.closest('.pet-item');
    const name = petItem.querySelector('h3').innerText;
    const desc = button.getAttribute('data-desc') || "Thông tin đang cập nhật...";
    const skill = button.getAttribute('data-skill') || "Đang thức tỉnh...";
    const rarity = button.getAttribute('data-rarity') || "Thường";

    // 2. Đổ dữ liệu vào Modal
    document.getElementById('modal-pet-name').innerText = name;
    document.getElementById('modal-desc').innerText = desc;
    document.getElementById('modal-skill').innerText = skill;
    
    const rarityTag = document.getElementById('modal-rarity');
    if (rarityTag) {
        rarityTag.innerText = rarity;
        // Đổi màu chữ độ hiếm nếu là UR/SSR
        rarityTag.style.color = (rarity.includes('UR') || rarity.includes('SSR')) ? '#ff00ff' : '#fbff03';
    }

    // 3. Hiển thị hình ảnh (Clone thẻ bài)
    const placeholder = document.getElementById('modal-card-placeholder');
    const cardClone = petItem.cloneNode(true);
    
    // Xóa nút bấm trong bản sao để tránh lặp modal
    const cloneBtn = cardClone.querySelector('.btn-cyan');
    if(cloneBtn) cloneBtn.remove();
    
    placeholder.innerHTML = ""; 
    placeholder.appendChild(cardClone);

    // 4. Mở Modal với hiệu ứng
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Chống cuộn trang khi đang xem modal
}

function closeModal() {
    const modal = document.getElementById('pet-detail-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Cho phép cuộn lại
    }
}

// Đóng khi bấm ra ngoài hoặc bấm nút Esc
window.onclick = (e) => { if (e.target.id === 'pet-detail-modal') closeModal(); };
window.onkeydown = (e) => { if (e.key === "Escape") closeModal(); };