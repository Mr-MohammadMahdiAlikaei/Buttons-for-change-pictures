const Btns = [...document.querySelectorAll('div > button')]
const Images=['images/img-4.jpg','images/img-5.jpg','images/img-6.jpg','images/img-7.jpg']



const oneBtn = document.getElementById('1st')
const twoBtn = document.getElementById('2nd')
const threeBtn = document.getElementById('3rd')
const fourBtn = document.getElementById('4th')

const ImageSliderElm = document.getElementById('ImageSlider')
Btns.forEach(btn => {

    btn.addEventListener('click', () => {

        Btns.forEach(b => {
            b.classList.remove('bg-accent')
        })

        btn.classList.add('bg-accent')

        if (oneBtn.classList.contains('bg-accent')) {
            ImageSliderElm.setAttribute('src', Images[0])

        }
        else if (twoBtn.classList.contains('bg-accent')) {
            ImageSliderElm.setAttribute('src', Images[1])
        }
        else if (threeBtn.classList.contains('bg-accent')) {
            ImageSliderElm.setAttribute('src', Images[2])
        }
        else if (fourBtn.classList.contains('bg-accent')) {
            ImageSliderElm.setAttribute('src', Images[3])
        }

    })

})