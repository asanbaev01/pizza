let container = document.createElement('div')
container.classList = 'container'
document.body.append(container)

let block = document.createElement('div')
block.classList = 'block'
container.append(block)

let h1 = document.createElement('h1')
h1.classList = 'regis'
h1.innerHTML = 'Register Now'
block.append(h1)

let input = document.createElement('input')
input.classList = 'int'
input.setAttribute('placeholder', 'e - mail') 
 input.value = ''
block.append(input)

let input2 = document.createElement('input')
input2.classList = 'int2'
input2.setAttribute('placeholder', 'password')
block.append(input2)

let input3 = document.createElement('input')
input3.classList = 'int3'
input3.setAttribute('placeholder', 'confirm password')
block.append(input3)

let btn = document.createElement ('button')
btn.classList = 'btn'
btn.textContent = 'Register'
block.append(btn)



