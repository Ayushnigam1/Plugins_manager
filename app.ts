import { BlogEngine } from "./blogEngine.ts";
import { emojiWrapperPlugin } from "./plugins/emojiWrapper.ts";
import { upperCasePlugin } from "./plugins/upperCase.ts";
import { WordCounterPlugin } from "./plugins/wordCounter.ts";


const blogEngine = new BlogEngine();

// for adding plugins
blogEngine.addPlugin(upperCasePlugin).addPlugin(emojiWrapperPlugin).addPlugin(WordCounterPlugin);

const result = blogEngine.publish("Hello World from Blog Engine");
console.log(result);




