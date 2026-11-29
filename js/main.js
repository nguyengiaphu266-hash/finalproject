// LAY DANH SACH SAN PHAM DA LUU
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// LUU GIO HANG
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// THEM SAN PHAM VAO GIO
let buttons = document.querySelectorAll(".add-cart");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        let product = button.parentElement;
        let name = product.querySelector("h3").innerText;
        let priceText = product.querySelector("p").innerText;
        let price = Number(priceText.replace(/\D/g, ""));

        cart.push({
            name: name,
            price: price
        });

        saveCart();

        alert("Đã thêm sản phẩm thành công!");
    });
});

// HIEN THI GIO HANG
function showCart() {
    let cartList = document.getElementById("cart-list");

    if (cartList) {
        let total = 0;

        if (cart.length == 0) {
            cartList.innerHTML = "<p>Giỏ hàng hiện đang trống.</p>";
        } else {
            cartList.innerHTML = "";

            cart.forEach(function(item, index) {
                cartList.innerHTML += `
                    <div class="cart-item">
                        <p>${item.name} - ${item.price.toLocaleString("vi-VN")}đ</p>
                        <button onclick="removeCart(${index})">Xóa</button>
                    </div>
                `;

                total += item.price;
            });
        }

        document.getElementById("total").innerText =
            "Tổng tiền: " + total.toLocaleString("vi-VN") + "đ";
    }
}

// XOA SAN PHAM
function removeCart(index) {
    cart.splice(index, 1);

    saveCart();

    showCart();
}

// GOI HAM HIEN THI
showCart();