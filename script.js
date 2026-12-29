//your JS code here. If required.
let selectedColor = document.getElementById("colorSelect");
let removeBtn = document.querySelector('input[type="button"]')
removeBtn.addEventListener("click",function(){
	let selectedIndex = selectedColor.selectedIndex;
	if(selectedIndex !== -1){
		let optionsArray = Array.from(selectedColor.options);
		optionsArray.splice(selectedIndex,1);
		selectedColor.innerHTML = "";
		optionsArray.forEach(function(option){
			selectedColor.appendChild(option)
		})
	}
})