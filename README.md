# Memory Madness (Now Aim Trainer)

[My Notes](notes.md)

My startup is to create a memory game in which a set of squares is labeled with a sequence of numbers, which will then be hidden. The goal of the player is to correctly select the buttons in the correct order, in which case the time taken will be recorded, stored, and shown on leaderboards.

The startup went through a few iterations during the semester. If I were a better person, I could've implemented Memory Madness as given, it would just take a little bit longer to do.

My revised website is similar in that there is an array of buttons that is randomized and that you are to click in order as fast as possible.


### Elevator pitch

We all know the basic memory games such as Simon and matching. However, sometimes they can be a little bland and repetitive. My startup aims to create a game that will bring another memory game that will help the stale memory market.

A set of squares will be marked with a sequence of numbers for a few seconds. The numbers will then be hidden, and the user will then click the squares in the order provided. If the user gets the sequence of squares wrong, the squares will flash the order again for a few seconds and they will try again. When they complete the order successfully, the website will show the time taken to complete the game and store it in a leaderboard. There will be difficulty selection from a sequence of 10 squares up to 25 squares.

### Design

![Design image](designPicture.png)

Here is a sequence diagram in which User 1 completes a game when User 2 and User 3 is on. User 1 also looks at the leaderboard to see where their score lies.

```mermaid
sequenceDiagram
    actor User 1
    actor User 2
    actor User 3
    User 1->>Server: Completed Game Difficulty and Time
    Server->>User 1:Leaderboard information
    Server->>User 2:User 1 Completed Game
    Server->>User 3:User 1 Completed Game
```

### Key features

- Tiered difficulty with accompanying leaderboard categories
- Secure login and storage of best times
- Display and hiding of the sequence of squares
- Feedback and reset when clicking the wrong square
- Automatic showing of completion times to those concurrently on the website

### Technologies

I am going to use the required technologies in the following ways.

- **HTML** - Using correct HTML structure for application. At least 3 different pages, one for login, one for the memory game itself, and one for the leaderboards.
- **CSS** - Usage of CSS to make the website look good on many different devices and screen types.
- **React** - Provides login, difficulty selection and game buttons, interactive leaderboard with multiple tabs for different difficulties.
- **Service** - Backend service with endpoints for:
    - Login
    - Retrieving best times on difficulties
    - Logging new best times on difficulties
    - Option to log in via a Google account through their login api (something I was unable to do due to time constraints)
- **DB/Login** - Persistent storage of difficulty and best times for user in a database. Secure login and registration. Anonymous users can still play the game, but will not log the time and difficulty into the leaderboard.
- **WebSocket** - As a user completes a game, the difficulty and time taken is broadcasted to everybody else on the site.

## Notes

## 🚀 Specification Deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Git commit requirement)
- [x] Proper use of Markdown
- [x] A concise and compelling elevator pitch
- [x] Description of key features
- [x] Description of how you will use each technology including your 3rd party API and use of WebSocket
- [x] One or more rough sketches of your application. Images must be embedded in this file using Markdown image references.

## 🚀 AWS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] **Rented EC2 server** - This is where my money is gonna go down the drain
- [x] **Leased domain name** - 3 doler well spent
- [x] **Server accessible** from my domain: [https://modernage.click](https://modernage.click)

## 🚀 HTML deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **HTML pages** - I created 4 pages that can be navigated through
- [x] **Proper HTML element usage** - There was proper chunking of the information to ensure a smooth and organized webpage
- [x] **Links** - I added relevant links
- [x] **Text** - There is so much text in my html it can fill up a book
- [x] **3rd party API placeholder** - The grading AI says that my Google Login placeholder is not sufficient enough because it's not reading external data, bruh
- [x] **Images** - Just a placeholder image in the about html
- [x] **Login placeholder** - Cool login screen, with option to play anonymously
- [x] **DB data placeholder** - I did this, although I am not too sure what it entails
- [x] **WebSocket placeholder** - I made it look like you can see what others are doing

## 🚀 CSS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Visually appealing colors and layout. No overflowing elements.** - Graphic design is my passion
- [x] **Use of a CSS framework** - I did do this
- [x] **All visual elements styled using CSS** - My website looks like an actual website, not a great one, but one nonetheless.
- [x] **Responsive to window resizing using flexbox and/or grid display** - My website can work for multiple different sizes.
- [x] **Use of a imported font** - I did complete this part of the deliverable.
- [x] **Use of different types of selectors including element, class, ID, and pseudo selectors** - I did complete this

## 🚀 React part 1: Routing deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Bundled using Vite** - I did complete this part of the deliverable.
- [x] **Components** - I did complete this part of the deliverable.
- [x] **Router** - I did complete this part of the deliverable.

## 🚀 React part 2: Reactivity deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **All functionality implemented or mocked out** - I did complete this part of the deliverable.
- [X] **Hooks** - I did complete this part of the deliverable.

## 🚀 Service deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Node.js/Express HTTP service** - I did complete this part of the deliverable.
- [X] **Static middleware for frontend** - I did complete this part of the deliverable.
- [X] **Calls to third party endpoints** - I did complete this part of the deliverable.
- [X] **Backend service endpoints** - I did complete this part of the deliverable.
- [X] **Frontend calls service endpoints** - I did complete this part of the deliverable.
- [X] **Supports registration, login, logout, and restricted endpoint** - I did complete this part of the deliverable.
- [X] **Uses BCrypt to hash passwords** - I did complete this part of the deliverable.

## 🚀 DB deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Stores data in MongoDB** - I did complete this part of the deliverable.
- [X] **Stores credentials in MongoDB** - I did complete this part of the deliverable.

## 🚀 WebSocket deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Backend listens for WebSocket connection** - I completed this part of the deliverable.
- [X] **Frontend makes WebSocket connection** - I completed this part of the deliverable.
- [X] **Data sent over WebSocket connection** - I completed this part of the deliverable.
- [X] **WebSocket data displayed** - I completed this part of the deliverable.
- [X] **Application is fully functional** - This website, while scuffed, is functional and has everything one can ask for.

I completed this website when Interstellar music was playing, very fitting.
