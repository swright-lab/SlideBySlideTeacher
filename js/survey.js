/* BEFORE AND AFTER SURVEYS
   To collect results in a Google Sheet, follow "Collect survey results" in README.md
   and paste your link between the quotes on the next line. Leave it empty to collect nothing. */
window.SBS_SURVEY_LINK='https://docs.google.com/forms/d/e/1FAIpQLScS-82JnVjnLJ8HwbwcitBDgy1VZ4WTjK3xG8u2bDNg47LFhw/viewform?usp=pp_url&entry.746102865=ZZPATHZZ&entry.755406890=ZZTOOLZZ&entry.1207511488=ZZCBZZ&entry.1216104944=ZZCAZZ&entry.1136198729=ZZKBZZ&entry.529834745=ZZKAZZ&entry.542738577=ZZSKILLSZZ&entry.203015444=ZZHELPEDZZ&entry.238075662=ZZUNCLEARZZ&entry.1060797562=ZZNEXTZZ&entry.1882682246=ZZFOLLOWZZ&entry.242408299=ZZNAMEZZ';

/* skills: rated 1 to 4 before and after.
   know: the same questions before and after. The first answer is right, the second is a common misconception. */
window.SBS.survey={
scale:['I need someone to show me','I need a reminder','I can do it on my own','I could teach someone else'],
first:{skills:['Add, copy, move and delete slides','Place pictures and words so nothing overlaps','Make text large and clear enough to read','Present with notes that only I can see','Share a deck that others can view but not change'],
 know:[
 {q:'You want a new slide that looks like the last one but has different words. What is the quickest way?',a:['Duplicate the slide and change the words','Take a screenshot of the slide and insert it','Start a second deck with the same colors'],why:'A duplicate keeps the layout and can still be edited. A screenshot is only a picture, so you cannot change its words.'},
 {q:'A student uses a screen reader. What tells that student what your picture shows?',a:['The alt text you wrote','The words on the slide around it','The name of the picture file'],why:'Nearby words may help, but they rarely say what is in the picture. Alt text does.'},
 {q:'You plan to explain an idea aloud for three minutes. What belongs on the slide?',a:['Only what students need to look at','A full script, so nobody misses anything','Nothing, since you are talking'],why:'Students find it hard to read a script and listen at the same time. Put the script in your notes.'}]},
better:{skills:['Rewrite a crowded slide as one clear task','Build buttons that send students to a hint or feedback','Reveal answers or steps one at a time','Check that every student can use my slides','Plan a faith connection that grows out of the lesson'],
 know:[
 {q:'A student clicks the wrong answer in your deck. Where should that button lead?',a:['Back to the clue, to look again','Straight to the correct answer','To the end of the deck'],why:'Showing the answer ends the thinking. Going back to the evidence gives students another try.'},
 {q:'Your slide says, “Click the red box.” What is the problem?',a:['Some students cannot tell which box is red','Red is too bright for most projectors','Boxes cannot be used as links'],why:'Directions that depend on color leave some students out. Add a word or letter to the box.'},
 {q:'You rebuild the same warm-up slide every week. What fixes that for good?',a:['A layout saved in the theme or master','A picture of last week’s slide','A longer list of steps in your notes'],why:'A layout gives you empty, editable boxes in the same place every time.'}]},
'new':{skills:['Use movement between slides to explain a change','Build a menu that students can explore','Turn a deck into a narrated video','Write an AI prompt that gives me a usable first draft','Find mistakes in slides that AI wrote'],
 know:[
 {q:'Which detail improves an AI prompt for slides the most?',a:['What students should be able to do by the end','A request to make the slides exciting','The number of colors to use'],why:'A clear goal shapes every slide. “Exciting” gives the tool nothing to work with.'},
 {q:'A student missed Tuesday’s lesson. Which video would help most?',a:['Four slides in your voice, ending with one question','The full lesson, so nothing is left out','The slides on a timer with music'],why:'A long recording feels thorough, but a short video with a task is more likely to be watched and used.'},
 {q:'An AI draft says, “Studies show 73 percent of students prefer this.” What do you do first?',a:['Look for the study','Ask the AI if the number is right','Round it to 75 percent'],why:'AI can invent a number and then confirm it. If you cannot find the study, cut the claim.'}]},
followUp:['Nothing right now','Practice time with a colleague','Help with a lesson I am building','More on AI tools']
};
