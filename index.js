const loginBtn = document.getElementById("login");
const signupBtn = document.getElementById("signup");
const label = document.getElementById("label");
const submitBtn = document.getElementById("submitBtn");
const form = document.getElementById("form");

function onLoad() {
  let eCommerceData = JSON.parse(localStorage.getItem("eCommerce")) || [];

  const keepSession = eCommerceData.find((item) => item.user.keepSession);

  if (keepSession) {
    window.location.replace("home.html");
    return;
  }
}

function changeForm(event) {
  if (
    (event.target.id === "login" && loginBtn.classList.contains("active")) ||
    (event.target.id === "signup" && signupBtn.classList.contains("active"))
  ) {
    return;
  }

  if (event.target.id === "login") {
    label.textContent = "Manter sessão iniciada";
    submitBtn.textContent = "Login";
  } else {
    label.textContent = "Aceitar termos e condições";
    submitBtn.textContent = "Registar";
  }

  loginBtn.classList.toggle("active");
  signupBtn.classList.toggle("active");
}

function validateForm(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const checkbox = document.getElementById("checkbox");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!checkbox.checked && label.textContent === "Aceitar termos e condições") {
    alert("Aceite os termos e condições");
    return false;
  }

  if (!email) {
    alert("Email é obrigatório");
    return false;
  }

  if (!emailRegex.test(email)) {
    alert("O email não é válido");
    return false;
  }

  if (!password) {
    alert("Password é obrigatória");
    return false;
  }

  if (password.length < 6) {
    alert("Password tem de ter pelo menos 6 caracteres");
    return false;
  }

  form.submit();
  return true;
}

function handleSubmit(event) {
  let isValid = validateForm(event);

  if (!isValid) return;

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const checkbox = document.getElementById("checkbox");
  let eCommerceData = JSON.parse(localStorage.getItem("eCommerce")) || [];

  // login logic
  if (loginBtn.classList.contains("active")) {
    const user = eCommerceData.find(
      (item) => item.user.email === email && item.user.password === password
    );

    if (!user) {
      alert("Login inválido");
      return;
    }

    eCommerceData = eCommerceData.map((item) => {
      item.user.email === user.user.email
        ? (item.user.loggedIn = true)
        : (item.user.loggedIn = false);

      return item;
    });

    if (checkbox.checked) {
      eCommerceData = eCommerceData.map((item) => {
        item.user.email === user.user.email
          ? (item.user.keepSession = true)
          : (item.user.keepSession = false);

        return item;
      });
    }

    localStorage.setItem("eCommerce", JSON.stringify(eCommerceData));

    alert("Login com sucesso!");
    window.location.replace("home.html");
    return;
  }

  // register logic

  const userExists = eCommerceData.some((item) => item.user.email === email);

  if (userExists) {
    alert("Utilizador já existe");
    return;
  }

  if (eCommerceData.length === 0) {
    eCommerceData = [
      {
        user: { id: 1, email, password, loggedIn: false, keepSession: false },
        cart: [],
      },
    ];
  } else {
    const newUser = {
      user: {
        id: eCommerceData.length + 1,
        email,
        password,
        loggedIn: false,
        keepSession: false,
      },
      cart: [],
    };

    eCommerceData.push(newUser);
  }

  localStorage.setItem("eCommerce", JSON.stringify(eCommerceData));
  alert("Registo com sucesso!");
}
