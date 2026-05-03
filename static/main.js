// Menu

const mainMenuTrigger = document.querySelector(".menu-trigger")
const mainMenuContainer = document.querySelector(".main-menu-container")

mainMenuTrigger.addEventListener("click", function () {
  mainMenuContainer.classList.toggle("main-menu-opened")
})

let allComments = [
  "Цей кадр нереально крутий!",
  "Ти вмієш дивувати! Кожен кадр - поєднання життєлюбності і краси",
  "Спинися мить, прекрасна ти!",
  "Просто супер! Як тобі це вдається?",
  "Це просто шедевр мистецтва",
  "В цьому штучному світі так приємно знайти щось натуральне",
  "Клас",
  "Нереальночудово!",
  "А ти вмієш дивувати",
  "Це фото так і проситься в рамочку на стіну",
]
let allDescriptions = [
  "Коли радості немає меж",
  "Любов в кожному пікселі",
  "Фото заряджене позитивом",
  "Зловив дзен",
  "Як мало потрібно для щастя",
  "Знали б ви що в мене на умі!",
  "Show must go on",
  "Good vibes only",
  "My inspiration",
  "On my way to paradise",
  "Що це, якщо не любов?",
]

function generateRandomElement(array) {
  const randomNumber = Math.floor(Math.random() * (array.length - 1))
  return array[randomNumber]
}

function generatePicturesDB(number) {
  let pictures = []
  for (let i = 0; i < number; i++) {
    let comments = []
    for (let i = 0; i < Math.floor(Math.random() * 10); i++) {
      const randomComment = generateRandomElement(allComments)
      comments.push(randomComment)
    }
    let pictureExample = {
      src: `../static/img/photos/${i}.jpg`,
      likes: Math.floor(Math.random() * 100),
      effect: "none",
      description: generateRandomElement(allDescriptions),
      comments: comments,
      commenstNumber: comments.length,
    }
    pictures.push(pictureExample)
  }
  return pictures
}

let picturesDB = generatePicturesDB(25)
console.log(picturesDB)

function showPictures(photosArray) {
  let picturesTemplate = document.querySelector("#templatePictureExample")
  let pictureExample = picturesTemplate.content.querySelector(".pictureExample")
  let picturesContainer = document.querySelector(".picturesContainer")
  for (let i = 0; i < photosArray.length; i++) {
    let photoBlock = pictureExample.cloneNode(true)
    photoBlock.querySelector(".pictureImg").src = photosArray[i].src
    photoBlock.querySelector(".pictureImg").style.filter = photosArray[i].effect
    photoBlock.querySelector(".pictureComments").innerText = photosArray[i].commenstNumber
    photoBlock.querySelector(".pictureStars").innerText = photosArray[i].likes
    picturesContainer.append(photoBlock)
  }
}

showPictures(picturesDB)

function showCheckedPictures(picture) {
  let openedPictureContainer = document.querySelector(".openedPictureContainer")
  openedPictureContainer.querySelector(".openedPictureImg").src = picture.src
  openedPictureContainer.querySelector(".openedPictureImg").style.filter = picture.filter
  openedPictureContainer.querySelector(".decriptionText").innerText = picture.description
  openedPictureContainer.querySelector(".pictureComments").innerText = picture.commenstNumber
  openedPictureContainer.querySelector(".pictureStars").innerText = picture.likes
  let commentsContainer = document.querySelector(".pictureCommentsContainer")
  let commentTemplate = document.querySelector("#commentTemplate").content.querySelector(".commentBlock")
  for (let i = 0; i < picture.comments.length; i++) {
    let comment = commentTemplate.cloneNode(true)
    comment.querySelector(".commentText").innerText = picture.comments[i]
    commentsContainer.append(comment)
  }
  openedPictureContainer.classList.remove("hidden")
}

let picturesContainer = document.querySelector(".picturesContainer")
picturesContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("pictureImg")) {
    for (let i = 0; i < picturesDB.length; i++) {
      if (picturesDB[i].src === e.target.getAttribute("src")) {
        showCheckedPictures(picturesDB[i])
        break
      }
    }
  }
})

let closeButton = document.querySelector(".closeButton")
closeButton.addEventListener("click", (e) => {
  document.querySelector(".openedPictureContainer").classList.add("hidden")
  commentsContainer.innerHTML = ""
})

/* Форма завантаження зображення */
let inputUploadFile = document.querySelector("#inputUploadFile")
inputUploadFile.addEventListener("change", () => {
  if (inputUploadFile.files[0].type.includes("image")) {
    let reader = new FileReader()
    reader.readAsDataURL(inputUploadFile.files[0])
    reader.addEventListener("load", () => {
      let uploadImage = document.querySelector(".uploadImage")
      uploadImage.src = reader.result
      let uploadImageOverlay = document.querySelector(".uploadImageOverlay")
      uploadImageOverlay.classList.remove("hidden")
    })
  }
})
