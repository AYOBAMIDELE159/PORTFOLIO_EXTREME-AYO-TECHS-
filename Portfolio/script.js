// script.js - handles image uploads, gallery, profile selection and persistence
(function(){
  const imageInput = document.getElementById('imageInput');
  const galleryEl = document.getElementById('gallery');
  const mainProfile = document.getElementById('mainProfile');
  const yearSpan = document.getElementById('year');
  const dropZone = document.getElementById('dropZone');

  // Profile edit elements
  const editBtn = document.getElementById('editBtn');
  const editForm = document.getElementById('editForm');
  const saveBtn = document.getElementById('saveBtn');
  const cancelBtn = document.getElementById('cancelBtn');
  const nameEl = document.getElementById('name');
  const roleEl = document.getElementById('role');
  const nameInput = document.getElementById('nameInput');
  const roleInput = document.getElementById('roleInput');
  const emailInput = document.getElementById('emailInput');
  const linkedinInput = document.getElementById('linkedinInput');
  const emailLink = document.getElementById('emailLink');
  const linkedinLink = document.getElementById('linkedinLink');

  const GALLERY_KEY = 'portfolioGallery_v1';
  const SELECTED_KEY = 'selectedProfile_v1';
  const PROFILE_KEY = 'portfolioProfile_v1';

  let gallery = [];
  let profileData = {name: 'Your Name', role: 'Cyber Security Analyst', email: 'davidalonge02@gmail.com', linkedin: ''};

  function saveGallery(){
    try{localStorage.setItem(GALLERY_KEY, JSON.stringify(gallery));}catch(e){console.warn('Could not save gallery', e)}
  }
  function saveSelected(dataUrl){
    try{localStorage.setItem(SELECTED_KEY, dataUrl);}catch(e){console.warn('Could not save selected image', e)}
  }
  function saveProfile(){
    try{localStorage.setItem(PROFILE_KEY, JSON.stringify(profileData));}catch(e){console.warn('Could not save profile', e)}
  }

  function loadGallery(){
    try{
      const raw = localStorage.getItem(GALLERY_KEY);
      gallery = raw ? JSON.parse(raw) : [];
    }catch(e){gallery = []}
  }

  function loadProfile(){
    try{
      const raw = localStorage.getItem(PROFILE_KEY);
      if(raw) profileData = JSON.parse(raw);
    }catch(e){}
  }

  function loadSelected(){
    try{const sel = localStorage.getItem(SELECTED_KEY); if(sel){mainProfile.src = sel; return}}catch(e){}
    // default placeholder (inline SVG data URL)
    mainProfile.src = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 24 24" fill="none" stroke="%23494f55" stroke-width="1.5"><circle cx="12" cy="8" r="3"/><path d="M4.5 20.5c1.5-3 5-5 7.5-5s6 2 7.5 5"/></svg>');
  }

  function updateProfileDisplay(){
    nameEl.textContent = profileData.name;
    roleEl.textContent = profileData.role;
    emailLink.href = 'mailto:' + profileData.email;
    emailLink.textContent = profileData.email;
    if(profileData.linkedin){
      linkedinLink.href = profileData.linkedin;
      linkedinLink.textContent = 'Visit LinkedIn';
    }else{
      linkedinLink.href = '#';
      linkedinLink.textContent = '(Add your profile link)';
    }
  }

  function enterEditMode(){
    nameInput.value = profileData.name;
    roleInput.value = profileData.role;
    emailInput.value = profileData.email;
    linkedinInput.value = profileData.linkedin;
    editForm.classList.remove('hidden');
    editBtn.style.display = 'none';
  }

  function exitEditMode(){
    editForm.classList.add('hidden');
    editBtn.style.display = 'inline-block';
  }

  editBtn.addEventListener('click', enterEditMode);
  cancelBtn.addEventListener('click', exitEditMode);
  saveBtn.addEventListener('click', ()=>{
    profileData.name = nameInput.value.trim() || profileData.name;
    profileData.role = roleInput.value.trim() || profileData.role;
    profileData.email = emailInput.value.trim() || profileData.email;
    profileData.linkedin = linkedinInput.value.trim();
    saveProfile();
    updateProfileDisplay();
    exitEditMode();
  });

  function renderGallery(){
    galleryEl.innerHTML = '';
    if(gallery.length === 0){
      galleryEl.innerHTML = '<p class="hint">No images uploaded yet.</p>';
      return;
    }
    gallery.forEach((dataUrl, idx) =>{
      const item = document.createElement('div');
      item.className = 'thumb';

      const img = document.createElement('img');
      img.src = dataUrl;
      img.alt = `Uploaded image ${idx+1}`;
      item.appendChild(img);

      const controls = document.createElement('div');
      controls.className = 'controls';

      const choose = document.createElement('button');
      choose.className = 'btn';
      choose.textContent = 'Set Profile';
      choose.addEventListener('click', ()=>{
        mainProfile.src = dataUrl;
        saveSelected(dataUrl);
      });

      const del = document.createElement('button');
      del.className = 'btn secondary';
      del.textContent = 'Delete';
      del.addEventListener('click', ()=>{
        if(confirm('Delete this image from gallery?')){
          gallery.splice(idx,1);
          saveGallery();
          renderGallery();
          // if deleted image was selected as profile, clear selected
          const selected = localStorage.getItem(SELECTED_KEY);
          if(selected === dataUrl){
            localStorage.removeItem(SELECTED_KEY);
            loadSelected();
          }
        }
      });

      controls.appendChild(choose);
      controls.appendChild(del);
      item.appendChild(controls);
      galleryEl.appendChild(item);
    });
  }

  function readFiles(files){
    const list = Array.from(files);
    let loaded = 0;
    list.forEach(file =>{
      if(!file.type.startsWith('image/')){loaded++; if(loaded === list.length) renderGallery(); return}
      const reader = new FileReader();
      reader.onload = function(e){
        gallery.unshift(e.target.result); // newest first
        saveGallery();
        loaded++;
        if(loaded === list.length) renderGallery();
      };
      reader.readAsDataURL(file);
    });
  }

  imageInput.addEventListener('change', (e)=>{
    const files = e.target.files;
    if(files && files.length) readFiles(files);
    imageInput.value = '';
  });

  // Drag and drop handlers
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, preventDefaults, false);
  });

  function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  ['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, () => dropZone.classList.add('dragover'), false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, () => dropZone.classList.remove('dragover'), false);
  });

  dropZone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    if(files && files.length) readFiles(files);
  }, false);

  // initialization
  function init(){
    // yearSpan now displays brand name, no need to update it
    loadGallery();
    loadProfile();
    updateProfileDisplay();
    renderGallery();
    loadSelected();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
