// menu baar css
  const hamburgerIcon = document.getElementById("hamburgerIcon");
    const sideMenu = document.getElementById("side-menu");
    const overlay = document.getElementById("overlay");
    const closeBtn = document.getElementById("close-menu-btn");

    hamburgerIcon.addEventListener("click", () => {
      sideMenu.classList.add("active");
      overlay.classList.add("active");
    });

    function closeMenu() {
      sideMenu.classList.remove("active");
      overlay.classList.remove("active");
    }

    overlay.addEventListener("click", closeMenu);
    closeBtn.addEventListener("click", closeMenu);

    //drpdown open 
 document.querySelectorAll('.dropdown-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const parent = btn.closest('.has-dropdown');
        parent.classList.toggle('open');
      });
    });

// datepicker code
    const dateInput = document.getElementById("dateRange");
    $(dateInput).daterangepicker(
      {
        opens: "center",
        autoUpdateInput: false,
        locale: {
          format: "MMM D, YYYY",
          cancelLabel: "Clear",
          applyLabel: "Apply",
        },
      },
      function (start, end) {
        dateInput.value = `${start.format("MMM D, YYYY")} â€” ${end.format(
          "MMM D, YYYY"
        )}`;
        console.log("Start Date Selected:", start.format("YYYY-MM-DD"));
        console.log("End Date Selected:", end.format("YYYY-MM-DD"));
      }
    );

    $(dateInput).on("apply.daterangepicker", function (ev, picker) {
      dateInput.value = `${picker.startDate.format(
        "MMM D, YYYY"
      )} â€” ${picker.endDate.format("MMM D, YYYY")}`;
    });

    $(dateInput).on("cancel.daterangepicker", function () {
      dateInput.value = "";
    });







//sticky header
  const bookingForm = document.getElementById("bookingForm");
      const stickyOffset =
        bookingForm.getBoundingClientRect().top + window.scrollY;

      const placeholder = document.createElement("div"); // For avoiding layout jump

      window.addEventListener("scroll", () => {
        if (window.scrollY >= stickyOffset) {
          // Apply sticky class when it reaches top of viewport
          if (!bookingForm.classList.contains("sticky-booking")) {
            bookingForm.classList.add("sticky-booking");

            // Add placeholder to prevent layout shift
            // placeholder.style.height = bookingForm.offsetHeight + "px";
            bookingForm.parentNode.insertBefore(placeholder, bookingForm);
          }
        } else {
          if (bookingForm.classList.contains("sticky-booking")) {
            bookingForm.classList.remove("sticky-booking");

            // Remove placeholder
            if (placeholder.parentNode) {
              placeholder.parentNode.removeChild(placeholder);
            }
          }
        }
      });


  // click the video open 
      const playButton = document.getElementById("playButton");
  const videoIframe = document.getElementById("videoIframe");

  playButton.addEventListener("click", () => {
    playButton.style.display = "none";
    videoIframe.src = "https://www.youtube.com/embed/3KKUFc4h0FY?autoplay=1";
    videoIframe.style.display = "block";
  });

  // all the swiper 
   const swiper = new Swiper('.card-img', {
      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
    });

     const swiper1 = new Swiper(".mySwiper", {
      slidesPerView: 1,
      spaceBetween: 20,
      navigation: {
        nextEl: "#nextBtn",
        prevEl: "#prevBtn",
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        }
      }
    });

     const propertySlider = new Swiper('.property-slider', {
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: '.slider-nav-next',
      prevEl: '.slider-nav-prev',
    },
    effect: 'creative',
    creativeEffect: {
      prev: {
        shadow: true,
        translate: [0, 0, -400],
      },
      next: {
        translate: ["100%", 0, 0],
      },
    },
  });