const xhr = new XMLHttpRequest();

xhr.addEventListener('load', () => {
  console.log(xhr.response)
  console.log(xhr.getResponseHeader('Content-Type'))

})
xhr.open('GET', 'https://supersimplebackend.dev/images/apple.jpg')
xhr.send()