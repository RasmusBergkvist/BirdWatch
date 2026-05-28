//Dark eller light mode
const themeBtn = document.querySelector("#theme-switch");

/**
 * theme
 * 
 * Växlar mellan ljust och mörkt tema vid klick på tema-knappen.
 * Kontrollerar även om webbläsarens inställning har ljust eller mörkt tema.
 *  
 */
function theme() {

    if (!themeBtn) return;

    //Kollar om webbläsaren är inställt på mörkt tema
    let currentTheme = window.matchMedia("(prefers-color-scheme: dark)").matches;

    //Lägger till rätt tema-klass på body samt ändrar knappens text och ikon beroende på tema.
    if(currentTheme) {
        document.body.classList.add("dark");
        themeBtn.innerHTML = '<span class="material-symbols-outlined">light_mode</span> Ljust läge';
    } else {
         document.body.classList.add("light");
         themeBtn.innerHTML = '<span class="material-symbols-outlined">dark_mode</span> Mörkt läge';
    }

    //Lyssnar efter klicka på temaknappen.
    themeBtn.addEventListener("click", () => {
        //Växlar mellan klasserna. Den som finns tas bort och den som saknas läggs till.
        document.body.classList.toggle("dark");
        document.body.classList.toggle("light");

        //Uppdaterar currentTheme vid klick på knappen.
        currentTheme = document.body.classList.contains("dark");

        //Ändrar knappens text och ikon efter klick.
        if (currentTheme) {
            themeBtn.innerHTML = '<span class="material-symbols-outlined">light_mode</span> Ljust läge';
        } else {
            themeBtn.innerHTML = '<span class="material-symbols-outlined">dark_mode</span> Mörkt läge';
        }

    });

}


export { theme }