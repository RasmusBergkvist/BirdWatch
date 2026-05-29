//Dark eller light mode
const themeBtn = document.querySelector("#theme-switch");

/**
 * theme
 * 
 * Växlar mellan ljust och mörkt läge vid klick på tema-knappen.
 * Kontrollerar även om webbläsarens inställning har ljust eller mörkt läge.
 *  
 */
function theme() {

    if (!themeBtn) return;

    //Kollar om webbläsaren är inställt på mörkt tema
    let currentTheme = window.matchMedia("(prefers-color-scheme: dark)").matches;

    //Lägger till klassen dark vid mörkt läge, samt ändrar knappens text och ikon beroende på tema.
    if(currentTheme) {
        document.body.classList.add("dark");
        themeBtn.innerHTML = '<span class="material-symbols-outlined">light_mode</span> Ljust läge';
    } else {
         themeBtn.innerHTML = '<span class="material-symbols-outlined">dark_mode</span> Mörkt läge';
    }

    //Lyssnar efter klicka på temaknappen.
    themeBtn.addEventListener("click", () => {
        //Växlar dark-klassen för färginställningar. Om dark saknas används primärfärgerna.
        document.body.classList.toggle("dark");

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