
console.log("Portfolio script running...");

const sidebar = document.querySelector('.sidebar');
const hamburger = document.querySelector('.hamburger');
const ham = document.querySelector('.ham');
const cross = document.querySelector('.cross');

function updateIcons(){
    if(sidebar.classList.contains('sidebarGo')){
        ham.style.display = 'block';
        cross.style.display = 'none';
    }else{
        ham.style.display = 'none';
        cross.style.display = 'block';
    }
}

hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('sidebarGo');
    updateIcons();
});

if(window.innerWidth <= 900){
    sidebar.classList.add('sidebarGo');
}else{
    sidebar.classList.remove('sidebarGo');
}
updateIcons();

window.addEventListener('resize', () => {
    if(window.innerWidth > 900){
        sidebar.classList.remove('sidebarGo');
    }else{
        sidebar.classList.add('sidebarGo');
    }
    updateIcons();
});

const typing = document.getElementById('typing');
const words = ['Frontend Developer', 'AI & ML Student', 'DSA Enthusiast'];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){
    if(!typing) return;
    const current = words[wordIndex];
    typing.textContent = deleting ? current.substring(0, charIndex--) : current.substring(0, charIndex++);

    if(!deleting && charIndex > current.length + 8){
        deleting = true;
    }
    if(deleting && charIndex < 0){
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }
    setTimeout(typeEffect, deleting ? 55 : 95);
}
typeEffect();

const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.sidebar a').forEach(link => {
    if(link.getAttribute('href') === currentPage){
        link.classList.add('active');
    }
});

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });
},{threshold:0.15});
revealItems.forEach(item => observer.observe(item));

const contactForm = document.getElementById('contactForm');
const whatsappBtn = document.getElementById('whatsappBtn');
const phoneNumber = '919554381467';

function getFormMessage(){
    const name = document.getElementById('name')?.value || '';
    const email = document.getElementById('email')?.value || '';
    const phone = document.getElementById('phone')?.value || '';
    const message = document.getElementById('message')?.value || '';
    return {name,email,phone,message};
}

function updateWhatsAppLink(){
    if(!whatsappBtn) return;
    const data = getFormMessage();
    const text = `Hello Vivek, my name is ${data.name || 'Visitor'}. ${data.message || 'I want to connect with you.'} Email: ${data.email || 'Not provided'} Phone: ${data.phone || 'Not provided'}`;
    whatsappBtn.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
}

document.querySelectorAll('#contactForm input, #contactForm textarea').forEach(input => {
    input.addEventListener('input', updateWhatsAppLink);
});
updateWhatsAppLink();

if(contactForm){
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = getFormMessage();
        alert('Thank you for contacting me! Your email app will open now.');
        const subject = encodeURIComponent('Portfolio Contact from ' + data.name);
        const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\n\nMessage:\n${data.message}`);
        window.location.href = `mailto:vivekkumar979545@gmail.com?subject=${subject}&body=${body}`;
        contactForm.reset();
        updateWhatsAppLink();
    });
}
