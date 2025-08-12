      // JavaScript for FAQ accordion functionality
      document.addEventListener('DOMContentLoaded', () => {
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(item => {
          const question = item.querySelector('.faq-question');
          question.addEventListener('click', () => {
            // Toggle the 'active' class on the clicked FAQ item
            item.classList.toggle('active');

            // Close other open FAQ items
            faqItems.forEach(otherItem => {
              if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
              }
            });
          });
        });
      });


