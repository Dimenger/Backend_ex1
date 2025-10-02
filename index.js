import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { addNote, printNote, removeNote } from "./notes.controller.js";

yargs(hideBin(process.argv))
  .command({
    command: "add",
    describe: "Add new note to list",
    builder: {
      title: {
        type: "string",
        describe: "Note title",
        demandOption: true,
      },
    },
    handler: async ({ title }) => {
      await addNote(title);
    },
  })
  .command({
    command: "list",
    describe: "Print all notes",
    handler: async () => {
      printNote();
    },
  })
  .command({
    command: "remove",
    describe: "Remove note by id",
    handler: async ({ id }) => {
      await removeNote(id);
    },
    builder: {
      id: {
        type: "string",
        describe: "Note id",
        demandOption: true,
      },
    },
  })
  .parse();
