Task Management App

A task manager built with vanilla JavaScript, HTML, tailwindCSS and localstorage. Users can add tasks with a name category, deadline, and status, update the status, filter the list by status, and everything will remain on page when refreshed.

How it Works

Each task is stored as an objet in a tasks array. Adding a task pulls from the form inputs, pushes a new object into the array, saves it to local storage, the re renders the list. A checkOverdue function runs before every render, comparing each deadline to today's date and automcatically flipping the status to overdue. 


Challenges
The biggest challenge was variable naming consistency. Small typos like task vs tasks and staus vs status caused silent bugs or console erro that took a while for me to debug. I appraoched it by reading error messages closely and checking every function line by line against the actual data. When I first started the project,  I had the the right direction in mind for the logic and knew I needed an array to hold tasks, a function to add them, a function to update status, a function to check overdue tasks, and a function to filyer. But I was having a hard time getting them to talk to each other. My array was named one thing and my function to render the task on the page didn't exist, I was calling a function without having the full logic written out, and the task list wasn't displaying on the page and I didn't understand why at first.

With More Time
I would add a catefory or button for editing,deleting task.


Reflection