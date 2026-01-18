import path from "node:path";

//create absolute path
export function createApath(...filePaths) {
  const dir = path.join(import.meta.dirname, ...filePaths);
  return dir;
}

//join relative path
export function joinRpath(filePath) {
  const dirn = path.join(process.cwd(), filePath);
  return dirn;
}

// console.log(createApath("public"))
// console.log(createApath("../", "public"))
