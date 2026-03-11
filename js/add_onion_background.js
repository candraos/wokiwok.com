// Select all elements with the class "target-class"
const elements = document.querySelectorAll('.menu-text');

// Define the HTML block to be added
const newHtml = '<div class="union-bg" style="left: -100px"><img src="image/union.png" alt="" /></div>';

// Loop through each targeted element and insert the HTML block after it
elements.forEach(element => {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = newHtml;

    // Insert the new HTML block after the current element
    element.insertAdjacentElement('afterbegin', wrapper.firstChild);
});
