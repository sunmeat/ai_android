"use strict";
const destination = "https://sunmeat.github.io/ai_database/firebase/";
fetch(destination, {cache:"no-cache"}).then(async response => { if(response.ok && (await response.text()).includes('<link rel="canonical" href="'+destination+'">')) location.replace(destination + location.search + location.hash); }).catch(() => {});
