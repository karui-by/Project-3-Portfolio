const section = document.querySelector('assets/compressed_wallofeyes.mp4')
const vid = section.querySelector('video')

vid.pause()

const scroll = () => {
    const distance = window.scrolly - section.offsetTop
}

Scroll()
window.addEventListener('scroll', scroll)
