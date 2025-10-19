"use strict";

const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {
    // store interval
    let countdownTimer; 

    getElement("#countdown").addEventListener("click", () => {
        clearInterval(countdownTimer);
        const eventName = getElement("#event").value;
        const eventDateString = getElement("#date").value;  
        const messageLbl = getElement("#message");  

        // make sure user entered event and date 
        if (eventName == "" || eventDateString == "") {
            messageLbl.textContent = "Please enter both a name and a date.";
            return;
        }

        // convert event date string to Date object and check for validity
        const eventDate = new Date(eventDateString);
        if (eventDate.toString() == "Invalid Date") {
            messageLbl.textContent = "Please enter a valid date.";
            return;
        }

        // update the countdown display every second
        const updateCountdown = () => {
            const currentTime = new Date();
            const millisecondDifference = eventDate.getTime() - currentTime.getTime();

            if (millisecondDifference === 0) {
                messageLbl.textContent = `YAY! Today is ${eventName}!`;
                clearInterval(countdownTimer);
                return;
            }
            
            // calculating time variables
            const absDifference = Math.abs(millisecondDifference);
            const totalSeconds = Math.floor(absDifference / 1000);
            const days = Math.floor(totalSeconds / 86400);
            const hours = Math.floor((totalSeconds % 86400) / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            let message = '';
            const displayDate = eventDate.toDateString();

            // message construction
            if (millisecondDifference > 0) {
                message = `${days} day(s), ${hours} hours, ${minutes} minutes, and ${seconds} seconds until ${eventName}! (${displayDate})`;
            } else {
                message = `${eventName} happened ${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} second(s) ago. (${displayDate})`;
            }

            // display message
            messageLbl.textContent = message;
         }

         updateCountdown(); // initial call to display immediately
         countdownTimer = setInterval(updateCountdown, 1000);
    });

    // set focus on first text box
    getElement("#event").focus();
});