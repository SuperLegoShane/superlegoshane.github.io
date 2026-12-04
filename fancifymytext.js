function makeBigger() {
	alert("Hello, world!");
	document.getElementById("text-area").style.fontSize = "24pt";
}

function updateTextStyle() {
	alert("Text style updated!");
	var textArea = document.getElementById("text-area");
	var isFancy = document.getElementById("fancy-shmancy").checked;

	textArea.style.fontWeight = isFancy ? "bold" : "normal";
	textArea.style.color = isFancy ? "blue" : "black";
	textArea.style.textDecoration = isFancy ? "underline" : "none";
}

function mooText() {
	var textArea = document.getElementById("text-area");
	var sentences = textArea.value.toUpperCase().split(".");

	for (var i = 0; i < sentences.length - 1; i++) {
		var words = sentences[i].split(/(\s+)/);
		for (var j = words.length - 1; j >= 0; j--) {
			if (/\S/.test(words[j])) {
				words[j] += "-Moo";
				break;
			}
		}
		sentences[i] = words.join("");
	}

	textArea.value = sentences.join(".");
}