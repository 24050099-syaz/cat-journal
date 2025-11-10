const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(express.static('public'));


//easier to call bootstrap than to copy link to every route
const bootstrap = `<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">`;

//easier to call in navbar than to copy in every route
const navbar = `
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
        <div class="container-fluid">
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item"><a class="nav-link" href="/">Home</a></li>
                    <li class="nav-item"><a class="nav-link" href="/catmoments">View Cat Moments</a></li>
                    <li class="nav-item"><a class="nav-link" href="/addmoments">Add a moment</a></li>
                    <li class="nav-item"><a class="nav-link" href="/featuring">Featured</a></li>
                    <li class="nav-item"><a class="nav-link" href="/viewnominations">Cat of the month</a></li>
                    <li class="nav-item"><a class="nav-link" href="/nominate">Nominate a cat</a></li>
                    </li>
                </ul>
            </div>
        </div>
    </nav>`;

//easier to call upload then copy pasting the whole line
const upload = `<a href="/uploadimage" class="btn btn-info mb-3">Upload Image for a Moment</a>`;

//easier to make a constant variable for wallpaper
const wallpaper = `
        <style>
        body {
          background-image: url('https://images.steamusercontent.com/ugc/1856049403363319307/2A6A77C9CF336D4AE369A393701EDEFBECCFE490/?imw=637&imh=358&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true');
          background-size: cover;
        }
        </style>`;


const homepagepic = [
    {url:'https://i.pinimg.com/736x/ba/92/7f/ba927ff34cd961ce2c184d47e8ead9f6.jpg',alt:'Funny cat meme 1'},
    {url:'https://imgflip.com/s/meme/Cute-Cat.jpg',alt:'Funny cat meme 2'},
    {url:'https://marketplace.canva.com/EAFbdJ-uI_A/4/0/1600w/canva-grey-photographic-cat-funny-meme-agQIyDo91bQ.jpg',alt:'Funny cat meme 3'},

]

//samples or testing examples for cat moments
let catmoments=[
    {id:1,title:'Running on the loose',
        catname:'Jeffery',
        desc:'He was running around like a criminal at night. Disturbing our peace. Each time we went closer to him, he runs away at full speed He thinks we are playing',
        time:'11:42pm',
        reaction:'Exhausted',
        type:'Mischievous'},
    {id:2,title:'Working at the biscuit factory',
        catname:'Elsa',
        desc:'It was bright and early yet our hardworking kitty was already at work. She was so focused and made sure we were aware she was working!',
        time:'8:32am',
        reaction:'Surprised',
        type:'Cute'},
    {id:3,title:'Eeeeeepy',
        catname:'Sophie',
        desc:'Sophie woke up and walked a few centimeters before collapsing back to sleep. Such an exhausted cutie pie',
        time:'3:56pm',
        reaction:'Awww',
        type:'Cute'},
];

let featuring=[
    {id:1,name:'Jeffery',image: 'images/jeffery.jpg'},
    {id:2,name:'Sophie',image: 'images/sophie.jpg'},
    {id:3,name:'Elsa',image: 'images/elsa.jpg'},
];

//for nominate route
let nominations = [];

//home page
app.get('/', (req, res) => {
    let imagecards = '';
  for (let i = 0; i < homepagepic.length; i++) {
    imagecards += `
      <div class="col-md-4">
        <div class="card">
          <img src="${homepagepic[i].url}" class="card-img-top" alt="${homepagepic[i].alt}">
        </div>
      </div>`;}

    res.send(`
        ${bootstrap}
        ${navbar}
        ${wallpaper}
        <div class="container p-5 my-5 bg-dark text-white">
            <H1>Welcome to Syazwan's Cat Moments Journal</H1>
            <p>This is a journal of my funny and cute moments of my cats. Feel free to add yours too!</p>
            <a href="/catmoments" class="btn btn-primary me-2">View Cat Moments</a>
            <a href="/addmoments" class="btn btn-success">Add A Moment</a>
            <a href="/featuring" class ="btn btn-info">Featured cats</a>
        </div>

        <div class="container mt-5 bg-light py-4">
            <div class="row g-4">
                ${imagecards}
            </div>
        </div>    
      `);
});

//list page(saw the modal on bootstrap and wondered if there was a shorter way on inputing confirm validation and found out i could use onclick)
app.get('/catmoments', (req, res) => {
    let moments = '';
    for (let i = 0; i < catmoments.length; i++) {
        moments += `
        <div class="col-md-4">
            <div class="card mb-4 shadow">
            <div class="card-header bg-dark text-white">
                Cat Moment ${catmoments[i].id}
            </div>
                <div class="card-body">
                    <h5 class="card-title">${catmoments[i].title}</h5>
                    <p class="card-text">
                        <strong>Cat name:</strong> ${catmoments[i].catname}<br>
                        <strong>Description:</strong> ${catmoments[i].desc}<br>
                        <strong>Time:</strong> ${catmoments[i].time}<br>
                        <strong>Reaction:</strong> ${catmoments[i].reaction}<br>
                    </p>
                    <a class="btn btn-dark btn-sm" href="/moment/${catmoments[i].id}">Details</a>
                    <a class="btn btn-primary btn-sm" href="/editmoments/${catmoments[i].id}">Edit</a>
                    <form action="/deletemoments/${catmoments[i].id}" method="POST" style="display:inline;">
                        <button type="submit" class="btn btn-danger btn-sm" onclick="return confirm('Are you sure you want to delete this moment?');">🗑️</button>
                    </form>
                </div>
            </div>
        </div>`;
    }
    res.send(`
        ${bootstrap}
        ${navbar}
        ${wallpaper}
        <div class="container p-5 my-5 bg-dark text-white">
            <h1>Cat Moments</h1>
            ${upload}
        </div>
        <div class="container fluid">
            <ul>${moments}</ul>
        </div>
    `);
});

//add item page
app.get('/addmoments',(req,res)=>{
res.send(`
        ${bootstrap}
        ${navbar}
        ${wallpaper}
        <div class="container fluid p-5 my-5 bg-dark text-white">
            <h1>Add a Moment</h1>
            <form action="/addmoments" method="POST">
                Moment Title: <input name="title" placeholder="Moment title" required/><br><br>
                Cat name: <input name="catname" placeholder="catname" required/><br><br>
                Description: <input name="desc" placeholder="desc" required/><br><br>
                Time: <input name="time" placeholder="time" required/><br><br>
                Reaction: <input name="reaction" placeholder="reaction" required/><br><br>
                Type: <input name="type" placeholder="type" required/><br><br>
                <button type="submit">Add Moment</button>
            </form>
        </div>
        `);
});

//
app.post('/addmoments',(req,res) => {
    const newId = catmoments.length + 1;
    const dateadded = new Date().toLocaleString();
    catmoments.push({ id: newId, title:req.body.title,catname:req.body.catname, desc:req.body.desc,time:req.body.time,reaction:req.body.reaction,type:req.body.type,dateAdded: dateadded});
    res.redirect('/catmoments');
});

//details route
app.get('/moment/:id',(req,res) => {
    const id = parseInt(req.params.id);
    const moment = catmoments.find(b => b.id === id);
    if (moment == null) return res.send(`<p>Moment not found</p><a href="/catmoments">Back to moments</a>`);

    res.send(`
        ${bootstrap}
        ${navbar}
        ${wallpaper}
        <div class="container p-5 my-5 bg-dark text-white">
            <h1>Moment details</h1>
            ${moment.image ? `<img src="${moment.image}" class="img-fluid mb-4 rounded" alt="Cat Image">` : ''}
            <p class="card-text">
                <strong>Cat name:</strong> ${moment.catname}<br>
                <strong>Description:</strong> ${moment.desc}<br>
                <strong>Time:</strong> ${moment.time}<br>
                <strong>Reaction:</strong> ${moment.reaction}<br>
                <strong>Type:</strong> ${moment.type}<br>
                <strong>Date Added:</strong> ${moment.dateAdded || 'Not taken down'}
            </p>
            <a href="/catmoments" class="btn btn-light">Back to moments</a>
        </div>
    `);
});


//edit route
app.get('/editmoments/:id', (req,res) => {
    const id = parseInt(req.params.id);
    let moment = null;

    for (let i=0;i < catmoments.length; i++){
        if (catmoments[i].id === id){
            moment = catmoments[i];
            break;
        }
    }
    
    if (!moment){
        return res.send('<p>Moment not found.</p><a href="/catmoments">Back to List</a>');
    }
    
    res.send(`
        ${bootstrap}
        ${navbar}
        ${wallpaper}
        <div class="container fluid p-5 my-5 bg-dark text-white">
            <h1>Edit Moment</h1>
            <form action="/editmoments/${moment.id}" method ="POST">
                Moment Title: <input name="title" value="${moment.title}" required /><br><br>
                Cat name: <input name="catname" value="${moment.catname}" required/><br><br>
                Description: <input name="desc" value="${moment.desc}" required /><br><br>
                Time: <input name="time" value="${moment.time}" required /><br><br>
                Reaction: <input name="reaction" value="${moment.reaction}" required /><br><br>
                Type: <input name="type" value="${moment.type}" required /><br><br>
                <div class="form-check mb-3">
                    <input type="checkbox" name="removeImage" class="form-check-input" id="removeImageCheck">
                    <label for="removeImageCheck" class="form-check-label">Remove Image</label>
                </div>
                <button type="submit" class="btn btn-secondary">Update Moment</button>
            </form>
            <a href="/catmoments" class="btn btn-light">Back to moments</a>
        </div>
        
    `);
});

app.post('/editmoments/:id',(req,res) => {
    const id = parseInt(req.params.id);

    for (let i = 0; i < catmoments.length; i++){
        if (catmoments[i].id === id){
            catmoments[i].title = req.body.title;
            catmoments[i].catname = req.body.catname;
            catmoments[i].desc = req.body.desc;
            catmoments[i].time = req.body.time;
            catmoments[i].reaction = req.body.reaction;
            catmoments[i].type = req.body.type;
            
            if (req.body.removeImage) {
                catmoments[i].image = '';
            }
            break;
        }
    }
    res.redirect('/catmoments');
});

//del route
app.post('/deletemoments/:id', (req,res) => {
    const id = parseInt(req.params.id);
    catmoments = catmoments.filter(b => b.id !== id);
    res.redirect('/catmoments');
});


//Image source route{If want to add a certain image to a moment that has been uploaded to a website like imgur.com may put link to show}
app.get('/uploadimage',(req,res) => {
    res.send(`
        ${bootstrap}
        ${navbar}
        ${wallpaper}
        <div class="container fluid p-5 my-5 bg-dark text-white">
            <h1>Upload Image for a Cat Moment</h1>
            <form action="/uploadimage" method="POST">
                <label>Moment ID:</label>
                <input type="number" name="id" required><br><br>

                <label>Image URL:</label>
                <input type="url" name="image" placeholder="https://i.imgur.com/..." required><br><br>

                <button type="submit" class="btn btn-info">Submit Image</button>
            </form>
        </div>
    `);
});

app.post('/uploadimage',(req,res) => {
    const id = parseInt(req.body.id);
    const image = req.body.image;

    const moment = catmoments.find(b => b.id === id);
    if (moment == null) {
        return res.send(`<p>Moment not found</p><a href="/catmoments">Back to moments</a>`);
    }

    moment.image = image;
    res.redirect('/catmoments');
});

//featuring route
app.get('/featuring',(req,res) => {
  let featuredcats = '';

  for (let i = 0; i < featuring.length; i++) {
    featuredcats += `
      <div class="col-md-4">
        <div class="card mb-4 shadow">
          <div class="card-header bg-dark text-white">
            Featuring the cute rascal: ${featuring[i].name}
          </div>
          <img src="${featuring[i].image}" class="card-img-top" alt="Image of ${featuring[i].name}">
          <div class="card-body">
            <h5 class="card-title">${featuring[i].name}</h5>
          </div>
        </div>
      </div>
    `;}

  res.send(`
    ${bootstrap}
    ${navbar}
    ${wallpaper}
    <div class="container mt-5 text-white">
      <h1 class="mb-4">Featured Cats</h1>
      <div class="row">
        ${featuredcats}
      </div>
    </div>
  `);
});

//nominate a cat for the month
app.get('/nominate', (req,res) => {
    res.send(`
        ${bootstrap}
        ${navbar}
        ${wallpaper}
        <div class="container fluid p-5 my-5 bg-dark text-white">
            <h1>Nominate the best cat of the month!</h1>
            <form action="/submission" method="POST">
                <div class="mb-3">
                    <label for ="catName" class="form-label">Cat Name:</label>
                    <input type="text" class="form-control" id="catname" name="catname" required><br>
                    <label for ="voter" class="form-label">Your Name:</label>
                    <input type="text" class="form-control" id="votee" name="votee" required><br>
                    <label for ="reason" class="form-label">Why should this cat win? Give your reasoning</label>
                    <textarea class="form-control" id="reason" name="reason" rows="4" required></textarea><br>
                    <button type="submit" class="btn btn-light">Submit Nomination</button>
                </div>
                
            </form>
        </div>
    `);
});

//submission route to store user inputted nominations to display
app.post('/submission', (req,res) => {
    const nominationentries = {
        id: nominations.length + 1, catname: req.body.catname,votee : req.body.votee, reason : req.body.reason,date:new Date().toLocaleString()
    };
    nominations.push(nominationentries);
    res.redirect('/viewnominations');

});

//to display nominations in array
app.get('/viewnominations',(req,res) => {
 let nominated = '';

  for (let i = 0; i < nominations.length; i++) {
    nominated += `
      <div class="col-md-4">
        <div class="card mb-4 shadow">
          <div class="card-header bg-dark text-white">
            Nominee ${i + 1}
          </div>
          <div class="card-body">
            <h5 class="card-title">${nominations[i].catname}</h5>
            <h6 class ="card-subtitle">Nominated by: ${nominations[i].votee}</h6>
            <p class="card-text">
                Reasoning: ${nominations[i].reason}<br>
                Submitted on: ${nominations[i].date}
            </p>
          </div>
        </div>
      </div>
    `;}

  res.send(`
    ${bootstrap}
    ${navbar}
    ${wallpaper}
    <div class="container fluid p-5 my-5 bg-dark text-white">
        <h1>Cats nominated</h1>
        <div class="row">
            ${nominated || '<p>No nominations yet! Nominate a cat now</p>'}
        </div>
        <a href="/nominate" class="btn btn-light">Go nominate</a>
    </div>
  `);
});


app.use((req, res) => {
    res.status(404).send(`
        ${bootstrap}
        ${navbar}
        ${wallpaper}   
        <div class="container p-5 my-5 bg-dark text-white">
            <h1>404 - Page Not Found</h1>
            <a href="/" class="btn btn-light">Go Home</a>
        </div>
    `);
});

app.listen(port,() => {
    console.log(`Server is running at http://localhost:${port}`);
});

