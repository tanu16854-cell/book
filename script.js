let selectedBook = "";

function orderBook(book) {
  selectedBook = book;
  alert("Selected: " + book);
}

function submitOrder() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const area = document.getElementById("area").value;

  if (!name || !phone || !area || !selectedBook) {
    alert("Fill all details!");
    return;
  }

  fetch("https://your-api-url.com/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name,
      phone,
      area,
      book: selectedBook,
      status: "Pending"
    })
  });

  alert("Order Placed!");
}