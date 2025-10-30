
let al = document.createElement('div') 
al.classList = 'container'
 document.body.append(al)


 let al1  = document.createElement('div')
 al1.classList = 'block'

al.append(al1)

let al2 = document.createElement('h1')
al2.innerHTML = 'Programmirovanie'
al2.classList = 'prog'
al1.append(al2)

let int = document.createElement('input')
int.setAttribute('placeholder', 'текст жаз .....')
int.style.color = 'rgba(44, 14, 86, 1)'
int.classList = 'int'
al1.append(int)
 
let btn = document.createElement('button')
btn.innerHTML = 'отправить'
btn.classList = 'btn'
al1.append(btn)

let ul = document.createElement('ul')
ul.classList = 'ulu'
al1.append(ul)
