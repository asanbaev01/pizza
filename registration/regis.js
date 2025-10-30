
btn.addEventListener('click', () => {
  let email = input.value.trim()
  let password = input2.value.trim()
  let confirm = input3.value.trim()

    if (email == '' || password == '' || confirm == '') {
    return 
  }
 
  let aal = document.createElement('a')
  aal.href = 'https://ereg.e-gov.kg/index.php?lng=en'  
  aal.click()                       
})

 input.value = ''
  input2.value = ''
  input3.value = ''
