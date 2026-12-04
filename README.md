# dashboard

1. If I had an option between sequential and parallel loading, I would choose parallel for the fact it loads faster. 
Though, sequential is simplistic and easier to understand.
2. the try/catch lives within the container.js for the function attempt. It lives there because it is a function that both
seq/para run on in order to render data from dataService and render the page. Since it isn't a one and done, that why it resides
there and not just having a try/catch for both the seq/para routes.
3. I made the calender panel critical. It's failure stops the entire containers from forming and instead displays minimalistic
text for the critical error, as well as returning a error code. 

R1. Awaiting one call after another is the right choice if you are doing something sequential, as you need to only await once for parallel loading. 
Had I gone more in-depth on these services, for the calender I could have loaded the individual days of a month. Only allowing the function to complete
if every day had loaded. This allows it so only the calender returns filled without missing days.

R2. The singular failure affected every panel because the code was not built to handle if a singular function was missing from the equation. 
In the original sequential function, without outside help, the awaiting of one of the data function hangs and doesn't allow for anything more to load.
In the parallel, the promise awaits every single call, if one doesn't return, then it simply fails to continue on. However, when the code has an error
handler, it becomes aware that it may continue without the optional panels, treating the failed options as exceptions since the data functions as long
as the critical panel remains intact and functional.