const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");
/**  * 1. Write a function that logs the current file path and directory. (0.5 Grade)
 * • Output Example:{File:“/home/user/project/index.js”, Dir:“/home/user/project”}
 */

function logFilePathAndDir() {
  let file = __filename;
  let dir = path.dirname(file);
  console.log({ File: file, Dir: dir });
}
logFilePathAndDir();

/**
 * 2. Write a function that takes a file path and returns its file name. (0.5 Grade)
• Input Example: /user/files/report.pdf
• Output Example:"report.pdf"
 */

let filePath = __filename;
// basename
function getFileName(filePath) {
  let fileName = path.basename(filePath);
  console.log({ fileName });
}

getFileName(filePath);

/**3. Write a function that builds a path from an object (0.5 Grade)
• Input Example: { dir: "/folder", name: "app", ext: ".js"}
• Output Example: “/folder/app.js” */

function buildFullPath(obj) {
  let { dir, name, ext } = obj;
  let fullPath = path.join(dir, name + ext);
  console.log({ fullPath });
}
buildFullPath({ dir: "/folder", name: "app", ext: ".js" });

/**
 *4. Write a function that returns the file extension from a given file path. (0.5 Grade)
• Input Example: /docs/readme.md"
• Output Example: “.md”
 */
function fileExt(filePath) {
  let fileExt = path.extname(filePath);
  console.log({ fileExt });
}
fileExt(filePath);

/**5.Write a function that parses a given path and returns its name and ext. (0.5 Grade)
• Input Example: /home/app/main.js
• Output Example: { Name: “main”, Ext: “.js” } */
function parse(filePath) {
  //console.log({ Name: path.basename(filePath), Ext: path.extname(filePath) });
  console.log({
    Name: path.parse(filePath).name,
    Ext: path.parse(filePath).ext,
  });
}
parse(" /home/app/main.js");
parse(filePath);

/**6. Write a function that checks whether a given path is absolute. (0.5 Grade)
• Input Example: /home/user/file.txt
• Output Example: true */
function checkPathIsAbsolute(filePath) {
  console.log({ isAbsolute: path.isAbsolute(filePath) });
}
checkPathIsAbsolute("/home/user/file.txt");
checkPathIsAbsolute(filePath);

/**7. Write a function that joins multiple segments (0.5 Grade)
• Input:"src","components", "App.js"
• Output Example: src/components/App.js */
function joinMultiSegments(...segments) {
  return path.join(...segments);
}
let result = joinMultiSegments("src", "components", "App.js");
console.log({ result });

/**8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)
• Input Example: ./index.js
• Output Example: /home/user/project/src/index.js */
function resolvePath(relativePath) {
  const absolutePath = path.resolve(__dirname, relativePath);
  console.log({ absolutePath });
}
resolvePath("./index.js");

/**9. Write a function that joins two paths. (0.5 Grade)
• Input Example: /folder1, folder2/file.txt
• Output Example: /folder1/folder2/file.txt */
function joinPaths(...paths) {
  const fullPath = path.join(...paths);
  console.log({ fullPath });
}
joinPaths(" /folder1", "folder2/file.txt");

/**10. Write a function that deletes a file asynchronously. (0.5 Grade)
• Input Example: /path/to/file.txt
• Output Example: The file.txt is deleted. */
function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log("Error deleting file");
      return;
    }

    const fileName = path.basename(filePath);
    console.log(`The ${fileName} is deleted.`);
  });
}
deleteFileAsync("/path/to/file.txt");

/**11. Write a function that creates a folder synchronously. (1 Grade)
• Output Example: “Success” */

function createFolderSync(folderName) {
  const folderPath = path.resolve(folderName);

  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
    console.log("Success");
  } else {
    console.log("Folder already exists");
  }
}
createFolderSync("myFolder");

/**12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
• Output Example: Welcome event triggered! */
const EventEmitter = require("node:events");
const myEventEmitter = new EventEmitter();
myEventEmitter.on("start", (msg) => {
  console.log(msg);
});
myEventEmitter.emit("start", "Welcome event triggered!");

/**13. Emit a custom "login" event with a username parameter. (0.5 Grade)
• Input Example:"Ahmed"
• Output Example: “User logged in: Ahmed” */
myEventEmitter.on("login", (userName) => {
  console.log("User logged in: ", userName);
});
myEventEmitter.emit("login", "Maryam");

/**14. Read a file synchronously and log its contents. (1 Grade)
• Input Example:"./notes.txt"
• Output Example: the file content => “This is a note.” */
const absolutePath = path.resolve("./notes.txt");
const fileContent = fs.readFileSync(absolutePath, { encoding: "utf-8" });
console.log(fileContent);

/**15. Write asynchronously to a file. (1 Grade)
• Input: path:"./async.txt", content:"Async save" */
const absPath = path.resolve("./async.txt");
fs.writeFileSync(absPath, "Async save");

/**16. Check if a directory exists. (0.5 Grade)
• Input Example: "./notes.txt"
• Output Example: true */
function checkIfExists(path) {
  return fs.existsSync(path);
}
console.log(checkIfExists("./notes.txt"));

/**17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
• Output Example: {Platform: “win32”, Arch: “x64”}
 */
function getOSInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch(),
  };
}
console.log(getOSInfo());
