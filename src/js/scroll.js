/**
 * scrollToTop
 * 
 * Knappen blir synlig när scrollning har passerat 500 px.
 * Vid klick på knappen kommer man till webbläsarens topp igen.
 * 
 */
function scrollToTop() {
    //Lyssnar på knappen
    const topBtn = document.getElementById("topBtn");

    //Lyssnar efter scroll i webbläsaren
    window.addEventListener("scroll", () => {

        //Toggle till klassen show när scrollning passerat 1000 px.
        topBtn.classList.toggle("show", window.scrollY > 1000);

    });

    // Lyssnar efter klick på knappen för att scrolla upp
    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

export {scrollToTop}