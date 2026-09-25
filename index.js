const form = document.querySelector(".form_");
const input = document.querySelector(".input_");
const input_1 = document.querySelector(".input_phone");
const button = document.querySelector(".knopka");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = input.value;
  const phone = input_1.value;

  const contact = {
    name,
    phone,
  };

  contacts.push(contact);
  localStorage.setItem("contacts", JSON.stringify(contacts));

  form.reset();
});

button.addEventListener("click", (event) => {
  localStorage.removeItem("contacts");
  contacts = [];
});
