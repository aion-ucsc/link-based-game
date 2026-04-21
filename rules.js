class Start extends Scene {
    create() {
        this.engine.setTitle(this.engine.storyData["Title"]); // DONE: replace this text using this.engine.storyData to find the story title
        this.engine.addChoice("Begin the story");
    }

    handleChoice() {
        this.engine.gotoScene(Location, this.engine.storyData["InitialLocation"]); // DONE: replace this text by the initial location of the story
    }
}

class Location extends Scene {
    create(key) {
        let locationData = this.engine.storyData["Locations"][key];
        let choices = null

        console.log(key);

        if (key == "Elevators") {
            if (locationData["CodeInput"] == "617") {
                this.engine.show(locationData["Body2"]);

                choices = locationData["Choices2"];

            } else if (locationData["InitialVisit"] == "Y") {
                this.engine.show(locationData["Body"]);

                choices = locationData["Choices"];

                locationData["InitialVisit"] = "N";

            } else if (locationData["CodeInput"].length < 3) {
                this.engine.show(locationData["Body4"]);

                choices = locationData["Choices"];

                console.log("3")

            } else {
                this.engine.show(locationData["Body3"]);

                locationData["CodeInput"] = "";

                choices = locationData["Choices"];

                console.log("4")

            }
        } else if (key == "Locked Gate"  && locationData["Key"] == "Y") {
            this.engine.show(locationData["Body2"]);

            choices = locationData["Choices2"];

        } else {
            this.engine.show(locationData["Body"]);

            choices = locationData["Choices"];

        }

        if (choices && choices.length > 0) {
            for(let choice of choices ) {
                this.engine.addChoice(choice["Text"], choice, locationData);
            }
        } else {
            this.engine.addChoice("The end.");
        }
    }

    handleChoice(choice, locationData) {
        if(choice) {
            if (locationData["InitialVisit"] != null) {

                console.log("InitVisit:", locationData["InitialVisit"], ", choicetext:",choice.Text, ", CodeInput:", locationData["CodeInput"])

                if (choice.Text == "Turn back") {
                    locationData["InitialVisit"] = "Y";
                } else if (choice.Text == "Enter the elevator and descend") { 
                    this.engine.storyData["Locations"]["Locked Gate"]["Key"] = "Y";
                } else {
                    locationData["CodeInput"] += choice.Text;
                }
            }
            this.engine.show("&gt; "+choice.Text);
            this.engine.gotoScene(Location, choice.Target);
        } else {
            this.engine.gotoScene(End);
        }
    }
}

class End extends Scene {
    create() {
        this.engine.show("<hr>");
        this.engine.show(this.engine.storyData.Credits);
    }
}

Engine.load(Start, 'myStory.json');