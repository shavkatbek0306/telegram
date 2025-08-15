let line = document.querySelector(".fa-bars")
let settings = document.querySelector(".main_settings")
let message = document.querySelector(".main_message")
let chanel = document.querySelector(".main_chanel")


settings.style.transform = "translateX(-250px)"

line.addEventListener("click", function () {
    settings.style.transform = "translateX(0px)"
    settings.style.transition = "0.5s"
})
chanel.addEventListener("click", function () {
    settings.style.transform = "translateX(-250px)"
})
message.addEventListener("click", function () {
    settings.style.transform = "translateX(-250px)"
})

// contact


let contact_btn = document.querySelector(".contact_btn")
let contact_save = document.querySelector(".contact_save")
let main_chanel = document.querySelector(".main_chanel")
let contact_card_fullname = document.querySelector(".contact_card_fullname")
let contact_card_bio = document.querySelector(".contact_card_bio")
let contact_cards = document.querySelector(".contact_cards")
let contact_card_img = document.querySelector(".contact_card_img")

contact_cards.style.transform = "translateY(-600px)"

contact_btn.addEventListener("click", function () {
    contact_cards.style.transform = "translateY(0px)"
    contact_cards.style.transition = "1s"
})

contact_save.addEventListener("click", function () {
    // Yangi kontakt kartasi uchun elementlar yaratamiz
    let ful_name = document.createElement("h2")
    let bio = document.createElement("p")
    let main_chanel_card = document.createElement("div")
    let main_chanel_card1 = document.createElement("div")
    let main_chanel_card_img = document.createElement("img")

    let img_value = contact_card_img.value

    // Klass va atributlar
    main_chanel_card_img.className = "main_chanel_card_img"
    main_chanel_card_img.setAttribute("src", `${img_value}`)
    ful_name.className = "main_chanel_card_title"
    bio.className = "main_chanel_card_text"
    main_chanel_card.className = "main_chanel_card"
    main_chanel_card1.className = "main_chanel_card1"

    // Matnlarni inputdan olamiz
    ful_name.textContent = contact_card_fullname.value
    bio.textContent = contact_card_bio.value

    // Tuzilmani yig'amiz
    main_chanel_card.append(main_chanel_card_img)
    main_chanel_card1.append(ful_name, bio)

    // Asosiy kartalar konteynerini topamiz
    let main_chanel_cards = document.createElement("div")
    main_chanel_cards.className = "main_chanel_cards"
    // Yangi kontakt kartasini qo‘shamiz
    main_chanel_cards.append(main_chanel_card, main_chanel_card1)
    main_chanel.append(main_chanel_cards)

    contact_cards.style.transform = "translateY(-600px)"
    contact_card_fullname.value = ""
    contact_card_bio.value = ""
    contact_card_img.value = ""

})
// ...existing code...


let send_message_input = document.querySelector(".send_message_input")
let fa_paper_plane = document.querySelector(".fa-paper-plane")
let main_message_sends_lists = document.querySelector(".main_message_sends_lists")
let main_message_send_file = document.querySelector(".main_message_send_file")

fa_paper_plane.addEventListener("click", function () {
    let main_message_sends_list = document.createElement("li")
    let main_message_sends_span = document.createElement("span")
    let main_message_sends_btn = document.createElement("button")
    let main_message_sends_image = document.createElement("img")


    main_message_sends_list.className = "main_message_sends_list"
    main_message_sends_span.className = "main_message_sends_span"
    main_message_sends_btn.className = "main_message_sends_btn"
    main_message_sends_image.className = "main_message_sends_image"

    //   if (!text && !file) {
    //     return; // xabar ham, rasm ham yo'q bo'lsa, chiqmasin
    // }

    // let main_message_sends_image_value = main_message_send_file.value

    // main_message_sends_image.setAttribute("src",`${main_message_sends_image_value}`)

    let file = main_message_send_file.files[0]
    let text = send_message_input.value

    if (file) {
        let url = URL.createObjectURL(file)
        main_message_sends_image.setAttribute("src", url)
        main_message_sends_list.append(main_message_sends_image)
    }

    if (!text && !file) {
        return; // xabar ham, rasm ham yo'q bo'lsa, chiqmasin
    }

    main_message_sends_list.append(main_message_sends_span, main_message_sends_btn)
    main_message_sends_lists.append(main_message_sends_list,)

    main_message_sends_span.textContent = send_message_input.value
    main_message_sends_btn.textContent = "X"

    main_message_sends_btn.addEventListener("click", function () {
        main_message_sends_list.remove()
    })
    main_message_sends_image.addEventListener("click", function () {
        main_message_sends_image.remove()
    })

    send_message_input.value = ""
    main_message_send_file.value = ""
    send_message_input.focus()

})

let main_message_box = document.querySelector(".main_message_box")
let night_mode = document.querySelector(".night_mode")
night_mode.addEventListener("click", function () {

    if (settings.style.background === "black") {
        settings.style.background = "rgb(192, 192, 192)"
        settings.style.color = "black"

        chanel.style.background = "rgb(202, 201, 201)"
        chanel.style.color = "black"

        main_message_box.style.background = "rgb(202, 201, 201)"
        main_message_box.style.color = "black"
        
    }else{
        settings.style.background = "black"
        settings.style.color = "rgb(192, 192, 192)"

        chanel.style.background = "black"
        chanel.style.color = "rgb(192, 192, 192)"

        main_message_box.style.background = "black"
        main_message_box.style.color = "rgb(202, 201, 201)"
    }

})


