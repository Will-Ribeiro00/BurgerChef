const menu = document.getElementById("menu")
const cartModal = document.getElementById("cart-modal")
const cartItemsContainer = document.getElementById("cart-items")
const cartTotal = document.getElementById("cart-total")
const cartCounter = document.getElementById("cart-count")
const cartBtn = document.getElementById("cart-btn")
const checkoutBtn = document.getElementById("checkout-btn")
const closeModalBtn = document.getElementById("close-modal-btn")
const addressInput = document.getElementById("address")
const addressWarn = document.getElementById("address-warn")

let cartList = [];
let cartTotalValue = 0

// Abrir e fechar a modal
cartBtn.addEventListener("click", function(){
    updateCartModal()
    cartModal.style.display = "flex"
})

cartModal.addEventListener("click", function(event){
    if(event.target === cartModal){
        cartModal.style.display = "none"
    }
})

closeModalBtn.addEventListener("click", function(){
    cartModal.style.display = "none"
})
//-----------------------------------------------------

// Adicionar itens ao carrinho
menu.addEventListener("click", function(event){
    let parentButton = event.target.closest(".add-to-cart-btn")

    if(parentButton){
        const name = parentButton.getAttribute("data-name")
        const price = parseFloat(parentButton.getAttribute("data-price")) 

        addToCart(name, price)
    }
})

function addToCart(name, price){
    const existItem = cartList.find(item => item.name === name)

    if (existItem) {
        existItem.quantity += 1;
    } else {
        cartList.push({
            name,
            price,
            quantity: 1
        })
    }

    updateCartModal()
}
//-----------------------------------------------------

// Atualizar os itens do modal
function updateCartModal(){
    cartItemsContainer.innerHTML = "";
    let total = 0

    cartList.forEach(item => {
        const cartItemElement = document.createElement("div");
        cartItemElement.classList.add("flex", "justify-between", "mb-4", "flex-col")

        cartItemElement.innerHTML = `
        <div class="flex items-center justify-between">
            <div>
                <p class="font-medium">Item: ${item.name}</p>
                <p>Qtd: ${item.quantity}</p>
                <p class="font-medium">Valor: R$ ${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <div id="cart-modal-add-or-remove-btn" class="flex gap-10">
                <button class="remove-from-cart-btn" data-name="${item.name}">
                    <i class="fa-solid fa-minus" style="color: rgba(230, 99, 99, 1.00);"></i>
                </button>

                <button class="add-from-cart-btn" data-name="${item.name}">
                    <i class="fa-solid fa-plus" style="color: rgba(99, 230, 190, 1);"></i>
                </button>
            </div>
            
        </div>
        `

        total += item.price * item.quantity

        cartItemsContainer.appendChild(cartItemElement)
    });

    cartTotalValue = total;
    cartTotal.textContent = total.toLocaleString("pt-BR",{
        style: "currency",
        currency: "BRL"
    });

    cartCounter.innerHTML = cartList.length;
}
//-----------------------------------------------------

// Pega os botões de add/remove do carrinho
cartItemsContainer.addEventListener("click", function(event){
    const removeBtn = event.target.closest(".remove-from-cart-btn");
    const addBtn = event.target.closest(".add-from-cart-btn");

     if(removeBtn){
        const name = removeBtn.getAttribute("data-name");
        removeItemCart(name);
        return;
    }

    if(addBtn){
        const name = addBtn.getAttribute("data-name");
        addItemCart(name);
        return;
    }
})
//-----------------------------------------------------

// Subtrai/Remove o itens selecionado
function removeItemCart(name){
    const index = cartList.findIndex(item => item.name === name);

    if(index !== -1){
        const item = cartList[index];

        if(item.quantity > 1){
            item.quantity -= 1
            updateCartModal();
            return;
        }
        
        cartList.splice(index, 1);
        updateCartModal();
    }
}
//-----------------------------------------------------

// Soma +1 quantidade do item selecionado
function addItemCart(name){
    const index = cartList.findIndex(item => item.name === name);
    const item = cartList[index];

    item.quantity += 1
    updateCartModal();
}
//-----------------------------------------------------

// Manipula o input, adicionando ou removendo a borda vermelha e o warn
addressInput.addEventListener("input", function(event){
    let inputValue = event.target.value;

    if(inputValue !== ""){
        addressInput.classList.remove("border-red-500")
        addressWarn.classList.add("hidden")
    }
})
//-----------------------------------------------------

// Finaliza pedido
checkoutBtn.addEventListener("click", function(){
    const isOpen = checkoutRestaurantOpen();
    if(!isOpen){
        Toastify({
            text: "Ops! Estamos fechados no momento. Confira nosso horário de funcionamento.",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            stopOnFocus: true,
            style: {
                background: "#EF4444",
            },
        }).showToast();

        return;
    }

    if(cartList.length === 0) return;

    if(addressInput.value === ""){
        addressWarn.classList.remove("hidden")
        addressInput.classList.add("border-red-500")
        return;
    }

    
    const cartItems = cartList.map((item) => {
        return (
            `   ${item.name} - Quantidade: (${item.quantity}) - Preço: R$ ${(item.price * item.quantity).toFixed(2)}`
        )
    }).join("\n")

    const total = cartTotalValue.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const messageText = `Olá, tudo bem? Gostaria de fazer o seguinte pedido:

${cartItems}

*Total:* ${total}
*Endereço de entrega:* ${addressInput.value}`;

    const message = encodeURIComponent(messageText)
    const phone = "5511992933374"

    window.open(`https://wa.me/${phone}?text=${message}`, "_blank")

    resetCart()
})
//-----------------------------------------------------

// Zera Carrinho
function resetCart(){
    cartList = [];
    addressInput.value = ""
    cartModal.style.display = "none"
    updateCartModal();
}
//-----------------------------------------------------

function checkoutRestaurantOpen(){
    const data = new Date();
    const hora = data.getHours();

    return hora >= 18 && hora <= 23
}