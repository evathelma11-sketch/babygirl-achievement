function login() {
  const password = document.getElementById('password').value;
  if (password === "BabyGirl3103") {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
  } else {
    alert("Wrong password, try again baby girl 💕");
  }
}
