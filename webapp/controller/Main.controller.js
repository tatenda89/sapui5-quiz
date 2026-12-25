sap.ui.define(["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel"], function (Controller, JSONModel) {
  "use strict";
  return Controller.extend("dev.quiz.controller.Main", {
    onInit() {
      this.loadQuestions();
    },

    async loadQuestions() {
      this.state = new JSONModel({ loading: true, playing: false, done: false, error: false, kind: "Information" });
      this.getView().setModel(this.state);
      try {
        const response = await fetch(sap.ui.require.toUrl("dev/quiz/model/questions.json"));
        if (!response.ok) throw new Error(response.statusText);
        this.questions = await response.json();
        if (!Array.isArray(this.questions) || !this.questions.length ||
            !this.questions.every(q => q.prompt && q.why && Array.isArray(q.options) &&
              q.options.length >= 2 && Number.isInteger(q.answer) && q.options[q.answer])) {
          throw new Error("Invalid question bank");
        }
        this.onRestart();
      } catch (error) {
        console.error(error);
        this.state.setData({ error: true, loading: false, done: false, playing: false });
      }
    },

    onRestart() {
      this.showQuestion(0, 0);
    },

    showQuestion(index, score) {
      this.state.setData({
        playing: true, loading: false, done: false, error: false,
        number: index + 1, total: this.questions.length, score,
        q: this.questions[index], checked: false, ready: false,
        progress: 100 * index / this.questions.length,
        kind: "Information", feedback: "", action: "Check answer"
      });
      this.byId("choices").setSelectedIndex(-1);
    },

    onPick() {
      this.state.setProperty("/ready", true);
    },

    onAction() {
      const s = this.state.getData();
      if (!s.ready || s.done) return;
      if (s.checked) {
        if (s.number < s.total) return this.showQuestion(s.number, s.score);
        this.state.setData({ ...s, playing: false, done: true });
        return;
      }
      const pick = this.byId("choices").getSelectedIndex();
      if (pick < 0) return;
      const correct = pick === s.q.answer;
      const prefix = correct ? "Correct! " : "Correct answer: " + s.q.options[s.q.answer] + ". ";
      this.state.setData({
        ...s, checked: true, score: s.score + Number(correct),
        progress: 100 * s.number / s.total,
        kind: correct ? "Success" : "Error", feedback: prefix + s.q.why,
        action: s.number === s.total ? "See results" : "Next question"
      });
    }
  });
});
