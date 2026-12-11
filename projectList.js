class project {
    constructor(name, pic, descript, link, tools){
        this.title = name;

        this.icon = pic;

        this.description = descript;

        this.link = link;

        this.tools = tools;
    }
}

const projects = [
    new project("Druids vs Capitalists", "druidCapital.png", "A multiplayer game created by 3 developers throughout the Spring 2026 semester. This game features player versus player combat with powerups and a shop system.", "https://matthew-rigg.itch.io/druids-vs-capitalists", "Godot, C#, Blender"), 
    //new project("", "", "", "", "")
];
