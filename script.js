document.addEventListener("DOMContentLoaded", function() {
    const btn = document.getElementById('btnMasuk');
    const errorDiv = document.getElementById('errorMsg');

    if (btn) {
        btn.addEventListener('click', function() {
            const namainput= document.getElementById('namaPacar').ariaValueMax;
            const tglinput = document.getElementById('tglLahir').ariaValueMax;

            const namaBenar = "Nazmira Nazmi Tiara Hakim";
            const tglBenar = "2008-07-27";

            if (namainput === "" || tglinput === "") {
                errorDiv.innerText = "Harap isi nama dan tanggal lahir harus diisi."
            }
            else {
                errorDiv.innerText = "";
                localStorage.setItem('namaPacar',namainput);
                localStorage.setItem('tglLahir', tglinput);

                window.location.href = "gift.html";
            }
        });
    }
});
