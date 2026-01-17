/**
 * Government Boys Middle School - Main JavaScript File
 * This file contains all the interactive functionality for the school website
 */

document.addEventListener('DOMContentLoaded', function() {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileMenuBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
      
      // Toggle aria-expanded attribute for accessibility
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true' || false;
      mobileMenuBtn.setAttribute('aria-expanded', !expanded);
    });
  }
  
  // Timetable Tabs
  const tabButtons = document.querySelectorAll('.tab-btn');
  const timetableTables = document.querySelectorAll('.timetable-table');
  
  if (tabButtons.length > 0) {
    tabButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Remove active class from all buttons and tables
        tabButtons.forEach(btn => btn.classList.remove('active'));
        timetableTables.forEach(table => table.classList.remove('active'));
        
        // Add active class to clicked button and corresponding table
        button.classList.add('active');
        const targetTable = document.getElementById(button.getAttribute('data-target'));
        if (targetTable) {
          targetTable.classList.add('active');
        }
      });
    });
  }
  
  // Gallery Filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        // Show/hide gallery items based on filter
        galleryItems.forEach(item => {
          if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }
  
  // FAQ Accordion
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  if (faqQuestions.length > 0) {
    faqQuestions.forEach(question => {
      question.addEventListener('click', function() {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
          item.classList.remove('active');
        });
        
        // Toggle active class on clicked item
        if (!isActive) {
          faqItem.classList.add('active');
        }
        
        // Toggle icon
        const icon = question.querySelector('.faq-toggle i');
        if (icon) {
          if (!isActive) {
            icon.classList.remove('fa-plus');
            icon.classList.add('fa-minus');
          } else {
            icon.classList.remove('fa-minus');
            icon.classList.add('fa-plus');
          }
        }
      });
    });
  }
  
  // Form Validation
  const contactForm = document.getElementById('contactForm');
  const inquiryForm = document.getElementById('inquiryForm');
  
  function validateForm(form) {
    if (!form) return;
    
    form.addEventListener('submit', function(event) {
      event.preventDefault();
      
      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');
      
      // Check required fields
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('error');
        } else {
          field.classList.remove('error');
        }
      });
      
      // Email validation
      const emailField = form.querySelector('input[type="email"]');
      if (emailField && emailField.value.trim()) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailField.value)) {
          isValid = false;
          emailField.classList.add('error');
        }
      }
      
      // Phone validation
      const phoneField = form.querySelector('input[type="tel"]');
      if (phoneField && phoneField.value.trim()) {
        const phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(phoneField.value)) {
          isValid = false;
          phoneField.classList.add('error');
        }
      }
      
      if (isValid) {
        // In a real application, you would submit the form to a server
        // For this demo, we'll just show a success message
        const formContainer = form.parentElement;
        formContainer.innerHTML = `
          <div class="success-message">
            <i class="fas fa-check-circle"></i>
            <h3>Thank you for your submission!</h3>
            <p>We have received your message and will get back to you soon.</p>
          </div>
        `;
      }
    });
    
    // Remove error class on input
    const formInputs = form.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
      input.addEventListener('input', function() {
        input.classList.remove('error');
      });
    });
  }
  
  // Initialize form validation
  validateForm(contactForm);
  validateForm(inquiryForm);
  
  // Smooth scroll for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(event) {
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        event.preventDefault();
        window.scrollTo({
          top: targetElement.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Add animation classes on scroll
  function revealOnScroll() {
    const revealElements = document.querySelectorAll('.reveal');
    
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (elementTop < windowHeight - 100) {
        element.classList.add('revealed');
      }
    });
  }
  
  // Initialize animations
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Check on initial load
});