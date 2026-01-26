// =====================
// GALLERY POPUP / SLIDER
// =====================

const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

const galleryModal = document.getElementById("galleryModal");
const openGalleryBtns = document.querySelectorAll(".openGallery");
const closeGalleryBtn = document.getElementById("closeGallery");


let currentSlide = 0;
let autoSlideInterval;

// Show a specific slide
function showSlide(index) {
  slides.forEach(slide => {
    slide.classList.remove("active");
    slide.style.left = "0"; // force alignment
  });
  slides[index].classList.add("active");
}

// Start auto-slide
function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 4000);
}

// Stop auto-slide
function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

// Open gallery modal
openGalleryBtns.forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    galleryModal.style.display = "flex";
    currentSlide = 0;
    showSlide(currentSlide);
    startAutoSlide();
  });
});

// Close gallery modal
closeGalleryBtn.addEventListener("click", () => {
  galleryModal.style.display = "none";
  stopAutoSlide();
});

// Click outside modal closes it
galleryModal.addEventListener("click", (e) => {
  if (e.target === galleryModal) {
    galleryModal.style.display = "none";
    stopAutoSlide();
  }
});

// Next / Prev buttons
nextBtn.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
  stopAutoSlide();
  startAutoSlide();
});

prevBtn.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
  stopAutoSlide();
  startAutoSlide();
});

// Close modal with ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (galleryModal.style.display === "flex") galleryModal.style.display = "none";
    if (bookingModal && bookingModal.style.display === "flex") bookingModal.style.display = "none";
    if (thankYouModal.style.display === "flex") thankYouModal.style.display = "none";
  }
});



// =====================
// BOOKING MODAL
// =====================

const bookingModal = document.getElementById("bookingModal");
const openBookingBtns = document.querySelectorAll(".openBooking");
const closeBookingBtn = document.getElementById("closeBooking");
const form = document.getElementById("bookingForm");

const thankYouModal = document.getElementById("thankYouModal");
const thankTitle = document.getElementById("thankTitle");
const thankMessage = document.getElementById("thankMessage");
const whatsappLink = document.getElementById("whatsappLink");

const webAppURL = "https://script.google.com/macros/s/AKfycbxTYpGgXk0j1UXIiZujQ9DDCwttIPjHnGPxVZ9xb5Ed2VUIDX5uSrT3ImPPT-nc2q___w/exec";

// Open booking modal
openBookingBtns.forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    bookingModal.style.display = "flex";
  });
});

// Close booking modal
closeBookingBtn.addEventListener("click", () => {
  bookingModal.style.display = "none";
});

// Submit booking form
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Collect form data
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const bookingType = document.getElementById("bookingType").value;
  const eventDate = document.getElementById("eventDate").value;
  const eventTime = document.getElementById("eventTime").value;

  // Send to Google Sheets
  fetch(webAppURL, {
    method: "POST",
    body: JSON.stringify({
      name,
      phone,
      bookingType,
      eventDate,
      eventTime
    })
  })
  .then(response => response.json())
  .then(data => {
    console.log("Booking saved:", data);

    // Show thank you modal
    bookingModal.style.display = "none";
    thankTitle.textContent = `Thank you, ${name}!`;
    thankMessage.textContent = `Your booking request has been submitted. We’ll contact you via ${phone}. Kindly proceed to WhatsApp for more info.`;

    // WhatsApp message
    const rawMessage =
`Hello *Gidam Parks & Gardens* 👋

*Name:* ${name}
*Phone:* ${phone}
*Booking Type:* ${bookingType}
*Event Date:* ${eventDate}
*Event Time:* ${eventTime}

I would like to proceed with my booking.`;

    const message = encodeURIComponent(rawMessage);
    const whatsappNumber = "2348037998324";
    whatsappLink.href = `https://wa.me/${whatsappNumber}?text=${message}`;

    thankYouModal.style.display = "flex";
  })
  .catch(err => {
    console.error("Error saving booking:", err);
    // alert("Oops! Something went wrong. Try again.");
    document.getElementById("error").textContent = "Oops! Check your internet connection and try again later.";
  });
});

// Click outside modals to close
window.addEventListener("click", (e) => {
  if (e.target === bookingModal) bookingModal.style.display = "none";
  if (e.target === thankYouModal) thankYouModal.style.display = "none";
});




// Copy text

const button = document.getElementById('copyButton');
    const message = document.getElementById('copyMessage');

    button.addEventListener('click', () => {
        const textToCopy = button.textContent;
        navigator.clipboard.writeText(textToCopy).then(() => {
            message.style.opacity = 1; // show message
            setTimeout(() => {
                message.style.opacity = 0; // hide after 1.5s
            }, 1500);
        });
    });



    // FAQ

    
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {

      // Close all others
      faqQuestions.forEach(q => {
        if (q !== question) {
          q.classList.remove('active');
        }
      });

      // Toggle clicked one
      question.classList.toggle('active');
    });
  });



  const animatedItems = document.querySelectorAll(".animate");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

animatedItems.forEach(item => observer.observe(item));




  const cards = document.querySelectorAll(".card");

function triggerCardAnimation() {
  const triggerPoint = window.innerHeight * 0.8;

  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < triggerPoint) {
      card.classList.add("animate");
    }
  });
}

window.addEventListener("scroll", triggerCardAnimation);
window.addEventListener("load", triggerCardAnimation);





const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", (e) => {
  e.stopPropagation();
  hamburger.classList.toggle("active");
  mobileMenu.classList.toggle("active");
});

document.addEventListener("click", (e) => {
  if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
    mobileMenu.classList.remove("active");
    hamburger.classList.remove("active");
  }
});



// email js bk popout

function showToast(message, type = "success") {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}


function openUI(type, title, message) {
  const overlay = document.getElementById("uiOverlay");
  const icon = document.getElementById("uiIcon");

  icon.className = `ui-icon ${type}`;
  document.getElementById("uiTitle").textContent = title;
  document.getElementById("uiMessage").textContent = message;

  overlay.classList.add("active");
}

function closeUI() {
  document.getElementById("uiOverlay").classList.remove("active");
}
