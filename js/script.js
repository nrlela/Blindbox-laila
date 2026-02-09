function masuk() {
    const nama = document.getElementById("namaInput").value;

    if (nama === "") {
        alert("Isi nama dulu ya 💕");
        return;
    }

    localStorage.setItem("namaUser", nama);

    window.location.href = "welcome.html";
}
