let myPopoutKeys = document.querySelectorAll(".card li"),
    myPluses = document.querySelectorAll(`.container.text-center i`),
    myPopup = document.querySelector(".popup"),
    myCloseBtn = document.querySelector(".card .close"),
    myPopupEle = myPopup.querySelector(".card"),
    myPopupImg = myPopup.querySelector(".card img"),
    myCurrentImgIndex;

function popupToggle(){myPopup.classList.toggle(`show`);}//toggle the class show in the poped up img.

for(let myPlus of myPluses){
    myPlus.addEventListener("click",function currentImg(){
        let currentImgEle = myPlus.previousElementSibling;// the current img in the popout.
        let currentImgScr = currentImgEle.getAttribute("src");//the current img src in the popout.
        myCurrentImgIndex = currentImgEle.getAttribute("data-index");
        console.log(myCurrentImgIndex);

        document.querySelector(".card ul li.active").classList.remove("active");
        myPopoutKeys[myCurrentImgIndex].classList.add("active");
        myPopupImg.setAttribute("src",currentImgScr);
        popupToggle();
    });
}//open the popout img when the plus icon is clicked.

for (let myKey of myPopoutKeys) {
    myKey.addEventListener("click", function active() {
        myKey.classList.toggle("active");
    });
}//making the key's background white when clicked.

myPopup.addEventListener("click",popupToggle);//close the popout img when the outside of the img is clicked.

myPopupEle.addEventListener("click",function(e){
    e.stopPropagation();
});//make sure that when the img is clicked it won't close.

myCloseBtn.addEventListener("click",popupToggle);//close the popout img when the close icon is clicked.