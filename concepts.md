- t(): It looks up a word by its name in the list for that current language and local storage doesn't hold the words it only remembers what language that needs to picked. t() looks up the word in the code and local storage remembers which one to choose. 
- clientId: This is used to save a number to each appointment and is used to identify them and link them 
- Commit and push: If I dont push a commit the verison that was last push will be the only one available until the commited code is finally push. Until then it stays on my computer in my project history. 
- Quiet and loud mistake: Quiet: A wrong name inside t(). You will get blank text or undefined when its together with + and no red error. Loud: A spelling mistake in a variable or function name or any list will lead to red errors and the page stops. A misspelled name like: the code runs until that line then stops. A missing comma bracket or quote: nothing in the script runs and the error often points at the next line.
- Editing appointment: editing changes the name of the client object but it uses the clientId to find the client object
- toLocaleDateString: This turns the date into text and the code that is given deciedes which language and wording is to be used and appear on the page. Locale is language and country settings. It is not the location. 
- Language decision: t("locale") is what decides the language is going to be in because it gives back either es-MX or en-GB or any other language i put in the future. and because there is no day in the list there would no day number. 
- Option: The error didn't show because the it was inside a function and inside a function it only runs if it is called. 
- Github summary: Fix ñ in two service names
- Missign comma: If the comma is missing none of the script runs. The browser reads the script, the before any of it even runs so the browser can't make any sense sense of the missing comma. 
- Arrays: [0] gives the first item in the array. .pop() gives the last item with whatever number or items there is. [1] This fails with Gelish because unlike the other gelish is the only item and therefore anything else would cause it to say undefined.
- .pop(): having the .pop() without the brackets would the function wouldn't run so its important to put the brackets in this case parts.pop() so the function can run. 
- variable: A name you create to hold a value e.g. variable names i create with const or let. Also two other things that create variables with const or let is function names like function priceOf(name) and t(....). Names inside brackets like name in priceOf(name) or item in forEach (function (item))
- keys: Are the labels to left of a colon inside { }. e.g. { name: "Gelish", price: 150, duration: 60, category: "General" }. To get keys you have to write variable then a . then the key. e.g. chosenService.price. In this case price will be the key. if you misplee the varible e.g. chosenSerice.price JavaScript can't find it anywhere, so it stops with "chosenService is not defined" and if you mispell the key e.g. chosenService.prise JavaScript find the object fine but there's no key with that name so you gegt undefined.
- git push: git add index.html
            git commit -m "Pop-up form, week first, tap a cita to edit or delete"
            git push
-             