const köp = document.querySelectorAll(".köp");
const korgAntal = document.querySelector(".korg-antal");
const plus = document.querySelectorAll(".plus");
const minus = document.querySelectorAll(".minus");
const summavaror = document.querySelector(".summavaror");

let Totaltantal = 0;
let kassa = false;

if (summavaror) {
    summavaror.textContent = "Du har " + Totaltantal + " varor i din varukorg";
    kassa = true;
} else {
    kassa = false;
}

köp.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.style.display = "none";
        const kontroll = btn.nextElementSibling;

        if (kontroll) {
            kontroll.style.display = "flex";
        }

        Totaltantal += 1;
        korgAntal.textContent = Totaltantal;
        if (summavaror) summavaror.textContent = "Du har " + Totaltantal + " varor i din varukorg";
    });
});

plus.forEach(btn => {
    btn.addEventListener('click', () => {
        const span = btn.parentElement.querySelector("span");
        let antal = parseInt(span.textContent);
        antal += 1;
        span.textContent = antal;
        Totaltantal += 1;
        korgAntal.textContent = Totaltantal;
        if (summavaror) summavaror.textContent = "Du har " + Totaltantal + " varor i din varukorg";
    });
});

minus.forEach(btn => {
    btn.addEventListener('click', () => {
        const kontroll = btn.parentElement;
        const span = kontroll.querySelector("span");
        let antal = parseInt(span.textContent);

        if (kassa === true && antal <= 0) {
            antal = 0;
            span.textContent = antal;
        } else if (antal > 0) {
            Totaltantal -= 1;
            antal -= 1;
        }

        if (antal <= 0 && kassa === false) {
            kontroll.style.display = "none";

            const köpBtn = kontroll.previousElementSibling;
            if (köpBtn) {
                köpBtn.style.display = "block";
            }

            antal = 0;
            korgAntal.textContent = Totaltantal;
            if (summavaror) summavaror.textContent = "Du har " + Totaltantal + " varor i din varukorg";
            return;
        }

        span.textContent = antal;

        korgAntal.textContent = Totaltantal;
        if (summavaror) summavaror.textContent = "Du har " + Totaltantal + " varor i din varukorg";
    });
});