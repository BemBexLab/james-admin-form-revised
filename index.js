document.addEventListener("alpine:init", () => {
  Alpine.data("adminPage", () => ({
    content: null,
    loadError: "",
    fieldValues: {},
    multiMatching: false,
    orientations: [],
    selectedProjects: [],
    backgroundFile: "",
    mainFile: "",
    rulesFile: "",
    submitted: false,

    async init() {
      try {
        const response = await fetch("./dummy.json");
        if (!response.ok) {
          throw new Error(`Page data request failed (${response.status})`);
        }

        const content = await response.json();
        const configuration = content.configuration;

        this.fieldValues = Object.fromEntries(
          configuration.fields.map((field) => [field.name, field.defaultValue]),
        );
        this.multiMatching = configuration.multiMatching.defaultChecked;
        this.orientations = [...configuration.orientations.defaults];
        this.selectedProjects = [...configuration.projects.defaults];
        document.title = content.pageTitle;
        this.content = content;
      } catch (error) {
        console.error("Could not load admin page data.", error);
        this.loadError = "The page data could not be loaded.";
      }
    },
  }));
});
