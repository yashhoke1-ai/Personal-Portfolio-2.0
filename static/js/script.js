document.addEventListener("DOMContentLoaded", () => {
    const starfield = document.getElementById('starfield');
    const numberOfStars = 200;

    // 1. Generate static twinkling stars
    for (let i = 0; i < numberOfStars; i++) {
        createStar();
    }

    function createStar() {
        const star = document.createElement('div');
        star.classList.add('star');
        
        const size = Math.random() * 2 + 1 + 'px';
        star.style.width = size;
        star.style.height = size;
        
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        
        star.style.animationDuration = Math.random() * 3 + 2 + 's';
        star.style.animationDelay = Math.random() * 5 + 's';
        
        starfield.appendChild(star);
    }

    // 2. Generate shooting stars (meteors)
    function createMeteor() {
        const meteor = document.createElement('div');
        meteor.classList.add('meteor');
        
        meteor.style.top = Math.random() * -50 + 'px';
        meteor.style.left = Math.random() * 120 - 10 + '%';
        
        const length = Math.random() * 130 + 120 + 'px';
        meteor.style.width = length;

        const duration = Math.random() * 0.8 + 0.6 + 's'; 
        meteor.style.animation = `fall ${duration} ease-in forwards`;

        starfield.appendChild(meteor);

        setTimeout(() => {
            meteor.remove();
        }, parseFloat(duration) * 1000);
    }

    setInterval(createMeteor, 500);

    // 3. Theme Toggle Functionality (Sun / Moon Switcher)
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        // Switch icon shape between sun and moon
        if (document.body.classList.contains('light-mode')) {
            themeToggleBtn.classList.replace('fa-sun', 'fa-moon');
        } else {
            themeToggleBtn.classList.replace('fa-moon', 'fa-sun');
        }
    });

    // 4. Interactive Skill Filtering (All / Frontend / Backend / Tools)
    const filterButtons = document.querySelectorAll('.btn-filter');
    const skillItems = document.querySelectorAll('.skill-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            document.querySelector('.btn-filter.active').classList.remove('active');
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            skillItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                } else {
                    if (item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                }
            });
        });
    });

    // 5. Navbar active link indicator on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});