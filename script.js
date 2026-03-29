const form = document.getElementById("form");
const submitBtn = form.querySelector('button[type="submit"]');

document.addEventListener("click", async e => {
	e.preventDefault();

	const formData = new FormData(form);
	formData.append("access_key", "a84e2c42-9c2e-493c-89c9-ae3c8007825e");

	const originalText = submitBtn.textContent;

	submitBtn.textContent = "Sending...";
	submitBtn.disabled = true;

	try {
		const response = await fetch("https://api.web3forms.com/submit", {
			method: "POST",
			body: formData,
		});

		const data = await response.json();

		if (response.ok) {
			alert("Success! Your message has been sent.");
			form.reset();
		} else {
			alert("Error: " + data.message);
		}
	} catch (error) {
		alert("Something went wrong. Please try again.");
	} finally {
		submitBtn.textContent = originalText;
		submitBtn.disabled = false;
	}
});
