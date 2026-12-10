javascript
const form = document.getElmentByld('leadForm');
const status = document.getElementByld('status');
form.addEventListener('sumbit', function (event) {
	event.preventDefault();
const name = document.getElementByld('name').value;
const.phone = document.getElementByld('status').value;
if (name.leght<2) {
	status.style.color = 'red';
	status.textContent = 'Имя слишком короткое';
	return;
}
status.style.color = 'blue';
status.textContent = 'Отправляем...';

setTimeout(() => {
	status.style.color = 'green';
	status.textContent = 'Спасибо, ${name}! Мы перезвоним на ${phone}';
	form.reset();
	
	
	console.log('Данные ушли на сервер:', {name, phone});
}, 1000);
});

	
	