function wwx () {
    let text = int.value
    if( text != '' ){
        let li = document.createElement('li')
        li.classList = 'liz'

        li.append(text)
        ul.append(li)
    }
    int.value = ''
}
btn.addEventListener('click', wwx)
