/**
 * Akshay Mishra Portfolio Website
 * Core Logic & Interactive Elements
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- STATE MANAGEMENT ---
  const state = {
    audio: {
      isPlaying: false,
      currentTrackIndex: 0,
      currentTime: 0,
      duration: 225, // default 3m 45s in seconds
      volume: 0.8,
      synthInterval: null,
      timeTicker: null,
      audioCtx: null,
      tracks: [
        {
          title: "Malang (Live)",
          album: "Malang Fest 2026",
          duration: "04:20",
          durationSec: 260,
          lyrics: [
            { time: 0, text: "[Concert Crowd Roaring - High Energy Guitar Riff]" },
            { time: 10, text: "Malang Malang main Malang Malang..." },
            { time: 22, text: "Dil mera bole Malang Malang..." },
            { time: 35, text: "Tere ishq mein yara Malang Malang..." },
            { time: 48, text: "Beparwah hokar udta phiru..." },
            { time: 60, text: "[Chorus]" },
            { time: 65, text: "Main Malang Malang, tere ishq mein Malang..." },
            { time: 78, text: "Har raasta hai ab tere sang..." },
            { time: 92, text: "[Guitar Solo - Electric Heavy Distortion]" },
            { time: 115, text: "Subah se shab tak hai tera suroor..." },
            { time: 128, text: "Ab toh mita de dil ki door..." },
            { time: 140, text: "Duniya bhula ke naachu yahan..." },
            { time: 152, text: "Tere bina suna hai jahaan..." },
            { time: 165, text: "[Chorus]" },
            { time: 170, text: "Main Malang Malang, tere ishq mein Malang..." },
            { time: 183, text: "Har raasta hai ab tere sang..." },
            { time: 200, text: "[Crowd Singing Along - Outro]" }
          ]
        },
        {
          title: "Aradhya (Theme)",
          album: "The Band Aradhya",
          duration: "03:52",
          durationSec: 232,
          lyrics: [
            { time: 0, text: "[Flute & Tabla Intro - Traditional Fusion]" },
            { time: 15, text: "Tu hi hai meri aradhya, tu hi meri saadhna..." },
            { time: 28, text: "Tere charno mein meri pehli prarthna..." },
            { time: 42, text: "Suron ki nadiya mein behta chala main..." },
            { time: 55, text: "Tere hi geeton ko gaata chala main..." },
            { time: 68, text: "[Chorus]" },
            { time: 73, text: "Aradhya! Meri rooh ka sahara..." },
            { time: 88, text: "Tu hi hai roshni, tu hi hai sitara..." },
            { time: 105, text: "[Flute Solo - Soulful Raga Bhairavi Fusion]" },
            { time: 125, text: "Kore se kagaz pe likhi teri daastan..." },
            { time: 138, text: "Tune banaya hai mera aasmaan..." },
            { time: 152, text: "Tere bin adhura hai mera sangeet..." },
            { time: 165, text: "Tu hi hai sargam, tu hi hai preet..." },
            { time: 178, text: "[Chorus]" },
            { time: 183, text: "Aradhya! Meri rooh ka sahara..." },
            { time: 198, text: "Tu hi hai roshni, tu hi hai sitara..." },
            { time: 220, text: "[Calm Keyboard Outro]" }
          ]
        },
        {
          title: "Ruhaniyat (Unplugged)",
          album: "Early College Sessions",
          duration: "03:18",
          durationSec: 198,
          lyrics: [
            { time: 0, text: "[Acoustic Guitar & Flute Intro]" },
            { time: 12, text: "Raat andheri hai, par dil mein umeed hai..." },
            { time: 25, text: "Ruhaniyat ki mehfil mein khoya naseeb hai..." },
            { time: 38, text: "Dheere se aakar koi kaanon mein bole..." },
            { time: 50, text: "Apne paron ko tu ab to khole..." },
            { time: 62, text: "[Chorus]" },
            { time: 67, text: "Yeh ruhaniyat, tera mera rishta..." },
            { time: 80, text: "Jaise aasmaan se utra koi farishta..." },
            { time: 95, text: "[Flute Bridge - Soothing Soundscape]" },
            { time: 115, text: "Kaali ghataon se ladna sikha hai..." },
            { time: 127, text: "Mohabbat bankar humne jalna sikha hai..." },
            { time: 140, text: "Subah ki kiran ab door nahi hai..." },
            { time: 152, text: "Khwabon ka tootna manzoor nahi hai..." },
            { time: 165, text: "[Chorus]" },
            { time: 170, text: "Yeh ruhaniyat, tera mera rishta..." },
            { time: 182, text: "Jaise aasmaan se utra koi farishta..." }
          ]
        },
        {
          title: "Safar (The Journey)",
          album: "Safar EP",
          duration: "04:12",
          durationSec: 252,
          lyrics: [
            { time: 0, text: "[Melodic Piano Intro]" },
            { time: 15, text: "Kore se panno pe likhi ek kahani..." },
            { time: 28, text: "Safar ki shuruat hai, baatein puraani..." },
            { time: 42, text: "Hum chal pade hain akeli sadak pe..." },
            { time: 55, text: "Sitaron ki roshni chamke falak pe..." },
            { time: 68, text: "[Chorus]" },
            { time: 73, text: "Safar hi meri manzil, safar hi sahara..." },
            { time: 88, text: "Is behte darya ka main hoon kinara..." },
            { time: 105, text: "[Guitar Arpeggio Solo]" },
            { time: 125, text: "Hawaon ka rukh bhi badalne laga hai..." },
            { time: 138, text: "Mera yeh dil ab sambhalne laga hai..." },
            { time: 152, text: "Kadam thak na jayein, rukenge nahi hum..." },
            { time: 165, text: "Har mushkil ko haskar sahenge abhi hum..." },
            { time: 178, text: "[Chorus]" },
            { time: 183, text: "Safar hi meri manzil, safar hi sahara..." },
            { time: 198, text: "Is behte darya ka main hoon kinara..." },
            { time: 220, text: "[Violin & Piano Outro]" }
          ]
        }
      ]
    },
    store: {
      products: [
        {
          id: 1,
          name: "Aradhya Limited Edition Vinyl",
          category: "Music & Vinyl",
          price: 1999,
          image: "assets/merch_vinyl.png",
          description: "180g heavy-weight black wax vinyl containing all tracks from The Band Aradhya. Features silver foil-printed sleeve art and lyric sheets."
        },
        {
          id: 2,
          name: "Signature Malang Fest Hoodie",
          category: "Apparel",
          price: 2499,
          image: "assets/merch_hoodie.png",
          description: "Premium black cotton blend hoodie. Features 'The Band Aradhya Malang Live' printed in elegant gold and red script. Super soft inner lining, double-lined hood, and customized drawstrings."
        },
        {
          id: 3,
          name: "Aradhya Guitar Picks (Set of 5)",
          category: "Accessories",
          price: 499,
          image: "assets/album_cover.png",
          description: "Premium celluloid guitar picks. Features gold foil embossing of the Aradhya monogram. Set includes various thicknesses suitable for electric and acoustic playing."
        },
        {
          id: 4,
          name: "Malang Fest Live Concert Poster",
          category: "Art & Posters",
          price: 799,
          image: "assets/hero_stage.png",
          description: "A3 size matte-finish poster featuring the official Malang Fest 2026 concert design with Akshay Mishra and The Band Aradhya on stage."
        }
      ],
      cart: []
    },
    tour: {
      selectedShow: null,
      selectedSeats: [],
      ticketTier: 'general',
      prices: {
        vip: 1499,
        general: 599
      }
    }
  };

  // --- SELECTORS ---
  const el = {
    // Navigation
    navbar: document.querySelector('.navbar'),
    navLinks: document.querySelectorAll('.nav-links a'),
    menuToggle: document.querySelector('.menu-toggle'),
    navLinksList: document.querySelector('.nav-links'),
    // Audio Player
    btnPlayPause: document.querySelector('.btn-play-pause'),
    btnPrev: document.querySelector('.btn-prev'),
    btnNext: document.querySelector('.btn-next'),
    progressFill: document.querySelector('.progress-bar-fill'),
    progressWrapper: document.querySelector('.progress-bar-wrapper'),
    timeCurrent: document.querySelector('.time-current'),
    timeDuration: document.querySelector('.time-duration'),
    playerTitle: document.querySelector('.player-track-meta h3'),
    playerAlbum: document.querySelector('.player-track-meta p'),
    playerCover: document.querySelector('.player-cover'),
    volumeSlider: document.querySelector('.volume-slider'),
    visualizerBars: document.querySelectorAll('.vis-bar'),
    trackList: document.querySelector('.track-list'),
    lyricsContent: document.querySelector('.lyrics-content'),
    releasePlayBtn: document.querySelector('.release-play-btn'),
    // Store
    storeGrid: document.querySelector('.store-grid'),
    cartBtn: document.querySelector('.cart-icon-btn'),
    cartDrawer: document.querySelector('.cart-drawer'),
    cartOverlay: document.querySelector('.cart-overlay'),
    cartClose: document.querySelector('.cart-close-btn'),
    cartItems: document.querySelector('.cart-items-wrapper'),
    cartBadge: document.querySelector('.cart-badge'),
    cartSubtotal: document.querySelector('.cart-subtotal-price'),
    checkoutBtn: document.querySelector('.btn-checkout'),
    // Modals
    modalOverlay: document.getElementById('modal-overlay'),
    modalContainer: document.querySelector('.modal-container'),
    modalClose: document.querySelector('.modal-close-btn'),
    // EPK
    epkTabs: document.querySelectorAll('.epk-tab-btn'),
    epkPanes: document.querySelectorAll('.epk-tab-pane'),
    // Contact
    contactForm: document.getElementById('main-contact-form'),
    newsletterForm: document.getElementById('newsletter-form')
  };

  // --- INITIALIZE NAVIGATION & SCROLL ---
  // Sticky glass navbar background on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      el.navbar.style.background = 'rgba(13, 13, 15, 0.9)';
      el.navbar.style.backdropFilter = 'blur(20px)';
      el.navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
      el.navbar.style.borderColor = 'rgba(255,255,255,0.08)';
    } else {
      el.navbar.style.background = 'rgba(13, 13, 15, 0.8)';
      el.navbar.style.backdropFilter = 'blur(16px)';
      el.navbar.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.4)';
      el.navbar.style.borderColor = 'rgba(255, 255, 255, 0.05)';
    }

    // Scroll spy for navbar links
    let fromTop = window.scrollY + 200;
    el.navLinks.forEach(link => {
      let section = document.querySelector(link.hash);
      if (
        section.offsetTop <= fromTop &&
        section.offsetTop + section.offsetHeight > fromTop
      ) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  });

  // Mobile Menu Toggle
  el.menuToggle.addEventListener('click', () => {
    el.navLinksList.classList.toggle('mobile-open');
    const isOpen = el.navLinksList.classList.contains('mobile-open');
    el.menuToggle.innerHTML = isOpen ? '<i class=\"bi bi-x-lg\"></i>' : '<i class=\"bi bi-list\"></i>';
  });

  // Close mobile menu when clicking link
  el.navLinks.forEach(link => {
    link.addEventListener('click', () => {
      el.navLinksList.classList.remove('mobile-open');
      el.menuToggle.innerHTML = '<i class=\"bi bi-list\"></i>';
    });
  });

  // --- AUDIO SYNTHESIS & CUSTOM PLAYER ---
  // Set up a Web Audio API context for playing beautiful soft synth notes when active
  function initAudioContext() {
    if (!state.audio.audioCtx) {
      state.audio.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (state.audio.audioCtx.state === 'suspended') {
      state.audio.audioCtx.resume();
    }
  }

  // Plays a single soothing acoustic note (FM/Sine arpeggiator sound)
  function playSynthNote(freq, type = 'triangle', duration = 1.5) {
    if (!state.audio.audioCtx) return;
    try {
      const ctx = state.audio.audioCtx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Volume control (taking global volume into account)
      const maxVol = state.audio.volume * 0.15; // keep it quiet & pleasant
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(maxVol, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context Playback Error", e);
    }
  }

  // Melody sequencer matching the track theme
  function runSynthMelody() {
    // Beautiful acoustic notes in D Major pentatonic
    const notes = [
      [293.66, 369.99, 440.00, 587.33], // D Major
      [220.00, 277.18, 329.63, 440.00], // A Major
      [246.94, 293.66, 369.99, 493.88], // B Minor
      [196.00, 246.94, 293.66, 392.00]  // G Major
    ];

    let noteIndex = 0;
    let chordIndex = 0;

    state.audio.synthInterval = setInterval(() => {
      // Choose current chord
      const currentChord = notes[chordIndex];
      // Play a random note from the chord
      const noteFreq = currentChord[noteIndex % currentChord.length];
      
      // alternate between triangle and sine waves for dynamic textures
      const waveType = (noteIndex % 3 === 0) ? 'sine' : 'triangle';
      
      playSynthNote(noteFreq, waveType, 1.8);

      noteIndex++;
      if (noteIndex % 8 === 0) {
        chordIndex = (chordIndex + 1) % notes.length;
      }
    }, 450); // play notes rhythmically
  }

  // Visualizer bar animation (mocked dynamically when playing synth)
  function animateVisualizer() {
    if (!state.audio.isPlaying) {
      el.visualizerBars.forEach(bar => {
        bar.style.height = '5px';
      });
      return;
    }
    el.visualizerBars.forEach(bar => {
      const newHeight = Math.floor(Math.random() * 20) + 5;
      bar.style.height = `${newHeight}px`;
    });
    requestAnimationFrame(animateVisualizer);
  }

  // Load a track
  function loadTrack(index) {
    const track = state.audio.tracks[index];
    state.audio.currentTrackIndex = index;
    state.audio.currentTime = 0;
    state.audio.duration = track.durationSec;

    // Update Player DOM
    el.playerTitle.textContent = track.title;
    el.playerAlbum.textContent = track.album;
    el.timeDuration.textContent = track.duration;
    el.timeCurrent.textContent = "00:00";
    el.progressFill.style.width = "0%";

    // Highlight row in list
    const rows = el.trackList.querySelectorAll('.track-row');
    rows.forEach((row, i) => {
      if (i === index) row.classList.add('active');
      else row.classList.remove('active');
    });

    renderLyrics(track.lyrics);
    scrollLyricsToTime(0);
  }

  // Render Track List DOM
  function initTrackList() {
    el.trackList.innerHTML = '';
    state.audio.tracks.forEach((track, index) => {
      const row = document.createElement('div');
      row.className = `track-row ${index === 0 ? 'active' : ''}`;
      row.innerHTML = `
        <div class="track-left-info">
          <span class="track-number">${(index + 1).toString().padStart(2, '0')}</span>
          <span class="track-title">${track.title}</span>
        </div>
        <span class="track-duration">${track.duration}</span>
      `;
      row.addEventListener('click', () => {
        initAudioContext();
        loadTrack(index);
        playTrack();
      });
      el.trackList.appendChild(row);
    });
  }

  // Render Lyrics List DOM
  function renderLyrics(lyrics) {
    el.lyricsContent.innerHTML = '';
    lyrics.forEach((line) => {
      const p = document.createElement('p');
      p.className = 'lyric-line';
      p.setAttribute('data-time', line.time);
      p.textContent = line.text;
      el.lyricsContent.appendChild(p);
    });
  }

  // Scroll lyrics to current playing time
  function scrollLyricsToTime(seconds) {
    const lines = el.lyricsContent.querySelectorAll('.lyric-line');
    let activeLine = null;

    lines.forEach((line, i) => {
      const time = parseInt(line.getAttribute('data-time'));
      const nextTime = lines[i + 1] ? parseInt(lines[i + 1].getAttribute('data-time')) : Infinity;
      
      if (seconds >= time && seconds < nextTime) {
        line.classList.add('active');
        activeLine = line;
      } else {
        line.classList.remove('active');
      }
    });

    if (activeLine) {
      const containerHeight = el.lyricsContent.clientHeight;
      const lineTop = activeLine.offsetTop;
      const lineHeight = activeLine.clientHeight;
      el.lyricsContent.scrollTo({
        top: lineTop - (containerHeight / 2) + (lineHeight / 2),
        behavior: 'smooth'
      });
    }
  }

  // Playback control functions
  function playTrack() {
    initAudioContext();
    if (state.audio.isPlaying) return;
    
    state.audio.isPlaying = true;
    el.btnPlayPause.innerHTML = '<i class=\"bi bi-pause-fill\"></i>';
    el.playerCover.classList.add('playing');
    
    // Start synth melody
    runSynthMelody();
    // Start visualizer animation
    animateVisualizer();

    // Start timer ticker
    state.audio.timeTicker = setInterval(() => {
      state.audio.currentTime++;
      if (state.audio.currentTime > state.audio.duration) {
        nextTrack();
        return;
      }
      
      // Update seekbar
      const pct = (state.audio.currentTime / state.audio.duration) * 100;
      el.progressFill.style.width = `${pct}%`;

      // Update time display
      const mins = Math.floor(state.audio.currentTime / 60).toString().padStart(2, '0');
      const secs = (state.audio.currentTime % 60).toString().padStart(2, '0');
      el.timeCurrent.textContent = `${mins}:${secs}`;

      // Update lyrics
      scrollLyricsToTime(state.audio.currentTime);
    }, 1000);
  }

  function pauseTrack() {
    state.audio.isPlaying = false;
    el.btnPlayPause.innerHTML = '<i class=\"bi bi-play-fill\"></i>';
    el.playerCover.classList.remove('playing');

    clearInterval(state.audio.synthInterval);
    clearInterval(state.audio.timeTicker);
    animateVisualizer(); // updates to idle
  }

  function nextTrack() {
    const nextIdx = (state.audio.currentTrackIndex + 1) % state.audio.tracks.length;
    const isPlaying = state.audio.isPlaying;
    pauseTrack();
    loadTrack(nextIdx);
    if (isPlaying) playTrack();
  }

  function prevTrack() {
    let prevIdx = state.audio.currentTrackIndex - 1;
    if (prevIdx < 0) prevIdx = state.audio.tracks.length - 1;
    const isPlaying = state.audio.isPlaying;
    pauseTrack();
    loadTrack(prevIdx);
    if (isPlaying) playTrack();
  }

  // --- AUDIO CONTROLLER LISTENERS ---
  el.btnPlayPause.addEventListener('click', () => {
    if (state.audio.isPlaying) pauseTrack();
    else playTrack();
  });

  el.btnNext.addEventListener('click', nextTrack);
  el.btnPrev.addEventListener('click', prevTrack);

  // Seekbar click routing
  el.progressWrapper.addEventListener('click', (e) => {
    const rect = el.progressWrapper.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const clickPct = clickX / width;
    
    state.audio.currentTime = Math.floor(clickPct * state.audio.duration);
    el.progressFill.style.width = `${clickPct * 100}%`;

    const mins = Math.floor(state.audio.currentTime / 60).toString().padStart(2, '0');
    const secs = (state.audio.currentTime % 60).toString().padStart(2, '0');
    el.timeCurrent.textContent = `${mins}:${secs}`;

    scrollLyricsToTime(state.audio.currentTime);
  });

  // Volume control listener
  el.volumeSlider.addEventListener('input', (e) => {
    state.audio.volume = parseFloat(e.target.value);
  });

  // Release play button in Home hero card integration
  if (el.releasePlayBtn) {
    el.releasePlayBtn.addEventListener('click', () => {
      loadTrack(0);
      playTrack();
      // Scroll to player smoothly
      document.querySelector('#music').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // --- STORE & SHOPPING CART SYSTEM ---
  // Render Merch items
  function initStore() {
    el.storeGrid.innerHTML = '';
    state.store.products.forEach((prod, index) => {
      const card = document.createElement('div');
      card.className = `product-card glass-panel glow-hover reveal-element reveal-delay-${(index % 4) + 1}`;
      card.innerHTML = `
        <div class="product-image-box">
          <img class="product-img" src="${prod.image}" alt="${prod.name}">
          ${prod.price > 2000 ? '<span class="product-badge">Top Seller</span>' : ''}
          <div class="product-quick-view" data-id="${prod.id}">Quick View</div>
        </div>
        <div class="product-details">
          <span class="product-category">${prod.category}</span>
          <h3>${prod.name}</h3>
          <div class="product-bottom-row">
            <span class="product-price">₹${prod.price}</span>
            <button class="btn-add-cart" data-id="${prod.id}">Add to Cart</button>
          </div>
        </div>
      `;

      // Quick view listener
      card.querySelector('.product-quick-view').addEventListener('click', (e) => {
        const id = parseInt(e.target.getAttribute('data-id'));
        openQuickViewModal(id);
      });

      // Add to Cart listener
      card.querySelector('.btn-add-cart').addEventListener('click', (e) => {
        const id = parseInt(e.target.getAttribute('data-id'));
        addToCart(id);
      });

      el.storeGrid.appendChild(card);
    });
  }

  // Add Product to Cart list
  function addToCart(id, qty = 1) {
    const existing = state.store.cart.find(item => item.product.id === id);
    if (existing) {
      existing.quantity += qty;
    } else {
      const product = state.store.products.find(p => p.id === id);
      state.store.cart.push({ product, quantity: qty });
    }
    updateCartDOM();
    openCartDrawer();
  }

  function updateCartDOM() {
    el.cartItems.innerHTML = '';
    let totalItems = 0;
    let subtotal = 0;

    if (state.store.cart.length === 0) {
      el.cartItems.innerHTML = '<div class="empty-cart-message">Your shopping bag is empty</div>';
    } else {
      state.store.cart.forEach(item => {
        totalItems += item.quantity;
        subtotal += item.product.price * item.quantity;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
          <img class="cart-item-img" src="${item.product.image}" alt="${item.product.name}">
          <div class="cart-item-info">
            <span class="cart-item-name">${item.product.name}</span>
            <span class="cart-item-price">₹${item.product.price}</span>
            <div class="cart-item-actions">
              <button class="qty-btn btn-dec" data-id="${item.product.id}">-</button>
              <span class="item-qty">${item.quantity}</span>
              <button class="qty-btn btn-inc" data-id="${item.product.id}">+</button>
            </div>
          </div>
          <button class="cart-item-remove" data-id="${item.product.id}"><i class=\"bi bi-trash3\"></i></button>
        `;

        // Action attachments
        cartItem.querySelector('.btn-dec').addEventListener('click', () => adjustCartQty(item.product.id, -1));
        cartItem.querySelector('.btn-inc').addEventListener('click', () => adjustCartQty(item.product.id, 1));
        cartItem.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(item.product.id));

        el.cartItems.appendChild(cartItem);
      });
    }

    el.cartBadge.textContent = totalItems;
    el.cartBadge.style.display = totalItems > 0 ? 'block' : 'none';
    el.cartSubtotal.textContent = `₹${subtotal}`;
  }

  function adjustCartQty(id, change) {
    const item = state.store.cart.find(i => i.product.id === id);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      updateCartDOM();
    }
  }

  function removeFromCart(id) {
    state.store.cart = state.store.cart.filter(item => item.product.id !== id);
    updateCartDOM();
  }

  // Slide drawer animation toggles
  function openCartDrawer() {
    el.cartDrawer.classList.add('open');
    el.cartOverlay.classList.add('open');
  }

  function closeCartDrawer() {
    el.cartDrawer.classList.remove('open');
    el.cartOverlay.classList.remove('open');
  }

  el.cartBtn.addEventListener('click', openCartDrawer);
  el.cartClose.addEventListener('click', closeCartDrawer);
  el.cartOverlay.addEventListener('click', closeCartDrawer);

  // Checkout Simulator
  el.checkoutBtn.addEventListener('click', () => {
    if (state.store.cart.length === 0) return;
    
    el.checkoutBtn.disabled = true;
    el.checkoutBtn.innerHTML = '<span class=\"spinner-border spinner-border-sm me-2\"></span>Processing...';
    
    // Simulate transaction delay
    setTimeout(() => {
      showToastNotification("Order Successful!", "Thank you! Your order has been placed. Order confirmation was sent via email.", "success");
      state.store.cart = [];
      updateCartDOM();
      closeCartDrawer();
      el.checkoutBtn.disabled = false;
      el.checkoutBtn.textContent = 'Proceed to Checkout';
    }, 2000);
  });

  // --- MODAL UTILITIES ---
  function openModal(headerHtml, bodyHtml) {
    const headContainer = el.modalOverlay.querySelector('.modal-header-banner');
    const bodyContainer = el.modalOverlay.querySelector('.modal-body');
    
    headContainer.innerHTML = headerHtml;
    bodyContainer.innerHTML = bodyHtml;
    
    el.modalOverlay.classList.add('open');
  }

  function closeModal() {
    el.modalOverlay.classList.remove('open');
  }

  el.modalClose.addEventListener('click', closeModal);
  el.modalOverlay.addEventListener('click', (e) => {
    if (e.target === el.modalOverlay) closeModal();
  });

  // Store Quick View Modal builder
  function openQuickViewModal(id) {
    const prod = state.store.products.find(p => p.id === id);
    if (!prod) return;

    const header = `<h2>Product Spotlight</h2>`;
    const body = `
      <div class="quickview-layout">
        <div class="quickview-img-box">
          <img class="quickview-img" src="${prod.image}" alt="${prod.name}">
        </div>
        <div class="quickview-details">
          <h2>${prod.name}</h2>
          <span class="product-category">${prod.category}</span>
          <p class="quickview-desc">${prod.description}</p>
          <div class="quickview-meta">
            <span>Availability: <strong>In Stock</strong></span>
            <span>Delivery: <strong>Ships globally in 3-5 days</strong></span>
          </div>
          <div class="quickview-actions">
            <div class="qty-input-box">
              <button class="btn-qv-dec">-</button>
              <span class="qty-val">1</span>
              <button class="btn-qv-inc">+</button>
            </div>
            <button class="btn-primary btn-qv-add" style="padding: 8px 20px; font-size: 0.85rem;">Add to Cart (₹${prod.price})</button>
          </div>
        </div>
      </div>
    `;

    openModal(header, body);

    // Modal quick-view actions binding
    const modal = el.modalOverlay;
    const decBtn = modal.querySelector('.btn-qv-dec');
    const incBtn = modal.querySelector('.btn-qv-inc');
    const qtyVal = modal.querySelector('.qty-val');
    const addBtn = modal.querySelector('.btn-qv-add');

    let currentQty = 1;

    decBtn.addEventListener('click', () => {
      if (currentQty > 1) {
        currentQty--;
        qtyVal.textContent = currentQty;
      }
    });

    incBtn.addEventListener('click', () => {
      currentQty++;
      qtyVal.textContent = currentQty;
    });

    addBtn.addEventListener('click', () => {
      addToCart(prod.id, currentQty);
      closeModal();
    });
  }

  // --- TOUR TICKET BOOKING DIALOG ---
  const tourBookingButtons = document.querySelectorAll('.btn-buy-tickets');
  tourBookingButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const showCard = e.target.closest('.tour-card');
      const showTitle = showCard.querySelector('.tour-details h3').textContent;
      const showVenue = showCard.querySelector('.tour-venue').textContent;
      const showDate = showCard.querySelector('.tour-day').textContent + " " + showCard.querySelector('.tour-month-year').textContent;
      
      state.tour.selectedShow = { title: showTitle, venue: showVenue, date: showDate };
      state.tour.selectedSeats = [];
      state.tour.ticketTier = 'general';
      
      openBookingModal();
    });
  });

  function openBookingModal() {
    const show = state.tour.selectedShow;
    const header = `
      <h2>Ticket Reservation</h2>
      <p style="color: var(--accent-gold); margin-top: 5px;">${show.title}</p>
      <p style="font-size: 0.85rem; opacity: 0.7;">${show.venue} • ${show.date}</p>
    `;

    // generate seats grid setup HTML
    let seatingRowsHtml = '';
    const rows = ['A', 'B', 'C', 'D', 'E'];
    rows.forEach(r => {
      let rowHtml = `<div class="seating-row"><span style="width: 15px; font-weight: bold; margin-right: 5px; font-size: 0.8rem; align-self: center;">${r}</span>`;
      for (let s = 1; s <= 8; s++) {
        // Mock some pre-occupied seats randomly
        const occupied = Math.random() < 0.35;
        rowHtml += `
          <div class="seat ${occupied ? 'occupied' : 'available'}" data-seat="${r}${s}">
            ${s}
          </div>
        `;
      }
      rowHtml += '</div>';
      seatingRowsHtml += rowHtml;
    });

    const body = `
      <div class="seating-wrapper">
        <div class="tier-selector">
          <div class="tier-card selected" data-tier="general">
            <div class="tier-name">General Admission</div>
            <div class="tier-price">₹599</div>
          </div>
          <div class="tier-card" data-tier="vip">
            <div class="tier-name">VIP Front Seats</div>
            <div class="tier-price">₹1,499</div>
          </div>
        </div>

        <p style="font-size: 0.9rem; font-weight: 500; margin-bottom: 5px;">Choose your seat(s):</p>
        <div class="seating-grid">
          <div class="stage-label-box">STAGE FLOOR</div>
          ${seatingRowsHtml}
        </div>

        <div class="seating-legend">
          <div class="legend-item"><div class="seat-sample available"></div> Available</div>
          <div class="legend-item"><div class="seat-sample selected"></div> Your Selection</div>
          <div class="legend-item"><div class="seat-sample occupied"></div> Occupied</div>
        </div>

        <div style="border-top: 1px solid var(--glass-border); padding-top: 20px; display: flex; flex-direction: column; gap: 15px;">
          <div style="display: flex; justify-content: space-between; font-size: 1.05rem;">
            <span>Selected Seats: <strong id="booked-seats-list">-</strong></span>
            <span>Total Bill: <strong id="booked-seats-total" style="color: var(--accent-gold);">₹0</strong></span>
          </div>
          <button class="btn-primary btn-confirm-booking" style="width: 100%;" disabled>Confirm Reservation</button>
        </div>
      </div>
    `;

    openModal(header, body);

    // Bind ticketing events
    const modal = el.modalOverlay;
    const tierCards = modal.querySelectorAll('.tier-card');
    const seats = modal.querySelectorAll('.seat.available');
    const confirmBtn = modal.querySelector('.btn-confirm-booking');
    const listDisplay = modal.getElementById('booked-seats-list');
    const totalDisplay = modal.getElementById('booked-seats-total');

    // Tier Switching listener
    tierCards.forEach(card => {
      card.addEventListener('click', () => {
        tierCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        state.tour.ticketTier = card.getAttribute('data-tier');
        updateTicketCalculation(listDisplay, totalDisplay, confirmBtn);
      });
    });

    // Seat selection toggle
    seats.forEach(seat => {
      seat.addEventListener('click', () => {
        const seatId = seat.getAttribute('data-seat');
        const idx = state.tour.selectedSeats.indexOf(seatId);
        
        if (idx > -1) {
          state.tour.selectedSeats.splice(idx, 1);
          seat.classList.remove('selected');
        } else {
          state.tour.selectedSeats.push(seatId);
          seat.classList.add('selected');
        }
        
        updateTicketCalculation(listDisplay, totalDisplay, confirmBtn);
      });
    });

    // Booking transaction confirmation submit
    confirmBtn.addEventListener('click', () => {
      confirmBtn.disabled = true;
      confirmBtn.innerHTML = '<span class=\"spinner-border spinner-border-sm me-2\"></span>Securing your seats...';
      
      setTimeout(() => {
        const barcodeVal = Math.floor(100000000000 + Math.random() * 900000000000);
        const receiptHtml = `
          <div style="text-align: center; display: flex; flex-direction: column; gap: 20px;">
            <div style="font-size: 3rem; color: #4cd964;"><i class=\"bi bi-check-circle-fill\"></i></div>
            <h2>Tickets Confirmed!</h2>
            <p style="color: var(--text-secondary);">Your reservation for <strong>${show.title}</strong> is complete.</p>
            
            <div class="glass-panel" style="padding: 20px; display: inline-block; margin: 0 auto; text-align: left; max-width: 350px;">
              <p style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Ticket Holder</p>
              <h4 style="margin-bottom: 15px;">Akshay Mishra Fan</h4>
              
              <p style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Seats</p>
              <h4 style="margin-bottom: 15px;">${state.tour.selectedSeats.join(', ')}</h4>
              
              <p style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Venue & Time</p>
              <p style="font-size: 0.95rem; margin-bottom: 15px;">${show.venue}<br>${show.date}</p>
              
              <div style="border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 15px; text-align: center;">
                <div style="background: white; padding: 10px; display: inline-block; border-radius: 4px;">
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${barcodeVal}" alt="QR Ticket Code" style="display:block;">
                </div>
                <p style="font-family: monospace; font-size: 0.8rem; color: var(--text-muted); margin-top: 8px;">ID: TXN-${barcodeVal}</p>
              </div>
            </div>
            <button class="btn-primary" onclick="document.getElementById('modal-overlay').classList.remove('open')">Close & Download</button>
          </div>
        `;
        openModal(`<h2>Booking Receipt</h2>`, receiptHtml);
      }, 2000);
    });
  }

  function updateTicketCalculation(listEl, totalEl, btnEl) {
    const seats = state.tour.selectedSeats;
    const tier = state.tour.ticketTier;
    const pricePerSeat = state.tour.prices[tier];
    
    if (seats.length === 0) {
      listEl.textContent = '-';
      totalEl.textContent = '₹0';
      btnEl.disabled = true;
    } else {
      listEl.textContent = seats.join(', ');
      const total = seats.length * pricePerSeat;
      totalEl.textContent = `₹${total}`;
      btnEl.disabled = false;
    }
  }

  // --- EPK TAB CONTROLLER ---
  el.epkTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPane = tab.getAttribute('data-tab');
      
      el.epkTabs.forEach(t => t.classList.remove('active'));
      el.epkPanes.forEach(p => p.classList.remove('active'));
      
      tab.classList.add('active');
      document.getElementById(`epk-${targetPane}`).classList.add('active');
    });
  });

  // --- INQUIRY AND NEWSLETTER FORMS ---
  el.contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = el.contactForm.querySelector('button[type="submit"]');
    const oldText = btn.textContent;
    
    btn.disabled = true;
    btn.innerHTML = '<span class=\"spinner-border spinner-border-sm me-2\"></span>Sending Message...';

    setTimeout(() => {
      showToastNotification("Inquiry Sent!", "Thank you for reaching out. Akshay's management team will get back to you within 48 hours.", "success");
      el.contactForm.reset();
      btn.disabled = false;
      btn.textContent = oldText;
    }, 1500);
  });

  el.newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = el.newsletterForm.querySelector('input[type="email"]');
    const btn = el.newsletterForm.querySelector('button');
    const oldHtml = btn.innerHTML;

    btn.disabled = true;
    btn.innerHTML = '<span class=\"spinner-border spinner-border-sm\"></span>';

    setTimeout(() => {
      showToastNotification("Subscribed!", "Welcome to the inner circle! Exclusive pre-release tracks and show announcements are heading to your inbox.", "success");
      emailInput.value = '';
      btn.disabled = false;
      btn.innerHTML = oldHtml;
    }, 1200);
  });

  // --- TOAST NOTIFICATIONS UTILITY ---
  function showToastNotification(title, message, type = 'success') {
    // Check if container exists, else create it
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toast-container';
      toastContainer.style.position = 'fixed';
      toastContainer.style.bottom = '30px';
      toastContainer.style.right = '30px';
      toastContainer.style.zIndex = '9999';
      toastContainer.style.display = 'flex';
      toastContainer.style.flexDirection = 'column';
      toastContainer.style.gap = '10px';
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = 'glass-panel';
    toast.style.padding = '18px 25px';
    toast.style.borderRadius = '12px';
    toast.style.minWidth = '300px';
    toast.style.maxWidth = '420px';
    toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
    toast.style.display = 'flex';
    toast.style.gap = '15px';
    toast.style.alignItems = 'flex-start';
    toast.style.borderLeft = `4px solid ${type === 'success' ? '#4cd964' : '#ff3b30'}`;
    toast.style.animation = 'fadeInUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

    const icon = type === 'success' ? 'check-circle-fill' : 'exclamation-circle-fill';
    const iconColor = type === 'success' ? '#4cd964' : '#ff3b30';

    toast.innerHTML = `
      <div style="font-size: 1.3rem; color: ${iconColor};"><i class=\"bi bi-${icon}\"></i></div>
      <div style="display:flex; flex-direction:column; gap: 2px;">
        <h4 style="font-family: var(--font-body); font-weight:600; font-size:1rem; color:#ffffff;">${title}</h4>
        <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.4;">${message}</p>
      </div>
    `;

    toastContainer.appendChild(toast);

    // Fade out and remove
    setTimeout(() => {
      toast.style.transition = 'all 0.5s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(15px)';
      setTimeout(() => toast.remove(), 500);
    }, 4500);
  }

  // --- SCROLL REVEAL TRIGGERS ---
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-element');
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });
    
    revealElements.forEach(el => observer.observe(el));
  }

  // --- GENRES STICKY SCROLL LINKER ---
  function initGenresScroll() {
    const blocks = document.querySelectorAll('.genre-text-block');
    const photos = document.querySelectorAll('.genres-photo');
    
    if (blocks.length === 0 || photos.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const genre = entry.target.getAttribute('data-genre');
          const activeIndex = Array.from(blocks).indexOf(entry.target);
          
          // Toggle active text blocks
          blocks.forEach(b => {
            if (b === entry.target) {
              b.classList.add('active');
            } else {
              b.classList.remove('active');
            }
          });

          // Animate sticky stack photos
          photos.forEach((photo, i) => {
            photo.classList.remove('active', 'previous', 'next');
            if (i === activeIndex) {
              photo.classList.add('active');
            } else if (i < activeIndex) {
              photo.classList.add('previous');
            } else {
              photo.classList.add('next');
            }
          });
        }
      });
    }, observerOptions);

    blocks.forEach(block => observer.observe(block));
  }

  // --- INITIALIZE APPLICATION DOM STUFF ---
  initTrackList();
  loadTrack(0);
  initStore();
  updateCartDOM();
  initScrollReveal();
  initGenresScroll();
});
