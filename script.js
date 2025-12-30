$(document).ready(function(){
    var $header = $("#cardapio-header");
    var headerOffset = $header.offset().top;

    $(window).on("scroll", function() {
        if ($(window).scrollTop() > headerOffset) {
            $header.addClass("sticky");
        } else {
            $header.removeClass("sticky");
        }
    });

    var count = 0;

    $(".add-to-cart").on("click", function() {

        count++;
        $("#cart-count").text(count);
        $("#cart-icon img").removeClass("celebrate");
        void $("#cart-icon img")[0].offsetWidth;
        $("#cart-icon img").addClass("celebrate");

        var colors = ["#f39c12", "#e74c3c", "#2ecc71", "#3498db", "#9b59b6"]

        for (var i=0; i < 8; i++) {
            var confetti = $("<div class='confetti'></div>");

            var x = Math.floor(Math.random() * 60 - 30);
            var y = Math.floor(Math.random() * -50 - 30);
            var size = Math.floor(Math.random() * 6 + 4);
            var color = colors[Math.floor(Math.random() * colors.length)];

            confetti.css("--x", x + "px");
            confetti.css("--y", y + "px");
            confetti.css("--size", size + "px");
            confetti.css("--color", color);

            $("#cart-icon").append(confetti);

            setTimeout((function(c) {
                return function() { c.remove(); };
            })(confetti), 800);
        };
    });

    $("#cart-icon").on("click", function() {
        $("#cart-overlay").addClass("active");
    });

    $("#close-cart").on("click", function() {
        $("#cart-overlay").removeClass("active");
    });

    $("#cart-overlay").on("click", function(e) {
        if (e.target.id === "cart-overlay") {
            $(this).removeClass("active");
        }
    });

    var cart = {};

    $(".add-to-cart").on("click", function() {
        var productName = $(this).closest(".card-body").find(".card-title").text();
        var productPrice = parseFloat($(this).closest(".card-body").find("p.fw-bold").text().replace("R$", "").replace(",", "."));
        var productImg = $(this).closest(".card").find("img").attr("src");

    if(cart[productName]) {
    cart[productName].quantity++;
    } else {
        cart[productName] = { 
            price: productPrice, 
            quantity: 1, 
            img: productImg };
    }

    updateCart();
    });

    function updateCart() {
        $("#cart-items").empty();
        var total = 0;
        var totalItems = 0;

        $.each(cart, function(name, item) {
            total += item.price * item.quantity;
            totalItems += item.quantity;

            var $cartItem = $(`
                <div class="cart-item d-flex align-items-center mb-3">
                <img src="${item.img}" alt="${name}" class="cart-item-img me-3">
                    <div class="cart-item-info flex-grow-1">
                        <p class="mb-1 fw-bold">${name}</p>
                        <p class="mb-1">R$ ${item.price.toFixed(2).replace(".", ",")}</p>
                        <div class="d-flex align-items-center">
                            <button class="btn btn-sm btn-secondary decrease">-</button>
                            <span class="mx-2 quantity">${item.quantity}</span>
                            <button class="btn btn-sm btn-secondary increase">+</button>
                        </div>
                    </div>
                </div>
            `);

            $cartItem.find(".increase").on("click", function() {
                cart[name].quantity++;
                updateCart();
            });

            $cartItem.find(".decrease").on("click", function() {
                cart[name].quantity--;
                if(cart[name].quantity <= 0) delete cart[name];
                updateCart();
            });

            $("#cart-items").append($cartItem);
        });

    $("#cart-total").text(total.toFixed(2).replace(".", ","));
    $("#cart-count").text(totalItems);
}

    $("#telefone").mask("(00) 00000-0000");

    $("#newsletter-form").validate({
        rules: {
            nome: "required",
            email: {
                required:true,
                email: true
            },
            telefone: "required"
        },
        messages: {
            nome: "Por favor, insira seu nome",
            email: "Por favor, insira seu email",
            telefone: "Por favor, insira seu telefone"
        },
        submitHandler: function(form) {
            $("#newsletter-success").removeClass("d-none");
            form.reset();
        }
    });
});