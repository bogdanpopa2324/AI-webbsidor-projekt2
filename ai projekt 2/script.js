<!-- script.js -->
<script>
// Enkel JavaScript för interaktivitet
document.addEventListener('DOMContentLoaded', function() {
    const ctaButton = document.getElementById('cta-button');
    
    // Knapp-funktionalitet
    ctaButton.addEventListener('click', function() {
        alert('Tack för ditt intresse! Vi kontaktar dig snart.');
        
        // Lägg till en liten animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
    
    // Smooth scrolling för navigation
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Enkel feedback för navigation
            const linkText = this.textContent;
            console.log(`Navigerar till: ${linkText}`);
            
            // Visa meddelande (i ett riktigt projekt skulle detta navigera till rätt sektion)
            const message = linkText === 'Hem' ? 'Du är redan på startsidan!' :
                           linkText === 'Om oss' ? 'Om oss-sidan kommer snart!' :
                           'Kontaktsidan utvecklas för närvarande!';
            
            setTimeout(() => {
                alert(message);
            }, 100);
        });
    });
    
    // Lägg till fade-in effekt när sidan laddas
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Enkel funktion för att visa webbsidans status
function showPageInfo() {
    console.log('Swedish Technology - Företagssida laddad');
    console.log('Skapad för Visual Studio Code projekt');
}

// Kör funktionen när sidan laddas
showPageInfo();
</script>
// Theme Toggle Funktionalitet
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

// Kolla om användaren har sparat ett tema
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.textContent = '☀️';
}

// Theme Toggle Funktionalitet (utan localStorage)
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
let isDarkMode = false;

themeToggle.addEventListener('click', function() {
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-mode');
        themeIcon.textContent = '🌙';
    }
    
    // Animation för knappen
    this.style.transform = 'rotate(360deg) scale(1.2)';
    setTimeout(() => {
        this.style.transform = 'scale(1)';
    }, 300);
});