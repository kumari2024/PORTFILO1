        document.addEventListener('DOMContentLoaded', (event) => {
            
           
            const menuToggle = document.querySelector('.menu-toggle');
            const navLinks = document.getElementById('nav-links');

            menuToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times'); 
            });

            navLinks.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    if (window.innerWidth <= 768) {
                        navLinks.classList.remove('active');
                        const icon = menuToggle.querySelector('i');
                        icon.classList.add('fa-bars');
                        icon.classList.remove('fa-times');
                    }
                });
            });

           
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    if (!this.classList.contains('resume-btn')) {
                        e.preventDefault();
                        
                        const targetId = this.getAttribute('href');
                        const targetElement = document.querySelector(targetId);

                        if (targetElement) {
                            
                            const offset = targetId === '#home' ? 0 : document.querySelector('.navbar').offsetHeight;

                            window.scrollTo({
                                top: targetElement.offsetTop - offset,
                                behavior: 'smooth'
                            });
                        }
                    }
                });
            });


            document.querySelector('.contact-form').addEventListener('submit', function(e) {
                e.preventDefault();
                console.log('Form submission received (Visual only)। User should use direct email or links।');
            });


            const skillsSection = document.getElementById('skills');
            const barFills = document.querySelectorAll('.bar-fill');
            let hasAnimated = false;

            const animateBars = () => {
                if (!hasAnimated) {
                    barFills.forEach(bar => {
                      
                        const targetWidth = bar.style.width; 
                        bar.style.width = targetWidth;
                    });
                    hasAnimated = true;
                }
            };


            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateBars();
                        observer.unobserve(skillsSection); 
                    }
                });
            }, { threshold: 0.5 }); 

            if (skillsSection) {
                observer.observe(skillsSection);
            }

            const sections = document.querySelectorAll('section');
            const navLink = document.querySelectorAll('#nav-links a');

            const options = {
                root: null,
                threshold: 0.3, 
                rootMargin: "-20% 0px -20% 0px"
            };

            const observerCallback = (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const currentId = entry.target.id;
                        
                       
                        navLinks.forEach(link => link.classList.remove('active'));

                        
                        const activeLink = document.querySelector(`#nav-links a[href="#${currentId}"]`);
                        if (activeLink) {
                            activeLink.classList.add('active')
                        }
                    }
                });
            };

            const sectionObserver = new IntersectionObserver(observerCallback, options);

            sections.forEach(section => {
                sectionObserver.observe(section);
            });
        });