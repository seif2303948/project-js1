let myPopoutKeys = document.querySelectorAll(".card li"),
    myPluses = document.querySelectorAll(`.container.text-center i`),
    myPopup = document.querySelector(".popup"),
    myCloseBtn = document.querySelector(".card .close"),
    myPopupEle = myPopup.querySelector(".card"),
    myImges = document.querySelectorAll(".imges img"),
    myPopupImg = myPopup.querySelector(".card img"),
    myPrevBtn = myPopup.querySelector(".card .prev"),
    myNextBtn = myPopup.querySelector(".card .next"),
    myCurrentImgIndex;
function popupToggle(){myPopup.classList.toggle(`show`);}//toggle the class show in the poped up img.
function currentKey (){
for (let myKey of myPopoutKeys){
        myKey.classList.remove("active");//remove all the previous class "active" keys before adding a new active key.
        if(myKey.getAttribute("data-index") == myCurrentImgIndex){
            myKey.classList.add("active");//activate the current key.
        }
    }   
}//remove all the previous class "active" keys before adding a new active key and activate the current key.
function matchKeyToImg(){
    for(let myKey of myPopoutKeys){
        if(myKey.getAttribute("data-index") == myCurrentImgIndex){
            myKey.classList.add("active");
        }
    }
}//adds "active" to the choosen key.


for(let myPlus of myPluses){
    myPlus.addEventListener("click",function currentImg(){
        let currentImgEle = myPlus.previousElementSibling;// the current img in the popout.
        let currentImgSrc = currentImgEle.getAttribute("src");//the current img src in the popout.
        myCurrentImgIndex = parseInt(currentImgEle.getAttribute("data-index"));
        //console.log(myCurrentImgIndex);
        myPopupImg.setAttribute("src",currentImgSrc);
        popupToggle();//toggle the class show in the poped up img.
        currentKey()//remove all the previous class "active" keys before adding a new active key and activate the current key.
    });
}//open the popout img when the plus icon is clicked.

for (let myKey of myPopoutKeys) {
    myKey.addEventListener("click",function activateImgWithKey(){
        for (let key of myPopoutKeys) {
          key.classList.remove("active");
        }// remove "active" from all keys
    
        for (let img of myImges) {
          img.classList.remove("show");
        }// remove "show" from all images
        for(let myImg of myImges){
            if(myKey.getAttribute("data-index") == myImg.getAttribute("data-index")){
                let currentImgEle = myImg;
                let currentImgSrc = currentImgEle.getAttribute("src");
                myCurrentImgIndex = parseInt(currentImgEle.getAttribute("data-index"));
                myPopupImg.setAttribute("src",currentImgSrc);
                myPopup.classList.add("show");//show the img with its own key when the key is clicked on.
                myKey.classList.add("active");//ativate the current key.
            }
        }
    });
}//show the img with its own key when the key is clicked on.

myNextBtn.addEventListener("click",function next(){
    debugger;
    for(let myImg of myImges){
    for(let myKey of myPopoutKeys){
        myKey.classList.remove("active");
    }//remove all the "active" keys.

    if(myCurrentImgIndex == parseInt((myImges.length-1))){
        myCurrentImgIndex = 0;
        let currentImg = myImges[myCurrentImgIndex];
        let currentImgSrc = currentImg.getAttribute("src");
        myPopupImg.setAttribute("src",currentImgSrc);
        myPopup.classList.add("show");
        currentKey();
        break;
    }
    if(myCurrentImgIndex < (myImges.length-1)){
        if(myCurrentImgIndex + 1 == parseInt(myImg.getAttribute("data-index"))){
            myCurrentImgIndex++;
            console.log(myCurrentImgIndex);
            let currentImg = myImg;
            let currentImgSrc = currentImg.getAttribute("src");
            myPopupImg.setAttribute("src",currentImgSrc);
            myPopup.classList.add("show");
            currentKey();
            break;
        }
    }

}
});//show the next img when clicked.

myPrevBtn.addEventListener("click",function prev(){
    let flag = false;

        for (let key of myPopoutKeys) {
            key.classList.remove("active");
        }// remove "active" from all keys.

        for(let myImg of myImges){
            if(myCurrentImgIndex == 0){
                myCurrentImgIndex = myImges.length-1;
                let currentImg = myImges[myCurrentImgIndex];
                let currentImgSrc = currentImg.getAttribute("src");
                myPopupImg.setAttribute("src",currentImgSrc);
                myPopup.classList.add("show");
                matchKeyToImg();
                break;
            }
            if(myCurrentImgIndex > 0){
                if(myCurrentImgIndex-1 == parseInt(myImg.getAttribute("data-index"))){
                    myCurrentImgIndex -= 1;
                    let currentImgEle = myImg;
                    let currentImgSrc = currentImgEle.getAttribute("src");
                    myPopupImg.setAttribute("src",currentImgSrc);
                    myPopup.classList.add("show");
                    flag = true;
                    matchKeyToImg();
                }
            }
            if(flag == true){
                break;
            }
        }
    }
);//show the prev img when clicked.
window.addEventListener(`keydown`,function (event){
    if(event.key === "ArrowRight" && myPopup.classList.contains("show")){
        myNextBtn.click();
    }
    if(event.key === "ArrowLeft" && myPopup.classList.contains("show")){
        myPrevBtn.click();
    }
    else if(myPopup.classList.contains("show")){
        myPopupEle.classList.add("shake");
    }
})
myPopup.addEventListener("click",popupToggle);//close the popout img when the outside of the img is clicked.

myPopupEle.addEventListener("click",function(e){
    e.stopPropagation();
});//make sure that when the img is clicked it won't close.

myCloseBtn.addEventListener("click",popupToggle);//close the popout img when the close icon is clicked.