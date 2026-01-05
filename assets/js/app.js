document.addEventListener("DOMContentLoaded", () => {

  // ===================== PAGE SWITCH LOGIC =====================
  const intro = document.getElementById("intro");
  const startBtn = document.getElementById("start");
  const menuSection = document.getElementById("menuSection");

  const goHome = document.getElementById("goHome");
  const goMenu = document.getElementById("goMenu");

  function openMenu() {
    intro.classList.add("hidden");
    menuSection.classList.remove("hidden");
    window.scrollTo({ top: 0 });
  }

  function openLanding() {
    menuSection.classList.add("hidden");
    intro.classList.remove("hidden");
    window.scrollTo({ top: 0 });
  }

  if (startBtn) startBtn.onclick = () => openMenu();

  if (goHome) {
    goHome.onclick = e => {
      e.preventDefault();
      openLanding();
    };
  }

  if (goMenu) {
    goMenu.onclick = e => {
      e.preventDefault();
      openMenu();
    };
  }

  if (window.location.hash === "#menuSection") openMenu();



  // ===================== DATA MENU =====================
  const menu = [
    { name: "Cirambay", price: 10000, img: "images/Cirambay.jpg" },
    { name: "Cireng", price: 7000, img: "images/Cireng.jpg" },
    { name: "Cipuk", price: 8000, img: "images/Cipuk.jpeg" },
    { name: "Chicken Popcorn", price: 12000, img: "images/ChickenPopcorn.jpeg" },
    { name: "Wonton", price: 9000, img: "images/Wonton.jpeg" },
    { name: "Gimbab", price: 15000, img: "images/Gimbab.jpeg" }
  ];



  // ===================== TOAST =====================
  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) return;
    t.innerText = msg;
    t.style.display = "block";
    setTimeout(() => t.style.display = "none", 1800);
  }



  // ===================== BADGE =====================
  function updateBadge(){
  const badge = document.querySelector(".badge");
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");

  if(badge){
    badge.textContent = (cart.length || 0);
  }
}
  updateBadge();



  // ===================== RENDER MENU =====================
  const menuList = document.getElementById("menu-list");
  if (menuList) render(menu);

  function render(data) {
    menuList.innerHTML = data.map(m => `
      <div class="card">
        <img src="${m.img}">
        <div class="card-body">
          <h3>${m.name}</h3>
          <p class="price">Rp ${m.price.toLocaleString()}</p>
          <button class="add" data-name="${m.name}">Tambah Keranjang</button>
        </div>
      </div>
    `).join("");
    if(data.length === 0){
    menuList.innerHTML = `
        <p style="grid-column:1/-1;text-align:center;opacity:.6">
        🙁 Menu tidak ditemukan
        </p>`;
    }

    bindAdd();
  }



  // ===================== SEARCH =====================
  const search = document.getElementById("search");
  if (search) {
    search.addEventListener("keyup", () => {
      render(
        menu.filter(m =>
          m.name.toLowerCase().includes(search.value.toLowerCase())
        )
      );
    });
  }



  // ===================== ADD TO CART =====================
  function bindAdd() {
  document.querySelectorAll(".add").forEach(btn => {

    btn.onclick = () => {

      let cart = JSON.parse(localStorage.getItem("cart") || "[]");

      // JIKA cart BUKAN ARRAY → RESET
      if (!Array.isArray(cart)) cart = [];

      cart.push(btn.dataset.name);

      localStorage.setItem("cart", JSON.stringify(cart));

      toast("Ditambahkan ke keranjang!");
      updateBadge();
    };

  });
}




  // ===================== CART PAGE =====================
  const cartList = document.getElementById("cart");
  const totalBox = document.getElementById("total");

  if (cartList) {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");

    function refresh() {

      cartList.innerHTML = cart.map((i, idx) => `
        <li>
          ${i}
          <button class="del" data-i="${idx}">X</button>
        </li>
      `).join("");

      document.querySelectorAll(".del").forEach(btn => {
        btn.onclick = () => {
          cart.splice(btn.dataset.i, 1);
          localStorage.setItem("cart", JSON.stringify(cart));
          refresh();
          updateBadge();
        };
      });

      if (totalBox) {
        let sum = 0;
        cart.forEach(n => {
          sum += menu.find(m => m.name === n).price;
        });

        totalBox.innerText = "Rp " + sum.toLocaleString();
      }
    }

    refresh();
  }



  // ===================== CLEAR CART =====================
  const clear = document.getElementById("clear");
  if (clear) {
    clear.onclick = () => {
      localStorage.removeItem("cart");
      location.reload();
    };
  }



  // ===================== PAYMENT =====================
  const pay = document.getElementById("pay");
  if (pay) {
    pay.onsubmit = e => {
      e.preventDefault();
      toast("Pesanan diproses!");
    };
  }



  // ===================== KRITIK =====================
  const kritik = document.getElementById("kritikForm");
  if (kritik) {
    kritik.onsubmit = e => {
      e.preventDefault();
      toast("Terima kasih atas masukannya!");
    };
  }

});
