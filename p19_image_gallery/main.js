// select all button 
const filterButtons = document.querySelectorAll(".filter_button button");
const filterableCards = document.querySelectorAll(".filterable_cards .card");
  const cardss = document.querySelectorAll('.card');
// console.log(filterButtons,filterCards);




// define filter cards 
const filterCards = e  => {
document.querySelector(".active").classList.remove("active");
e.target.classList.add("active");

    console.log(e.target);


// iterate over each filterable card 
filterableCards.forEach(card =>{
    // Add "hide" class to hide the card initially 
    card.classList.add("hide");
    // Check if the card match the selected filter or "all" is selected 
    if(card.dataset.name === e.target.dataset.name || e.target.dataset.name === "all"){
        card.classList.remove("hide");
    }
});
};
// Add click listener to each filter button 
filterButtons.forEach(button => button.addEventListener("click",filterCards) );

// download 
   const buttons = document.querySelectorAll('.btn');
    const cards = document.querySelectorAll('.image-card');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelector('.active').classList.remove('active');
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        cards.forEach(card => {
          if (filter === 'all' || card.classList.contains(filter)) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

     // ===== Upload Preview =====
   const imageUpload = document.getElementById('imageUpload');
const gallery = document.getElementById('gallery');

imageUpload.addEventListener('change', function() {
  const files = Array.from(this.files);
  
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const card = document.createElement('div');
      card.classList.add('card');
      
      const img = document.createElement('img');
      img.src = e.target.result;
      
      card.appendChild(img);
      gallery.appendChild(card);
    }
    reader.readAsDataURL(file);
    // zoom 
cardss.forEach(card => {
  card.addEventListener('mouseenter', () => {
    // sabhi cards ka z-index reset karo
    cardss.forEach(c => c.classList.remove('active'));
    // current card ka z-index badhao
    card.classList.add('active');
  });

  card.addEventListener('mouseleave', () => {
    card.classList.remove('active');
  });
});

  });
});

    // ===== Image Hover Zoom =====
    const images = document.querySelectorAll('.img-container img');
    const dim = document.getElementById('dim');

    images.forEach(img => {
      img.addEventListener('mouseenter', () => {
        img.classList.add('zoomed');
        dim.classList.add('active');
      });

      img.addEventListener('mouseleave', () => {
        img.classList.remove('zoomed');
        dim.classList.remove('active');
      });

      dim.addEventListener('click', () => {
        img.classList.remove('zoomed');
        dim.classList.remove('active');
      });
    });


    // fix
  

cardss.forEach(card => {
  card.addEventListener('mouseenter', () => {
    // sabhi cards ka z-index reset karo
    cardss.forEach(c => c.classList.remove('active'));
    // current card ka z-index badhao
    card.classList.add('active');
  });

  card.addEventListener('mouseleave', () => {
    card.classList.remove('active');
  });
});

