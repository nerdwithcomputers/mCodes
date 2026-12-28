const {Database} = require("node:sqlite");
const fetch = require("node-fetch");
const readline = require("readline");

// var db = new Database("./movies.sql");

const read = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function getUPC(){
  return new Promise((resolve)=>{
    read.question("input upc (C to cancel): ", (answer)=>{
      resolve(answer);
    });
  });
};

async function getPageData(upc){
  const fullPage = await fetch(
    "https://www.alibris.com/search/movies/upc/" + upc,
  );
  const body = await fullPage.text();
  console.log(body);
};

async function inputLoop(){
  let input = await getUPC();
  while(input != "C"){
    getPageData(input);
    input = await getUPC();
  };
  read.close();
};

inputLoop();
