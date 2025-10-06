// DomLoad
document.addEventListener("DOMContentLoaded", () => {
    const closeButton = document.getElementById('dis-close-icon');
    
    closeButton.addEventListener('click', () => {
        const prevLang = localStorage.getItem("preferredLanguage");
        localStorage.setItem('prevLang', prevLang);
    });

    setTimeout(() => {
        const element = document.querySelector('.dont-translate.bhashini-skip-translation.bhashini-dropdown-btn-text');
        const value = element?.innerHTML.trim(); // Get the text and trim any extra whitespace

        const prevLang = localStorage.getItem('prevLang');
        const preferredLang = localStorage.getItem('preferredLanguage');

      /*  if (isContentTranslated && !prevLang) {
            showModal(value);
        } else if (prevLang && preferredLang !== prevLang) {
            showModal(value);
        } */
        
        if (prevLang !== "null" && preferredLang !== prevLang && preferredLang !== "en") {
            showModal(value);
        }

        const toggleTranslationDisplay = (display) => {
            $('#bhashini-translation').css('display', display);
        };

        $('.chat_img1').click(() => toggleTranslationDisplay('none'));
        $('.chat_img2').click(() => toggleTranslationDisplay('block'));
        $('.chat_bot_icon').click(() => toggleTranslationDisplay('block'));

        const hoverElements = [
            '.left80',
            '.topdata',
            '.topdata_tooltip',
            'li.divider-vertical',
            '.d-md-block .nav-item .topdata:first'
        ];

        hoverElements.forEach(selector => {
            $(selector).hover(
                () => toggleTranslationDisplay('none'), // Mouse enters
                () => toggleTranslationDisplay('block') // Mouse leaves
            );
        });
        
        if ($('#0').length) { 
    		$('li:nth-child(5) a').addClass('bhashini-skip-translation'); 
             
    			}

    }, 1000); // Delay of 1000 milliseconds (1 second)
});

function showModal(language) {
   // document.getElementById('modalText').innerHTML = '<p>The contents have been translated from English version using AI capabilities.  In case of any ambiguity or doubt, users are advised to refer to the English contents for clarity. The information, material, advices, suggestions, illustrations notifications, circulars etc. are collectively stated "the content" in this website. If the said content contains any mistakes, omissions, inaccuracies and typographical errors, etc. SBI assumes no responsibility thereof. SBI makes no warranty or representation regarding any content provided through this website and disclaims its liabilities in respect thereof. Any action on your part on the basis of the said content is at your own risk and responsibility. SBI reserves its right to correct any part of the said content at any time as and when required at its sole discretion. The content of this website shall not be displayed or printed in any form in part or whole without the prior written approval of SBI (State Bank of India).</p><p><b>As the translated content here is AI generated, we request for suggestions for improvement of the content. </b></p> <p>Link for providing suggestions: <a href="https://bhashini.gov.in/bhashadaan/en/home" target="_blank">https://bhashini.gov.in/bhashadaan/en/home</a></p>';
    //+ language
    document.getElementById('languageModal').style.display = "block";

    // Initially disable closing by clicking outside
    //document.getElementById('languageModal').style.pointerEvents = "none"; // Disable clicks
}

function closeModal() {
    document.getElementById('languageModal').style.display = "none";
    sessionStorage.removeItem('showPopup');
}
